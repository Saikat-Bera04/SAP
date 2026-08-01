import { Injectable, Logger } from '@nestjs/common';
import { GeminiClientService } from './gemini-client.service';
import { PromptManagerService } from './prompt-manager.service';

@Injectable()
export class WorkerAgentService {
  private readonly logger = new Logger(WorkerAgentService.name);

  constructor(
    private readonly geminiClient: GeminiClientService,
    private readonly promptManager: PromptManagerService,
  ) {}

  async executeTask(title: string, description: string, subtasks?: any[]): Promise<string> {
    this.logger.log(`WorkerAgent executing task "${title}"`);
    const prompt = this.promptManager.getWorkerPrompt(title, description, subtasks);
    return this.geminiClient.generateContent(
      prompt,
      'You are a senior principal engineer and autonomous agent delivering production-ready code and comprehensive reports.',
    );
  }
}
