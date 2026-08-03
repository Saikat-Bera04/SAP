import { Injectable, Logger } from '@nestjs/common';
import { GeminiClientService } from './gemini-client.service';
import { PromptManagerService } from './prompt-manager.service';

@Injectable()
export class TaskAnalyzerService {
  private readonly logger = new Logger(TaskAnalyzerService.name);

  constructor(
    private readonly geminiClient: GeminiClientService,
    private readonly promptManager: PromptManagerService,
  ) {}

  async analyzeTask(title: string, description: string, category: string) {
    this.logger.log(`Analyzing task: "${title}"`);
    const prompt = this.promptManager.getPlannerPrompt(title, description, category);
    return this.geminiClient.generateJson(prompt, 'You are an expert technical project planner for Web3 and AI systems.');
  }
}
