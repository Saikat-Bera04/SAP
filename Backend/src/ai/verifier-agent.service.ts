import { Injectable, Logger } from '@nestjs/common';
import { GeminiClientService } from './gemini-client.service';
import { PromptManagerService } from './prompt-manager.service';
import { ResponseValidatorService } from './response-validator.service';
import { ResultEvaluatorService } from './result-evaluator.service';

@Injectable()
export class VerifierAgentService {
  private readonly logger = new Logger(VerifierAgentService.name);

  constructor(
    private readonly geminiClient: GeminiClientService,
    private readonly promptManager: PromptManagerService,
    private readonly responseValidator: ResponseValidatorService,
    private readonly resultEvaluator: ResultEvaluatorService,
  ) {}

  async verifyDeliverable(title: string, description: string, workerOutput: string) {
    this.logger.log(`VerifierAgent verifying task "${title}"`);
    const prompt = this.promptManager.getVerifierPrompt(title, description, workerOutput);
    const result = await this.geminiClient.generateJson(
      prompt,
      'You are a strict, objective technical auditor and quality assurance lead.',
    );

    const isValid = this.responseValidator.validateVerificationOutput(result);
    const passed = isValid && this.resultEvaluator.evaluateScore(result.score);

    return {
      ...result,
      passed,
    };
  }
}
