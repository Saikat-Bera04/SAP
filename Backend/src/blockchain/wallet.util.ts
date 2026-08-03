import { Keypair, StrKey } from '@stellar/stellar-sdk';

export class WalletUtil {
  /**
   * Validate if a string is a valid Stellar public address (G...)
   */
  static isValidPublicKey(publicKey: string): boolean {
    return StrKey.isValidEd25519PublicKey(publicKey);
  }

  /**
   * Validate if a string is a valid Stellar secret key (S...)
   */
  static isValidSecretKey(secretKey: string): boolean {
    return StrKey.isValidEd25519SecretSeed(secretKey);
  }

  /**
   * Generate a new Stellar keypair
   */
  static generateKeypair(): { publicKey: string; secretKey: string } {
    const pair = Keypair.random();
    return {
      publicKey: pair.publicKey(),
      secretKey: pair.secret(),
    };
  }

  /**
   * Shorten address for display (e.g. GDX7...2N8L)
   */
  static shortenAddress(address: string, chars: number = 4): string {
    if (!address || address.length < chars * 2 + 3) return address;
    return `${address.substring(0, chars)}...${address.substring(address.length - chars)}`;
  }
}
