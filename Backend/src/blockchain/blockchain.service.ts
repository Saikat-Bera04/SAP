import { Injectable, Logger } from '@nestjs/common';
import { StellarService } from './stellar.service';
import { SorobanService } from './soroban.service';
import { WalletUtil } from './wallet.util';

@Injectable()
export class BlockchainService {
  private readonly logger = new Logger(BlockchainService.name);

  constructor(
    private readonly stellarService: StellarService,
    private readonly sorobanService: SorobanService,
  ) {}

  async getAccountBalance(walletAddress: string) {
    if (!WalletUtil.isValidPublicKey(walletAddress)) {
      throw new Error('Invalid Stellar wallet address');
    }
    return this.stellarService.getAccountInfo(walletAddress);
  }

  async invokeContract(contractId: string, method: string, args: any[] = []) {
    return this.sorobanService.invokeContract(contractId, method, args);
  }

  async readContractState(contractId: string, key: string) {
    return this.sorobanService.readContractState(contractId, key);
  }

  async getTransactionHistory(walletAddress: string, limit?: number) {
    return this.stellarService.getTransactionHistory(walletAddress, limit);
  }
}
