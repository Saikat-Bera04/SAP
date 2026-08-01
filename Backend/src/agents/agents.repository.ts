import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Prisma, AgentCategory, AgentStatus } from '@prisma/client';

@Injectable()
export class AgentsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.AgentCreateInput) {
    return this.prisma.agent.create({
      data,
      include: { reputation: true },
    });
  }

  async findById(id: string) {
    return this.prisma.agent.findUnique({
      where: { id },
      include: {
        reputation: {
          include: { logs: { orderBy: { createdAt: 'desc' }, take: 10 } },
        },
        user: { select: { walletAddress: true, username: true } },
        _count: {
          select: { tasksAsWorker: true, tasksAsVerifier: true, results: true },
        },
      },
    });
  }

  async findMany(params: {
    skip?: number;
    take?: number;
    category?: AgentCategory;
    status?: AgentStatus;
    search?: string;
  }) {
    const where: Prisma.AgentWhereInput = {};

    if (params.category) {
      where.category = params.category;
    }

    if (params.status) {
      where.status = params.status;
    }

    if (params.search) {
      where.OR = [
        { name: { contains: params.search, mode: 'insensitive' } },
        { description: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.agent.findMany({
        where,
        skip: params.skip,
        take: params.take,
        orderBy: { rating: 'desc' },
        include: {
          reputation: true,
          user: { select: { walletAddress: true } },
        },
      }),
      this.prisma.agent.count({ where }),
    ]);

    return { data, total };
  }

  async update(id: string, data: Prisma.AgentUpdateInput) {
    return this.prisma.agent.update({
      where: { id },
      data,
      include: { reputation: true },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.agent.findMany({
      where: { userId },
      include: { reputation: true },
    });
  }

  async findAvailableByCategory(category: AgentCategory) {
    return this.prisma.agent.findMany({
      where: { category, status: 'AVAILABLE' },
      orderBy: [{ rating: 'desc' }, { successRate: 'desc' }],
      take: 10,
    });
  }
}
