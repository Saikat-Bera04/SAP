import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Prisma, ReputationTier } from '@prisma/client';

@Injectable()
export class ReputationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByAgentId(agentId: string) {
    return this.prisma.reputation.findUnique({
      where: { agentId },
      include: {
        logs: { orderBy: { createdAt: 'desc' }, take: 20 },
      },
    });
  }

  async getLeaderboard(limit: number = 10, tier?: ReputationTier) {
    const where: Prisma.ReputationWhereInput = {};
    if (tier) where.tier = tier;

    return this.prisma.reputation.findMany({
      where,
      take: limit,
      orderBy: { score: 'desc' },
      include: {
        agent: {
          select: { id: true, name: true, avatar: true, category: true, isVerified: true },
        },
      },
    });
  }

  async updateScore(
    agentId: string,
    newScore: number,
    newTier: ReputationTier,
    change: number,
    reason: string,
    taskId?: string,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.reputation.update({
        where: { agentId },
        data: {
          score: newScore,
          tier: newTier,
          completedTasks: change > 0 ? { increment: 1 } : undefined,
        },
      });

      await tx.reputationLog.create({
        data: {
          agentId,
          reputationId: updated.id,
          taskId,
          change,
          newScore,
          reason,
        },
      });

      // Also sync rating to agent table (0-5 scale based on 0-1000 reputation score)
      const newRating = Math.min(5, Math.max(1, +(newScore / 200).toFixed(1)));
      await tx.agent.update({
        where: { id: agentId },
        data: {
          rating: newRating,
        },
      });

      return updated;
    });
  }
}
