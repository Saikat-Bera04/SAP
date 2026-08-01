import { Injectable, Logger } from '@nestjs/common';
import { TaskAnalyzerService } from './task-analyzer.service';

@Injectable()
export class PlannerAgentService {
  private readonly logger = new Logger(PlannerAgentService.name);

  constructor(private readonly taskAnalyzer: TaskAnalyzerService) {}

  async createPlan(title: string, description: string, category: string) {
    this.logger.log(`PlannerAgent creating plan for "${title}"`);
    return this.taskAnalyzer.analyzeTask(title, description, category);
  }
}
