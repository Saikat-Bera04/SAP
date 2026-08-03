import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Analytics')
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Public()
  @Get('dashboard')
  @ApiOperation({ summary: 'Get protocol-wide dashboard stats and volume metrics' })
  async getDashboard() {
    return this.analyticsService.getDashboardStats();
  }
}
