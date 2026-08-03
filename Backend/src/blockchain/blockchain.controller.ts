import { Controller, Get, Post, Param, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BlockchainService } from './blockchain.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Blockchain')
@Controller('blockchain')
export class BlockchainController {
  constructor(private readonly blockchainService: BlockchainService) {}

  @Get('account/:address')
  @Public()
  @ApiOperation({ summary: 'Get account info and XLM balance from Horizon' })
  async getAccountInfo(@Param('address') address: string) {
    return this.blockchainService.getAccountBalance(address);
  }

  @Get('transactions')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user transaction history from Stellar network' })
  async getMyTransactions(
    @CurrentUser('walletAddress') walletAddress: string,
    @Query('limit') limit?: number,
  ) {
    return this.blockchainService.getTransactionHistory(walletAddress, limit ? Number(limit) : 10);
  }

  @Post('contract/invoke')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Invoke Soroban smart contract' })
  async invokeContract(
    @Body('contractId') contractId: string,
    @Body('method') method: string,
    @Body('args') args: any[] = [],
  ) {
    return this.blockchainService.invokeContract(contractId, method, args);
  }

  @Get('contract/:contractId/state/:key')
  @Public()
  @ApiOperation({ summary: 'Read Soroban smart contract storage state' })
  async readContractState(
    @Param('contractId') contractId: string,
    @Param('key') key: string,
  ) {
    return this.blockchainService.readContractState(contractId, key);
  }
}
