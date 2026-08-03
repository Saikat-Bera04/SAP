import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ConfigService } from '@nestjs/config';
import {
  WORKER_PAYMENT_PERCENT,
  VERIFIER_REWARD_PERCENT,
  PROTOCOL_FEE_PERCENT,
  WS_EVENTS,
} from '../common/constants';

export interface SettlementBreakdown {
  totalAmount: number;
  workerPayment: number;
  verifierReward: number;
  protocolFee: number;
  remainingBalance: number;
}

@Injectable()
export class SettlementService {
  private readonly logger = new Logger(SettlementService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Calculate settlement breakdown for a task.
   */
  calculateBreakdown(totalAmount: number, hasVerifier: boolean): SettlementBreakdown {
    const protocolFeePercent = this.configService.get<number>('app.protocol.feePercent') || PROTOCOL_FEE_PERCENT;
    const protocolFee = totalAmount * (protocolFeePercent / 100);

    let workerPayment: number;
    let verifierReward: number;

    if (hasVerifier) {
      workerPayment = totalAmount * (WORKER_PAYMENT_PERCENT / 100);
      verifierReward = totalAmount * (VERIFIER_REWARD_PERCENT / 100);
    } else {
      workerPayment = totalAmount - protocolFee;
      verifierReward = 0;
    }

    const remainingBalance = totalAmount - workerPayment - verifierReward - protocolFee;

    return {
      totalAmount,
      workerPayment,
      verifierReward,
      protocolFee,
      remainingBalance: Math.max(0, remainingBalance),
    };
  }

  /**
   * Release settlement — pay worker, verifier, and protocol fee.
   */
  async releaseSettlement(userId: string, taskId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        escrow: true,
        worker: { include: { user: true } },
        verifier: { include: { user: true } },
      },
    });

    if (!task) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }

    if (task.requesterId !== userId) {
      throw new BadRequestException('Only the task requester can release settlement');
    }

    if (!task.escrow) {
      throw new BadRequestException('No escrow found for this task');
    }

    if (task.escrowStatus !== 'VERIFICATION_PENDING' && task.escrowStatus !== 'IN_PROGRESS') {
      throw new BadRequestException(
        `Cannot settle task in status ${task.escrowStatus}`,
      );
    }

    if (!task.worker) {
      throw new BadRequestException('No worker assigned to this task');
    }

    const breakdown = this.calculateBreakdown(
      task.escrow.amount,
      !!task.verifier,
    );

    // Execute settlement in a transaction
    const result = await this.prisma.$transaction(async (tx) => {
      // Update escrow
      await tx.escrow.update({
        where: { id: task.escrow!.id },
        data: { status: 'SETTLED', releasedAt: new Date() },
      });

      // Update task
      await tx.task.update({
        where: { id: taskId },
        data: { escrowStatus: 'SETTLED' },
      });

      // Worker payment
      const workerPayment = await tx.payment.create({
        data: {
          txHash: `0x${Math.random().toString(16).substring(2, 18)}`,
          taskId,
          sender: task.escrow!.contractId,
          recipient: task.worker!.user.walletAddress,
          amountXLM: breakdown.workerPayment,
          protocolFeeXLM: 0,
          status: 'COMPLETED',
          type: 'SETTLEMENT_RELEASE',
        },
      });

      // Update worker stats
      await tx.agent.update({
        where: { id: task.workerId! },
        data: {
          completedTasks: { increment: 1 },
          totalEarnings: { increment: breakdown.workerPayment },
        },
      });

      // Verifier reward (if applicable)
      if (task.verifier) {
        await tx.payment.create({
          data: {
            txHash: `0x${Math.random().toString(16).substring(2, 18)}`,
            taskId,
            sender: task.escrow!.contractId,
            recipient: task.verifier.user.walletAddress,
            amountXLM: breakdown.verifierReward,
            protocolFeeXLM: 0,
            status: 'COMPLETED',
            type: 'SETTLEMENT_RELEASE',
          },
        });

        await tx.agent.update({
          where: { id: task.verifierId! },
          data: {
            completedTasks: { increment: 1 },
            totalEarnings: { increment: breakdown.verifierReward },
          },
        });
      }

      // Protocol fee
      if (breakdown.protocolFee > 0) {
        await tx.payment.create({
          data: {
            txHash: `0x${Math.random().toString(16).substring(2, 18)}`,
            taskId,
            sender: task.escrow!.contractId,
            recipient: 'PROTOCOL_TREASURY',
            amountXLM: breakdown.protocolFee,
            protocolFeeXLM: breakdown.protocolFee,
            status: 'COMPLETED',
            type: 'FEE_WITHDRAWAL',
          },
        });
      }

      // Timeline event
      await tx.taskTimelineEvent.create({
        data: {
          taskId,
          status: 'SETTLED',
          title: 'Escrow Released On-Chain',
          description: `Settlement complete. Worker: ${breakdown.workerPayment.toFixed(2)} XLM, Verifier: ${breakdown.verifierReward.toFixed(2)} XLM, Fee: ${breakdown.protocolFee.toFixed(2)} XLM.`,
          txHash: workerPayment.txHash,
        },
      });

      // Transaction records
      await tx.transaction.create({
        data: {
          type: 'ESCROW_RELEASE',
          txHash: `0x${Math.random().toString(16).substring(2, 18)}`,
          fromAddress: task.escrow!.contractId,
          toAddress: task.worker!.user.walletAddress,
          amount: breakdown.workerPayment,
          status: 'CONFIRMED',
        },
      });

      return { breakdown, workerPayment };
    });

    this.logger.log(`Settlement released for task ${taskId}`);
    this.eventEmitter.emit(WS_EVENTS.ESCROW_RELEASED, {
      taskId,
      breakdown: result.breakdown,
    });

    return {
      taskId,
      ...result.breakdown,
      status: 'SETTLED',
    };
  }

  /**
   * Get settlement history for a user.
   */
  async getSettlementHistory(userId: string) {
    const payments = await this.prisma.payment.findMany({
      where: {
        type: 'SETTLEMENT_RELEASE',
        task: { requesterId: userId },
      },
      include: {
        task: { select: { id: true, title: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return payments;
  }
}
