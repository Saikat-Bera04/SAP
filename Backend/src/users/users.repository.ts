import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        agents: true,
        _count: {
          select: {
            tasksCreated: true,
            agents: true,
            notifications: true,
          },
        },
      },
    });
  }

  async findByWallet(walletAddress: string) {
    return this.prisma.user.findUnique({
      where: { walletAddress },
    });
  }

  async update(id: string, data: Prisma.UserUpdateInput) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async getUserStats(userId: string) {
    const [taskCount, agentCount, settledTasks] = await Promise.all([
      this.prisma.task.count({ where: { requesterId: userId } }),
      this.prisma.agent.count({ where: { userId } }),
      this.prisma.task.count({
        where: { requesterId: userId, escrowStatus: 'SETTLED' },
      }),
    ]);

    return {
      totalTasksCreated: taskCount,
      totalAgents: agentCount,
      totalSettledTasks: settledTasks,
    };
  }
}
