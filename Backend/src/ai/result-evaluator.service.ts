import { Injectable } from '@nestjs/common';

@Injectable()
export class ResultEvaluatorService {
  /**
   * Determine if verification score passes the acceptance threshold.
   */
  evaluateScore(score: number, minThreshold: number = 75): boolean {
    return score >= minThreshold;
  }
}
