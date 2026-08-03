import {
  Injectable,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../database/prisma.service';
import { RedisService } from '../redis/redis.service';
import {
  generateAuthChallenge,
  hashToken,
  generateNonce,
} from '../common/utils/crypto.util';
import { JwtPayload, AuthTokens, WalletChallenge } from '../interfaces';
import * as jwt from 'jsonwebtoken';
import { Keypair } from '@stellar/stellar-sdk';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Generate a challenge message for wallet authentication.
   * The challenge is stored in Redis with a 5-minute TTL.
   */
  async generateChallenge(walletAddress: string): Promise<WalletChallenge> {
    const challenge = generateAuthChallenge(walletAddress);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

    // Store challenge in Redis with 5-minute TTL
    await this.redis.set(
      `auth:challenge:${walletAddress}`,
      challenge,
      300,
    );

    this.logger.log(`Generated auth challenge for wallet ${walletAddress}`);

    return { challenge, expiresAt };
  }

  /**
   * Verify a wallet signature and issue JWT tokens.
   * 1. Retrieve the challenge from Redis
   * 2. Verify the signature using Stellar SDK
   * 3. Create or find the user
   * 4. Issue JWT + refresh tokens
   */
  async verifyWalletAndLogin(
    walletAddress: string,
    signature: string,
    message: string,
  ): Promise<AuthTokens> {
    // 1. Verify the challenge exists and matches
    const storedChallenge = await this.redis.get<string>(
      `auth:challenge:${walletAddress}`,
    );

    if (!storedChallenge || storedChallenge !== message) {
      throw new UnauthorizedException(
        'Invalid or expired authentication challenge',
      );
    }

    // 2. Verify the Stellar signature
    try {
      const keypair = Keypair.fromPublicKey(walletAddress);
      const messageBuffer = Buffer.from(message, 'utf-8');
      const signatureBuffer = Buffer.from(signature, 'base64');
      const isValid = keypair.verify(messageBuffer, signatureBuffer);

      if (!isValid) {
        throw new UnauthorizedException('Invalid wallet signature');
      }
    } catch (error: any) {
      if (error instanceof UnauthorizedException) throw error;
      this.logger.error(`Signature verification failed: ${error.message}`);
      throw new UnauthorizedException('Wallet signature verification failed');
    }

    // 3. Delete the used challenge
    await this.redis.del(`auth:challenge:${walletAddress}`);

    // 4. Find or create user
    let user = await this.prisma.user.findUnique({
      where: { walletAddress },
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          walletAddress,
          username: `user_${walletAddress.substring(0, 8)}`,
        },
      });
      this.logger.log(`Created new user for wallet ${walletAddress}`);
    }

    // 5. Generate tokens
    const tokens = await this.generateTokens({
      sub: user.id,
      walletAddress: user.walletAddress,
      role: user.role,
    });

    // 6. Store hashed refresh token
    await this.prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: hashToken(tokens.refreshToken) },
    });

    this.logger.log(`User ${user.id} authenticated via wallet`);

    return tokens;
  }

  /**
   * Refresh JWT tokens using a valid refresh token.
   */
  async refreshTokens(refreshToken: string): Promise<AuthTokens> {
    try {
      const refreshSecret = this.configService.get<string>(
        'app.jwt.refreshSecret',
      );
      const payload = jwt.verify(refreshToken, refreshSecret!) as JwtPayload;

      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
      });

      if (!user || !user.refreshToken) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      // Verify the refresh token hash matches
      const hashedToken = hashToken(refreshToken);
      if (hashedToken !== user.refreshToken) {
        throw new UnauthorizedException('Refresh token mismatch');
      }

      // Generate new tokens (token rotation)
      const tokens = await this.generateTokens({
        sub: user.id,
        walletAddress: user.walletAddress,
        role: user.role,
      });

      // Update stored refresh token hash
      await this.prisma.user.update({
        where: { id: user.id },
        data: { refreshToken: hashToken(tokens.refreshToken) },
      });

      return tokens;
    } catch (error: any) {
      if (error instanceof UnauthorizedException) throw error;
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  /**
   * Logout — invalidate the refresh token.
   */
  async logout(userId: string): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshToken: null },
    });

    this.logger.log(`User ${userId} logged out`);
  }

  /**
   * Generate JWT access and refresh tokens.
   */
  private async generateTokens(payload: JwtPayload): Promise<AuthTokens> {
    const secret = this.configService.get<string>('app.jwt.secret');
    const refreshSecret = this.configService.get<string>(
      'app.jwt.refreshSecret',
    );
    const expiration = this.configService.get<string>('app.jwt.expiration') || '15m';
    const refreshExpiration =
      this.configService.get<string>('app.jwt.refreshExpiration') || '7d';

    const accessToken = jwt.sign(payload, secret!, {
      expiresIn: expiration as any,
    });

    const refreshToken = jwt.sign(payload, refreshSecret!, {
      expiresIn: refreshExpiration as any,
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: expiration,
    };
  }
}
