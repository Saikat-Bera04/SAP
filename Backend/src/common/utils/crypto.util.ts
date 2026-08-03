import * as crypto from 'crypto';

/**
 * Generate a cryptographically secure random nonce (hex string).
 */
export function generateNonce(bytes: number = 32): string {
  return crypto.randomBytes(bytes).toString('hex');
}

/**
 * Generate a SHA-256 hash of the given input.
 */
export function sha256(input: string): string {
  return crypto.createHash('sha256').update(input).digest('hex');
}

/**
 * Hash a refresh token for secure storage.
 */
export function hashToken(token: string): string {
  return sha256(token);
}

/**
 * Generate a random challenge message for wallet signature auth.
 */
export function generateAuthChallenge(walletAddress: string): string {
  const nonce = generateNonce(16);
  const timestamp = Date.now();
  return `SAP Authentication Challenge\n\nWallet: ${walletAddress}\nNonce: ${nonce}\nTimestamp: ${timestamp}\n\nSign this message to authenticate with the Stellar Agent Settlement Protocol.`;
}

/**
 * Validate a Stellar public key format (G..., 56 chars).
 */
export function isValidStellarAddress(address: string): boolean {
  return /^G[A-Z2-7]{55}$/.test(address);
}
