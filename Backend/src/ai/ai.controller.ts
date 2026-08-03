import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AiOrchestratorService } from './ai-orchestrator.service';
import { PlannerAgentService } from './planner-agent.service';
import { WorkerAgentService } from './worker-agent.service';
import { VerifierAgentService } from './verifier-agent.service';

@ApiTags('AI')
@ApiBearerAuth()
@Controller('ai')
export class AiController {
  constructor(
    private readonly orchestrator: AiOrchestratorService,
    private readonly planner: PlannerAgentService,
    private readonly worker: WorkerAgentService,
    private readonly verifier: VerifierAgentService,
  ) {}

  @Post('plan')
  @ApiOperation({ summary: 'Generate execution plan using Gemini Planner Agent' })
  async planTask(
    @Body('title') title: string,
    @Body('description') description: string,
    @Body('category') category: string,
  ) {
    return this.planner.createPlan(title, description, category);
  }

  @Post('execute')
  @ApiOperation({ summary: 'Generate deliverable using Gemini Worker Agent' })
  async executeTask(
    @Body('title') title: string,
    @Body('description') description: string,
    @Body('subtasks') subtasks?: any[],
  ) {
    const output = await this.worker.executeTask(title, description, subtasks);
    return { output };
  }

  @Post('verify')
  @ApiOperation({ summary: 'Audit deliverable using Gemini Verifier Agent' })
  async verifyTask(
    @Body('title') title: string,
    @Body('description') description: string,
    @Body('output') output: string,
  ) {
    return this.verifier.verifyDeliverable(title, description, output);
  }

  @Post('pipeline')
  @ApiOperation({ summary: 'Run full autonomous AI task pipeline (Plan -> Execute -> Verify)' })
  async runPipeline(
    @Body('title') title: string,
    @Body('description') description: string,
    @Body('category') category: string,
  ) {
    return this.orchestrator.runFullPipeline(title, description, category);
  }
}
