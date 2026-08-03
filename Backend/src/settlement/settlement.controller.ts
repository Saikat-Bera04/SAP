import { Controller, Post, Get, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SettlementService } from './settlement.service';
import { ReleaseSettlementDto } from './dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Settlement')
@ApiBearerAuth()
@Controller('settlement')
export class SettlementController {
  constructor(private readonly settlementService: SettlementService) {}

  @Post('release')
  @ApiOperation({ summary: 'Release settlement — pay worker, verifier, and protocol fee' })
  async release(
    @CurrentUser('sub') userId: string,
    @Body() dto: ReleaseSettlementDto,
  ) {
    return this.settlementService.releaseSettlement(userId, dto.taskId);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get settlement history' })
  async getHistory(@CurrentUser('sub') userId: string) {
    return this.settlementService.getSettlementHistory(userId);
  }
}
