import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { TasksRepository } from './tasks.repository';
import { CreateTaskDto, UpdateTaskDto, QueryTaskDto } from './dto';
import { parsePagination, paginatedResponse } from '../common/utils/pagination.util';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { WS_EVENTS } from '../common/constants';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    private readonly tasksRepository: TasksRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(userId: string, walletAddress: string, dto: CreateTaskDto) {
    const task = await this.tasksRepository.create({
      title: dto.title,
      description: dto.description,
      rewardXLM: dto.rewardXLM,
      deadline: new Date(dto.deadline),
      category: dto.category,
      verificationRequired: dto.verificationRequired ?? true,
      requesterAddress: walletAddress,
      requester: { connect: { id: userId } },
      metadata: dto.metadata || {},
      timeline: {
        create: {
          status: 'CREATED',
          title: 'Task Published',
          description: `Requester published task with ${dto.rewardXLM} XLM reward.`,
        },
      },
    });

    this.logger.log(`Task created: ${task.id}`);
    this.eventEmitter.emit(WS_EVENTS.TASK_CREATED, task);

    return task;
  }

  async findAll(query: QueryTaskDto) {
    const { skip, take, page, limit } = parsePagination({
      page: query.page,
      limit: query.limit,
    });

    const { data, total } = await this.tasksRepository.findMany({
      skip,
      take,
      status: query.status,
      category: query.category,
      search: query.search,
    });

    return paginatedResponse(data, total, page, limit);
  }

  async findById(id: string) {
    const task = await this.tasksRepository.findById(id);
    if (!task) {
      throw new NotFoundException(`Task ${id} not found`);
    }
    return task;
  }

  async update(id: string, userId: string, dto: UpdateTaskDto) {
    const task = await this.tasksRepository.findById(id);
    if (!task) {
      throw new NotFoundException(`Task ${id} not found`);
    }
    if (task.requesterId !== userId) {
      throw new ForbiddenException('You can only update your own tasks');
    }

    // Handle worker assignment
    if (dto.workerId && !task.workerId) {
      const updated = await this.tasksRepository.update(id, {
        worker: { connect: { id: dto.workerId } },
        escrowStatus: 'IN_PROGRESS',
      });

      await this.tasksRepository.addTimelineEvent(id, {
        status: 'IN_PROGRESS',
        title: 'Agent Worker Assigned',
        description: `Worker agent assigned to task.`,
      });

      this.eventEmitter.emit(WS_EVENTS.TASK_ASSIGNED, updated);
      return updated;
    }

    // Handle verifier assignment
    if (dto.verifierId && !task.verifierId) {
      return this.tasksRepository.update(id, {
        verifier: { connect: { id: dto.verifierId } },
      });
    }

    // Handle status update
    if (dto.escrowStatus) {
      const updated = await this.tasksRepository.update(id, {
        escrowStatus: dto.escrowStatus,
      });

      await this.tasksRepository.addTimelineEvent(id, {
        status: dto.escrowStatus,
        title: `Status updated to ${dto.escrowStatus}`,
        description: `Task status changed to ${dto.escrowStatus}.`,
      });

      this.eventEmitter.emit(WS_EVENTS.TASK_UPDATED, updated);
      return updated;
    }

    return this.tasksRepository.update(id, {
      title: dto.title,
      description: dto.description,
    });
  }

  async delete(id: string, userId: string) {
    const task = await this.tasksRepository.findById(id);
    if (!task) {
      throw new NotFoundException(`Task ${id} not found`);
    }
    if (task.requesterId !== userId) {
      throw new ForbiddenException('You can only delete your own tasks');
    }
    if (task.escrowStatus !== 'CREATED' && task.escrowStatus !== 'CANCELLED') {
      throw new BadRequestException(
        'Cannot delete a task that is in progress or funded',
      );
    }

    return this.tasksRepository.delete(id);
  }
}
