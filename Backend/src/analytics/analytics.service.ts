import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class AnalyticsService {
  private readonly logger = new Logger(AnalyticsService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Get protocol-wide dashboard metrics and statistics.
   */
  async getDashboardStats() {
    this.logger.log('Calculating protocol analytics dashboard metrics');

    const [
      totalUsers,
      totalAgents,
      totalTasks,
      settledTasks,
      inProgressTasks,
      totalVolume,
      protocolRevenue,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.agent.count(),
      this.prisma.task.count(),
      this.prisma.task.count({ where: { escrowStatus: 'SETTLED' } }),
      this.prisma.task.count({ where: { escrowStatus: 'IN_PROGRESS' } }),
      this.prisma.payment.aggregate({
        where: { status: 'COMPLETED', type: 'SETTLEMENT_RELEASE' },
        _sum: { amountXLM: true },
      }),
      this.prisma.payment.aggregate({
        where: { status: 'COMPLETED', type: 'FEE_WITHDRAWAL' },
        _sum: { amountXLM: true },
      }),
    ]);

    // Calculate agent breakdown by category
    const categoryBreakdownRaw = await this.prisma.agent.groupBy({
      by: ['category'],
      _count: { category: true },
    });

    const agentCategories = categoryBreakdownRaw.map((item) => ({
      category: item.category,
      count: item._count.category,
    }));

    // Get top performing agents by total earnings
    const topAgents = await this.prisma.agent.findMany({
      take: 5,
      orderBy: { totalEarnings: 'desc' },
      select: {
        id: true,
        name: true,
        avatar: true,
        category: true,
        rating: true,
        totalEarnings: true,
        completedTasks: true,
      },
    });

    // Recent activity timeline
    const recentTasks = await this.prisma.task.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        rewardXLM: true,
        escrowStatus: true,
        createdAt: true,
      },
    });

    return {
      overview: {
        totalUsers,
        totalAgents,
        totalTasks,
        settledTasks,
        inProgressTasks,
        totalSettlementVolumeXLM: totalVolume._sum.amountXLM || 0,
        protocolRevenueXLM: protocolRevenue._sum.amountXLM || 0,
      },
      agentCategories,
      topAgents,
      recentTasks,
      timestamp: new Date().toISOString(),
    };
  }
}
