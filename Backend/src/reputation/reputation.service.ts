import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { ReputationRepository } from './reputation.repository';
import { ReputationTier } from '@prisma/client';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { WS_EVENTS, REPUTATION_TIERS } from '../common/constants';

@Injectable()
export class ReputationService {
  private readonly logger = new Logger(ReputationService.name);

  constructor(
    private readonly reputationRepository: ReputationRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /**
   * Calculate tier based on score.
   */
  calculateTier(score: number): ReputationTier {
    if (score >= REPUTATION_TIERS.DIAMOND.min) return 'DIAMOND';
    if (score >= REPUTATION_TIERS.PLATINUM.min) return 'PLATINUM';
    if (score >= REPUTATION_TIERS.GOLD.min) return 'GOLD';
    if (score >= REPUTATION_TIERS.SILVER.min) return 'SILVER';
    return 'BRONZE';
  }

  async getReputation(agentId: string) {
    const rep = await this.reputationRepository.findByAgentId(agentId);
    if (!rep) {
      throw new NotFoundException(`Reputation record for agent ${agentId} not found`);
    }
    return rep;
  }

  async getLeaderboard(limit?: number, tier?: ReputationTier) {
    return this.reputationRepository.getLeaderboard(limit ? Number(limit) : 10, tier);
  }

  /**
   * Adjust reputation after task completion or verification.
   */
  async adjustScore(
    agentId: string,
    change: number,
    reason: string,
    taskId?: string,
  ) {
    const current = await this.reputationRepository.findByAgentId(agentId);
    if (!current) {
      throw new NotFoundException(`Reputation for agent ${agentId} not found`);
    }

    const newScore = Math.max(0, Math.min(1000, current.score + change));
    const newTier = this.calculateTier(newScore);

    const updated = await this.reputationRepository.updateScore(
      agentId,
      newScore,
      newTier,
      change,
      reason,
      taskId,
    );

    this.logger.log(`Adjusted reputation for ${agentId}: ${current.score} -> ${newScore} (${newTier})`);
    this.eventEmitter.emit(WS_EVENTS.REPUTATION_UPDATED, { agentId, newScore, newTier, change, reason });

    return updated;
  }
}
