import { Global, Module } from '@nestjs/common';
import { BlockchainController } from './blockchain.controller';
import { BlockchainService } from './blockchain.service';
import { StellarService } from './stellar.service';
import { SorobanService } from './soroban.service';

@Global()
@Module({
  controllers: [BlockchainController],
  providers: [BlockchainService, StellarService, SorobanService],
  exports: [BlockchainService, StellarService, SorobanService],
})
export class BlockchainModule {}
