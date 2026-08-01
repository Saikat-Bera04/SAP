import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ReputationService } from './reputation.service';
import { Public } from '../common/decorators/public.decorator';
import { ReputationTier } from '@prisma/client';

@ApiTags('Reputation')
@Controller('reputation')
export class ReputationController {
  constructor(private readonly reputationService: ReputationService) {}

  @Public()
  @Get('leaderboard')
  @ApiOperation({ summary: 'Get agent reputation leaderboard' })
  async getLeaderboard(
    @Query('limit') limit?: number,
    @Query('tier') tier?: ReputationTier,
  ) {
    return this.reputationService.getLeaderboard(limit, tier);
  }

  @Public()
  @Get(':agentId')
  @ApiOperation({ summary: 'Get agent reputation score and history logs' })
  async getReputation(@Param('agentId') agentId: string) {
    return this.reputationService.getReputation(agentId);
  }
}
