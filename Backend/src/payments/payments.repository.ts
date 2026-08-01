import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Prisma, PaymentStatus, PaymentType } from '@prisma/client';

@Injectable()
export class PaymentsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.PaymentCreateInput) {
    return this.prisma.payment.create({
      data,
      include: {
        task: { select: { id: true, title: true } },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.payment.findUnique({
      where: { id },
      include: {
        task: { select: { id: true, title: true, requesterAddress: true } },
      },
    });
  }

  async findByTxHash(txHash: string) {
    return this.prisma.payment.findUnique({
      where: { txHash },
      include: {
        task: { select: { id: true, title: true } },
      },
    });
  }

  async findMany(params: {
    skip?: number;
    take?: number;
    status?: PaymentStatus;
    type?: PaymentType;
    taskId?: string;
    userAddress?: string;
  }) {
    const where: Prisma.PaymentWhereInput = {};

    if (params.status) where.status = params.status;
    if (params.type) where.type = params.type;
    if (params.taskId) where.taskId = params.taskId;
    if (params.userAddress) {
      where.OR = [
        { sender: params.userAddress },
        { recipient: params.userAddress },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.payment.findMany({
        where,
        skip: params.skip,
        take: params.take,
        orderBy: { createdAt: 'desc' },
        include: {
          task: { select: { id: true, title: true } },
        },
      }),
      this.prisma.payment.count({ where }),
    ]);

    return { data, total };
  }

  async getSummary(userAddress: string) {
    const [totalSpent, totalSettled, refunded] = await Promise.all([
      this.prisma.payment.aggregate({
        where: { sender: userAddress, status: 'COMPLETED' },
        _sum: { amountXLM: true },
      }),
      this.prisma.payment.aggregate({
        where: { recipient: userAddress, status: 'COMPLETED' },
        _sum: { amountXLM: true },
      }),
      this.prisma.payment.aggregate({
        where: { recipient: userAddress, type: 'REFUND', status: 'COMPLETED' },
        _sum: { amountXLM: true },
      }),
    ]);

    const activeEscrow = await this.prisma.escrow.aggregate({
      where: { task: { requesterAddress: userAddress }, status: 'ESCROW_FUNDED' },
      _sum: { amount: true },
    });

    return {
      totalXLMSpent: totalSpent._sum.amountXLM || 0,
      totalSettledXLM: totalSettled._sum.amountXLM || 0,
      refundedXLM: refunded._sum.amountXLM || 0,
      activeEscrowXLM: activeEscrow._sum.amount || 0,
    };
  }
}
