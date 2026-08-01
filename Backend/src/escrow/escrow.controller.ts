import {
  Controller,
  Post,
  Get,
  Param,
  Body,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { EscrowService } from './escrow.service';
import { CreateEscrowDto, RefundEscrowDto } from './dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Escrow')
@ApiBearerAuth()
@Controller('escrow')
export class EscrowController {
  constructor(private readonly escrowService: EscrowService) {}

  @Post('create')
  @ApiOperation({ summary: 'Create escrow and lock funds for a task' })
  async create(
    @CurrentUser('sub') userId: string,
    @Body() dto: CreateEscrowDto,
  ) {
    return this.escrowService.createEscrow(userId, dto);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get escrow by ID' })
  async getEscrow(@Param('id') id: string) {
    return this.escrowService.getEscrow(id);
  }

  @Post('refund')
  @ApiOperation({ summary: 'Refund an escrow' })
  async refund(
    @CurrentUser('sub') userId: string,
    @Body() dto: RefundEscrowDto,
  ) {
    return this.escrowService.refundEscrow(userId, dto.escrowId);
  }
}
