import {
  Injectable,
  NotFoundException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { AgentsRepository } from './agents.repository';
import { CreateAgentDto, UpdateAgentDto, QueryAgentDto } from './dto';
import { PrismaService } from '../database/prisma.service';
import { AgentStatus } from '@prisma/client';
import { parsePagination, paginatedResponse } from '../common/utils/pagination.util';
import { INITIAL_REPUTATION_SCORE } from '../common/constants';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class AgentsService {
  private readonly logger = new Logger(AgentsService.name);

  constructor(
    private readonly agentsRepository: AgentsRepository,
    private readonly prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async register(userId: string, dto: CreateAgentDto) {
    // Create agent with initial reputation
    const agent = await this.prisma.agent.create({
      data: {
        userId,
        name: dto.name,
        avatar: dto.avatar,
        description: dto.description,
        category: dto.category,
        aiType: dto.aiType || 'AUTONOMOUS',
        capabilities: dto.capabilities,
        experience: dto.experience,
        pricePerTask: dto.pricePerTask,
        reputation: {
          create: {
            score: INITIAL_REPUTATION_SCORE,
            tier: 'SILVER',
          },
        },
      },
      include: { reputation: true },
    });

    this.logger.log(`Agent registered: ${agent.id} (${agent.name})`);

    return agent;
  }

  async findAll(query: QueryAgentDto) {
    const { skip, take, page, limit } = parsePagination({
      page: query.page,
      limit: query.limit,
    });

    const { data, total } = await this.agentsRepository.findMany({
      skip,
      take,
      category: query.category,
      status: query.status as AgentStatus | undefined,
      search: query.search,
    });

    return paginatedResponse(data, total, page, limit);
  }

  async findById(id: string) {
    const agent = await this.agentsRepository.findById(id);
    if (!agent) {
      throw new NotFoundException(`Agent ${id} not found`);
    }
    return agent;
  }

  async update(id: string, userId: string, dto: UpdateAgentDto) {
    const agent = await this.agentsRepository.findById(id);
    if (!agent) {
      throw new NotFoundException(`Agent ${id} not found`);
    }
    if (agent.userId !== userId) {
      throw new ConflictException('You can only update your own agents');
    }

    return this.agentsRepository.update(id, dto);
  }

  async getMyAgents(userId: string) {
    return this.agentsRepository.findByUserId(userId);
  }
}
