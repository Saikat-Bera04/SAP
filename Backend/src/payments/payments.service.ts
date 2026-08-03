import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PaymentsRepository } from './payments.repository';
import { QueryPaymentDto } from './dto';
import { parsePagination, paginatedResponse } from '../common/utils/pagination.util';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(private readonly paymentsRepository: PaymentsRepository) {}

  async findAll(query: QueryPaymentDto, userAddress?: string) {
    const { skip, take, page, limit } = parsePagination({
      page: query.page,
      limit: query.limit,
    });

    const { data, total } = await this.paymentsRepository.findMany({
      skip,
      take,
      status: query.status,
      type: query.type,
      taskId: query.taskId,
      userAddress,
    });

    return paginatedResponse(data, total, page, limit);
  }

  async findById(id: string) {
    const payment = await this.paymentsRepository.findById(id);
    if (!payment) {
      throw new NotFoundException(`Payment ${id} not found`);
    }
    return payment;
  }

  async findByTxHash(txHash: string) {
    const payment = await this.paymentsRepository.findByTxHash(txHash);
    if (!payment) {
      throw new NotFoundException(`Payment with txHash ${txHash} not found`);
    }
    return payment;
  }

  async getSummary(userAddress: string) {
    return this.paymentsRepository.getSummary(userAddress);
  }
}
