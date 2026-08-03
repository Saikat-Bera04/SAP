import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class ResponseValidatorService {
  private readonly logger = new Logger(ResponseValidatorService.name);

  /**
   * Validate if a verifier response conforms to schema and quality thresholds.
   */
  validateVerificationOutput(output: any): boolean {
    if (!output || typeof output !== 'object') {
      this.logger.error('Verification output is not an object');
      return false;
    }

    if (typeof output.verified !== 'boolean' || typeof output.score !== 'number') {
      this.logger.error('Verification output missing required boolean/number fields');
      return false;
    }

    return true;
  }
}
