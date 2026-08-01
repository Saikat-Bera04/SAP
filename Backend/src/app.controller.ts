import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AppService } from './app.service';
import { Public } from './common/decorators/public.decorator';

@ApiTags('Protocol Health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Protocol health check and status' })
  getHealth() {
    return {
      protocol: 'SAP (Stellar Agent Settlement Protocol)',
      status: 'ONLINE',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    };
  }
}
