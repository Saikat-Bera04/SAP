import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { WS_EVENTS } from '../common/constants';
import { CreateEscrowDto } from './dto';

@Injectable()
export class EscrowService {
  private readonly logger = new Logger(EscrowService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /**
   * Create an escrow and lock funds for a task.
   * In production, this would invoke the Soroban escrow smart contract.
   */
  async createEscrow(userId: string, dto: CreateEscrowDto) {
    const task = await this.prisma.task.findUnique({
      where: { id: dto.taskId },
      include: { escrow: true },
    });

    if (!task) {
      throw new NotFoundException(`Task ${dto.taskId} not found`);
    }

    if (task.requesterId !== userId) {
      throw new BadRequestException('Only the task requester can create an escrow');
    }

    if (task.escrow) {
      throw new BadRequestException('Escrow already exists for this task');
    }

    if (dto.amount !== task.rewardXLM) {
      throw new BadRequestException(
        `Escrow amount (${dto.amount} XLM) must match task reward (${task.rewardXLM} XLM)`,
      );
    }

    // TODO: Invoke Soroban escrow contract here
    // const contractResult = await blockchainService.invokeEscrowContract(...)
    const mockContractId = `C${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    // Create escrow record and update task
    const escrow = await this.prisma.$transaction(async (tx) => {
      const escrowRecord = await tx.escrow.create({
        data: {
          taskId: task.id,
          contractId: mockContractId,
          amount: dto.amount,
          status: 'ESCROW_FUNDED',
        },
      });

      await tx.task.update({
        where: { id: task.id },
        data: {
          escrowStatus: 'ESCROW_FUNDED',
          escrowContractId: mockContractId,
        },
      });

      await tx.taskTimelineEvent.create({
        data: {
          taskId: task.id,
          status: 'ESCROW_FUNDED',
          title: 'Escrow Locked On-Chain',
          description: `${dto.amount} XLM locked in trustless Soroban escrow contract ${mockContractId}.`,
          txHash: `0x${Math.random().toString(16).substring(2, 10)}`,
        },
      });

      // Record the payment
      await tx.payment.create({
        data: {
          txHash: `0x${Math.random().toString(16).substring(2, 18)}`,
          taskId: task.id,
          sender: task.requesterAddress,
          recipient: mockContractId,
          amountXLM: dto.amount,
          status: 'ESCROW_LOCKED',
          type: 'ESCROW_DEPOSIT',
        },
      });

      // Record the transaction
      await tx.transaction.create({
        data: {
          type: 'ESCROW_LOCK',
          txHash: `0x${Math.random().toString(16).substring(2, 18)}`,
          fromAddress: task.requesterAddress,
          toAddress: mockContractId,
          amount: dto.amount,
          status: 'CONFIRMED',
        },
      });

      return escrowRecord;
    });

    this.logger.log(`Escrow created: ${escrow.id} for task ${task.id}`);
    this.eventEmitter.emit(WS_EVENTS.ESCROW_FUNDED, { escrow, task });

    return escrow;
  }

  async getEscrow(escrowId: string) {
    const escrow = await this.prisma.escrow.findUnique({
      where: { id: escrowId },
      include: { task: true },
    });

    if (!escrow) {
      throw new NotFoundException(`Escrow ${escrowId} not found`);
    }

    return escrow;
  }

  async getEscrowByTaskId(taskId: string) {
    return this.prisma.escrow.findUnique({
      where: { taskId },
      include: { task: true },
    });
  }

  /**
   * Refund an escrow (cancel task and return funds).
   */
  async refundEscrow(userId: string, escrowId: string) {
    const escrow = await this.prisma.escrow.findUnique({
      where: { id: escrowId },
      include: { task: true },
    });

    if (!escrow) {
      throw new NotFoundException(`Escrow ${escrowId} not found`);
    }

    if (escrow.task.requesterId !== userId) {
      throw new BadRequestException('Only the task requester can refund an escrow');
    }

    if (escrow.status !== 'ESCROW_FUNDED') {
      throw new BadRequestException('Escrow can only be refunded when in ESCROW_FUNDED status');
    }

    // TODO: Invoke Soroban refund on-chain

    const updated = await this.prisma.$transaction(async (tx) => {
      const updatedEscrow = await tx.escrow.update({
        where: { id: escrowId },
        data: {
          status: 'REFUNDED',
          cancelledAt: new Date(),
        },
      });

      await tx.task.update({
        where: { id: escrow.taskId },
        data: { escrowStatus: 'REFUNDED' },
      });

      await tx.taskTimelineEvent.create({
        data: {
          taskId: escrow.taskId,
          status: 'REFUNDED',
          title: 'Escrow Refunded',
          description: `${escrow.amount} XLM refunded to requester.`,
          txHash: `0x${Math.random().toString(16).substring(2, 10)}`,
        },
      });

      return updatedEscrow;
    });

    this.logger.log(`Escrow refunded: ${escrowId}`);

    return updated;
  }
}
