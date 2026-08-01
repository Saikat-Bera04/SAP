import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import {
  WalletLoginDto,
  WalletChallengeDto,
  RefreshTokenDto,
} from './dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Request a challenge message for wallet signature authentication.
   */
  @Public()
  @Post('challenge')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request wallet authentication challenge' })
  @ApiResponse({ status: 200, description: 'Challenge generated successfully' })
  async getChallenge(@Body() dto: WalletChallengeDto) {
    return this.authService.generateChallenge(dto.walletAddress);
  }

  /**
   * Verify wallet signature and login.
   */
  @Public()
  @Post('verify-wallet')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify wallet signature and login' })
  @ApiResponse({ status: 200, description: 'Authentication successful' })
  @ApiResponse({ status: 401, description: 'Invalid signature or challenge' })
  async verifyWallet(@Body() dto: WalletLoginDto) {
    return this.authService.verifyWalletAndLogin(
      dto.walletAddress,
      dto.signature,
      dto.message,
    );
  }

  /**
   * Login via wallet (alias for verify-wallet).
   */
  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login via wallet signature' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  async login(@Body() dto: WalletLoginDto) {
    return this.authService.verifyWalletAndLogin(
      dto.walletAddress,
      dto.signature,
      dto.message,
    );
  }

  /**
   * Refresh JWT tokens.
   */
  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh JWT tokens' })
  @ApiResponse({ status: 200, description: 'Tokens refreshed successfully' })
  @ApiResponse({ status: 401, description: 'Invalid refresh token' })
  async refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshTokens(dto.refreshToken);
  }

  /**
   * Logout — invalidate refresh token.
   */
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Logout and invalidate refresh token' })
  @ApiResponse({ status: 200, description: 'Logged out successfully' })
  async logout(@CurrentUser('sub') userId: string) {
    await this.authService.logout(userId);
    return { message: 'Logged out successfully' };
  }
}
