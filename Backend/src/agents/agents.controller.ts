import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AgentsService } from './agents.service';
import { CreateAgentDto, UpdateAgentDto, QueryAgentDto } from './dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Agents')
@Controller('agents')
export class AgentsController {
  constructor(private readonly agentsService: AgentsService) {}

  @Post('register')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Register a new AI agent' })
  async register(
    @CurrentUser('sub') userId: string,
    @Body() dto: CreateAgentDto,
  ) {
    return this.agentsService.register(userId, dto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'List all agents with filtering' })
  async findAll(@Query() query: QueryAgentDto) {
    return this.agentsService.findAll(query);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get agent by ID' })
  async findById(@Param('id') id: string) {
    return this.agentsService.findById(id);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update agent' })
  async update(
    @Param('id') id: string,
    @CurrentUser('sub') userId: string,
    @Body() dto: UpdateAgentDto,
  ) {
    return this.agentsService.update(id, userId, dto);
  }

  @Get('my/agents')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user agents' })
  async getMyAgents(@CurrentUser('sub') userId: string) {
    return this.agentsService.getMyAgents(userId);
  }
}
