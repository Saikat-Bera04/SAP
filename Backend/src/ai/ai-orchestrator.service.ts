import { Injectable, Logger } from '@nestjs/common';
import { PlannerAgentService } from './planner-agent.service';
import { WorkerAgentService } from './worker-agent.service';
import { VerifierAgentService } from './verifier-agent.service';

@Injectable()
export class AiOrchestratorService {
  private readonly logger = new Logger(AiOrchestratorService.name);

  constructor(
    private readonly plannerAgent: PlannerAgentService,
    private readonly workerAgent: WorkerAgentService,
    private readonly verifierAgent: VerifierAgentService,
  ) {}

  /**
   * Orchestrate full autonomous AI task lifecycle:
   * Plan -> Execute -> Verify
   */
  async runFullPipeline(title: string, description: string, category: string) {
    this.logger.log(`Starting AI Orchestrator pipeline for "${title}"`);

    // 1. Plan
    const plan = await this.plannerAgent.createPlan(title, description, category);
    this.logger.log(`Plan generated: ${plan.subtasks?.length || 0} subtasks`);

    // 2. Execute
    const workerOutput = await this.workerAgent.executeTask(title, description, plan.subtasks);
    this.logger.log('Worker deliverable generated');

    // 3. Verify
    const verification = await this.verifierAgent.verifyDeliverable(title, description, workerOutput);
    this.logger.log(`Verification completed: Score ${verification.score}, Passed: ${verification.passed}`);

    return {
      plan,
      workerOutput,
      verification,
    };
  }
}
