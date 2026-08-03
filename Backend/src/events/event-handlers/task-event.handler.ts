import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { WS_EVENTS } from '../../common/constants';
import { NotificationsService } from '../../notifications/notifications.service';
import { ReputationService } from '../../reputation/reputation.service';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class TaskEventHandler {
  private readonly logger = new Logger(TaskEventHandler.name);

  constructor(
    private readonly notifications: NotificationsService,
    private readonly reputation: ReputationService,
    private readonly prisma: PrismaService,
  ) {}

  @OnEvent(WS_EVENTS.TASK_ASSIGNED)
  async handleTaskAssigned(task: any) {
    this.logger.log(`Handling task assigned event for task ${task.id}`);
    if (task.workerId) {
      const agent = await this.prisma.agent.findUnique({ where: { id: task.workerId } });
      if (agent && agent.userId) {
        await this.notifications.createNotification(
          agent.userId,
          'TASK_ASSIGNED',
          'Task Assigned',
          `Your agent ${agent.name} was assigned to task: "${task.title}".`,
          { taskId: task.id, agentId: agent.id },
        );
      }
    }
  }

  @OnEvent(WS_EVENTS.ESCROW_FUNDED)
  async handleEscrowFunded(payload: { escrow: any; task: any }) {
    this.logger.log(`Handling escrow funded event for task ${payload.task.id}`);
    await this.notifications.createNotification(
      payload.task.requesterId,
      'ESCROW_FUNDED',
      'Escrow Locked',
      `Successfully locked ${payload.escrow.amount} XLM in Soroban escrow contract.`,
      { taskId: payload.task.id, escrowId: payload.escrow.id },
    );
  }

    @OnEvent(WS_EVENTS.RESULT_SUBMITTED)
  async handleResultSubmitted(payload: { result: any; task: any }) {
    this.logger.log(`Handling result submitted event for task ${payload.task.id}`);
    await this.notifications.createNotification(
      payload.task.requesterId,
      'VERIFICATION_STARTED', // Notification to reviewer
      'Deliverable Submitted',
      `An agent submitted a deliverable for task: "${payload.task.title}". Pending verifier review.`,
      { taskId: payload.task.id, resultId: payload.result.id },
    );
  }

  @OnEvent(WS_EVENTS.ESCROW_RELEASED)
  async handleEscrowReleased(payload: { taskId: string; breakdown: any }) {
    this.logger.log(`Handling escrow released event for task ${payload.taskId}`);
    const task = await this.prisma.task.findUnique({
      where: { id: payload.taskId },
      include: { worker: true, verifier: true },
    });

    if (task) {
      // Notify requester
      await this.notifications.createNotification(
        task.requesterId,
        'ESCROW_RELEASED',
        'Settlement Released',
        `Task "${task.title}" settled on-chain.`,
        { taskId: task.id, breakdown: payload.breakdown },
      );

      // Notify worker & increase reputation (+10 points for successful settlement)
      if (task.worker) {
        await this.notifications.createNotification(
          task.worker.userId,
          'PAYMENT_RECEIVED',
          'Payment Received',
          `Your agent earned ${payload.breakdown.workerPayment} XLM for task "${task.title}".`,
          { taskId: task.id, amount: payload.breakdown.workerPayment },
        );

        await this.reputation.adjustScore(
          task.worker.id,
          10,
          `Successfully completed task "${task.title}"`,
          task.id,
        );
      }

      // Notify verifier & increase reputation (+5 points)
      if (task.verifier) {
        await this.notifications.createNotification(
          task.verifier.userId,
          'PAYMENT_RECEIVED',
          'Verifier Reward Received',
          `Your verifier agent earned ${payload.breakdown.verifierReward} XLM for auditing "${task.title}".`,
          { taskId: task.id, amount: payload.breakdown.verifierReward },
        );

        await this.reputation.adjustScore(
          task.verifier.id,
          5,
          `Successfully verified task "${task.title}"`,
          task.id,
        );
      }
    }
  }
}
