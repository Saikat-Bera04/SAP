import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO for wallet signature login.
 * Frontend signs a challenge message with Freighter,
 * and sends the signature + public key here.
 */
export class WalletLoginDto {
  @ApiProperty({
    description: 'Stellar wallet public key (G...)',
    example: 'GBXYZ123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ12345678901234',
  })
  @IsString()
  @IsNotEmpty()
  walletAddress!: string;

  @ApiProperty({
    description: 'Signature of the challenge message',
  })
  @IsString()
  @IsNotEmpty()
  signature!: string;

  @ApiProperty({
    description: 'The original challenge message that was signed',
  })
  @IsString()
  @IsNotEmpty()
  message!: string;
}

/**
 * DTO for requesting a wallet authentication challenge.
 */
export class WalletChallengeDto {
  @ApiProperty({
    description: 'Stellar wallet public key (G...)',
    example: 'GBXYZ123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ12345678901234',
  })
  @IsString()
  @IsNotEmpty()
  walletAddress!: string;
}

/**
 * DTO for refreshing JWT tokens.
 */
export class RefreshTokenDto {
  @ApiProperty({
    description: 'The refresh token',
  })
  @IsString()
  @IsNotEmpty()
  refreshToken!: string;
}
