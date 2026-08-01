import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',

  database: {
    url: process.env.DATABASE_URL,
  },

  redis: {
    url: process.env.REDIS_URL || 'redis://localhost:6379',
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    expiration: process.env.JWT_EXPIRATION || '15m',
    refreshExpiration: process.env.JWT_REFRESH_EXPIRATION || '7d',
  },

  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
  },

  pinata: {
    apiKey: process.env.PINATA_API_KEY,
    secretApiKey: process.env.PINATA_SECRET_API_KEY,
    jwt: process.env.PINATA_JWT,
    gatewayUrl: process.env.PINATA_GATEWAY_URL || 'https://gateway.pinata.cloud/ipfs',
  },

  stellar: {
    network: process.env.STELLAR_NETWORK || 'testnet',
    sorobanRpcUrl: process.env.SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org',
    secretKey: process.env.STELLAR_SECRET_KEY,
    publicKey: process.env.STELLAR_PUBLIC_KEY,
  },

  contracts: {
    escrowContractId: process.env.ESCROW_CONTRACT_ID,
    settlementContractId: process.env.SETTLEMENT_CONTRACT_ID,
    reputationContractId: process.env.REPUTATION_CONTRACT_ID,
    registryContractId: process.env.REGISTRY_CONTRACT_ID,
  },

  throttle: {
    ttl: parseInt(process.env.THROTTLE_TTL || '60000', 10),
    limit: parseInt(process.env.THROTTLE_LIMIT || '100', 10),
  },

  protocol: {
    feePercent: parseFloat(process.env.PROTOCOL_FEE_PERCENT || '2.5'),
    minEscrowAmount: parseFloat(process.env.MIN_ESCROW_AMOUNT || '10'),
    maxEscrowAmount: parseFloat(process.env.MAX_ESCROW_AMOUNT || '100000'),
  },
}));
