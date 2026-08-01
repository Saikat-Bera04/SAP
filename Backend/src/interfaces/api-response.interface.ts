/**
 * Standard paginated response shape.
 */
export interface PaginatedResult<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

/**
 * Standard API response envelope.
 */
export interface ApiResponseEnvelope<T> {
  success: boolean;
  data: T;
  meta?: Record<string, any>;
  timestamp: string;
}

/**
 * JWT token payload shape.
 */
export interface JwtPayload {
  sub: string; // User ID
  walletAddress: string;
  role: string;
  iat?: number;
  exp?: number;
}

/**
 * Auth tokens response.
 */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

/**
 * Wallet challenge for signature auth.
 */
export interface WalletChallenge {
  challenge: string;
  expiresAt: string;
}
