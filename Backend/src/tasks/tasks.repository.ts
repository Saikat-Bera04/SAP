import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Prisma, EscrowStatus, AgentCategory } from '@prisma/client';

@Injectable()
export class TasksRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.TaskCreateInput) {
    return this.prisma.task.create({
      data,
      include: {
        timeline: { orderBy: { timestamp: 'asc' } },
        worker: { select: { id: true, name: true, avatar: true } },
        verifier: { select: { id: true, name: true, avatar: true } },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.task.findUnique({
      where: { id },
      include: {
        timeline: { orderBy: { timestamp: 'asc' } },
        worker: { select: { id: true, name: true, avatar: true } },
        verifier: { select: { id: true, name: true, avatar: true } },
        escrow: true,
        results: true,
        payments: true,
      },
    });
  }

  async findMany(params: {
    skip?: number;
    take?: number;
    status?: EscrowStatus;
    category?: AgentCategory;
    search?: string;
    requesterId?: string;
  }) {
    const where: Prisma.TaskWhereInput = {};

    if (params.status) where.escrowStatus = params.status;
    if (params.category) where.category = params.category;
    if (params.requesterId) where.requesterId = params.requesterId;
    if (params.search) {
      where.OR = [
        { title: { contains: params.search, mode: 'insensitive' } },
        { description: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.task.findMany({
        where,
        skip: params.skip,
        take: params.take,
        orderBy: { createdAt: 'desc' },
        include: {
          timeline: { orderBy: { timestamp: 'desc' }, take: 1 },
          worker: { select: { id: true, name: true, avatar: true } },
          verifier: { select: { id: true, name: true, avatar: true } },
        },
      }),
      this.prisma.task.count({ where }),
    ]);

    return { data, total };
  }

  async update(id: string, data: Prisma.TaskUpdateInput) {
    return this.prisma.task.update({
      where: { id },
      data,
      include: {
        timeline: { orderBy: { timestamp: 'asc' } },
        worker: { select: { id: true, name: true, avatar: true } },
        verifier: { select: { id: true, name: true, avatar: true } },
      },
    });
  }

  async delete(id: string) {
    return this.prisma.task.delete({ where: { id } });
  }

  async addTimelineEvent(
    taskId: string,
    event: {
      status: EscrowStatus;
      title: string;
      description: string;
      txHash?: string;
    },
  ) {
    return this.prisma.taskTimelineEvent.create({
      data: {
        taskId,
        ...event,
      },
    });
  }
}
