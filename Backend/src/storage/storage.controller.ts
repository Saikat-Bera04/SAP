import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { StorageService } from './storage.service';
import { UploadResultDto } from './dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Storage & IPFS')
@Controller('results')
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @Post('upload')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Upload task deliverable result to IPFS' })
  async upload(
    @CurrentUser('sub') userId: string,
    @Body() dto: UploadResultDto,
  ) {
    return this.storageService.uploadResult(userId, dto);
  }

  @Public()
  @Get(':taskId')
  @ApiOperation({ summary: 'Get all submitted deliverables for a task' })
  async getByTask(@Param('taskId') taskId: string) {
    return this.storageService.getResultsByTask(taskId);
  }
}
