import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { QueryPaymentDto } from './dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user payments history' })
  async getMyPayments(
    @CurrentUser('walletAddress') walletAddress: string,
    @Query() query: QueryPaymentDto,
  ) {
    return this.paymentsService.findAll(query, walletAddress);
  }

  @Get('summary')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user payment summary stats' })
  async getMySummary(@CurrentUser('walletAddress') walletAddress: string) {
    return this.paymentsService.getSummary(walletAddress);
  }

  @Public()
  @Get('all')
  @ApiOperation({ summary: 'List all public payments with filtering' })
  async findAll(@Query() query: QueryPaymentDto) {
    return this.paymentsService.findAll(query);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get payment by ID' })
  async findById(@Param('id') id: string) {
    return this.paymentsService.findById(id);
  }
}
