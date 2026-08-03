import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { PinataService } from './pinata.service';
import { UploadResultDto } from './dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { WS_EVENTS } from '../common/constants';

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly pinata: PinataService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /**
   * Upload deliverable result to IPFS and save record to DB.
   */
  async uploadResult(userId: string, dto: UploadResultDto) {
    const task = await this.prisma.task.findUnique({
      where: { id: dto.taskId },
      include: { worker: true },
    });

    if (!task) {
      throw new NotFoundException(`Task ${dto.taskId} not found`);
    }

    if (task.escrowStatus !== 'IN_PROGRESS') {
      throw new BadRequestException(`Cannot submit result for task in status ${task.escrowStatus}`);
    }

    // Pin content to IPFS
    const ipfsPayload = {
      taskId: dto.taskId,
      agentId: dto.agentId,
      type: dto.type,
      content: dto.content,
      metadata: dto.metadata || {},
      timestamp: new Date().toISOString(),
    };

    const ipfsHash = await this.pinata.pinJSONToIPFS(ipfsPayload, `Task-${dto.taskId}-Result`);

    // Create result in DB and update task status
    const result = await this.prisma.$transaction(async (tx) => {
      const resRecord = await tx.result.create({
        data: {
          taskId: dto.taskId,
          agentId: dto.agentId,
          type: dto.type,
          content: dto.content,
          ipfsHash,
          metadata: dto.metadata || {},
        },
      });

      await tx.task.update({
        where: { id: dto.taskId },
        data: {
          escrowStatus: 'VERIFICATION_PENDING',
        },
      });

      await tx.taskTimelineEvent.create({
        data: {
          taskId: dto.taskId,
          status: 'VERIFICATION_PENDING',
          title: 'Work Deliverable Submitted',
          description: `Deliverable pinned to IPFS (${ipfsHash}) and pending verifier audit.`,
        },
      });

      return resRecord;
    });

    this.logger.log(`Result uploaded for task ${dto.taskId} -> IPFS CID ${ipfsHash}`);
    this.eventEmitter.emit(WS_EVENTS.RESULT_SUBMITTED, { result, task });

    return {
      ...result,
      ipfsGatewayUrl: this.pinata.getGatewayUrl(ipfsHash),
    };
  }

  async getResultsByTask(taskId: string) {
    const results = await this.prisma.result.findMany({
      where: { taskId },
      orderBy: { submittedAt: 'desc' },
    });

    return results.map((r) => ({
      ...r,
      ipfsGatewayUrl: this.pinata.getGatewayUrl(r.ipfsHash || ''),
    }));
  }
}
