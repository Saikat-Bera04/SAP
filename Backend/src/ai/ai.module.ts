import { Global, Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { GeminiClientService } from './gemini-client.service';
import { PromptManagerService } from './prompt-manager.service';
import { TaskAnalyzerService } from './task-analyzer.service';
import { ResponseValidatorService } from './response-validator.service';
import { ResultEvaluatorService } from './result-evaluator.service';
import { PlannerAgentService } from './planner-agent.service';
import { WorkerAgentService } from './worker-agent.service';
import { VerifierAgentService } from './verifier-agent.service';
import { AiOrchestratorService } from './ai-orchestrator.service';

@Global()
@Module({
  controllers: [AiController],
  providers: [
    GeminiClientService,
    PromptManagerService,
    TaskAnalyzerService,
    ResponseValidatorService,
    ResultEvaluatorService,
    PlannerAgentService,
    WorkerAgentService,
    VerifierAgentService,
    AiOrchestratorService,
  ],
  exports: [
    GeminiClientService,
    PlannerAgentService,
    WorkerAgentService,
    VerifierAgentService,
    AiOrchestratorService,
  ],
})
export class AiModule {}
