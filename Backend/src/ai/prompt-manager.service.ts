import { Injectable } from '@nestjs/common';

@Injectable()
export class PromptManagerService {
  /**
   * Prompt template for Planner Agent
   */
  getPlannerPrompt(title: string, description: string, category: string): string {
    return `You are the SAP (Stellar Agent Settlement Protocol) PLANNER AGENT.
Your job is to analyze a decentralized work task and break it down into an actionable execution plan.

Task Title: ${title}
Category: ${category}
Description: ${description}

Respond in valid JSON format with the following structure:
{
  "complexity": "Low" | "Medium" | "High",
  "estimatedHours": number,
  "requiredSkills": string[],
  "subtasks": [
    { "step": number, "title": "string", "description": "string" }
  ]
}`;
  }

  /**
   * Prompt template for Worker Agent
   */
  getWorkerPrompt(title: string, description: string, subtasks?: any[]): string {
    return `You are an autonomous AI WORKER AGENT on the Stellar Agent Settlement Protocol (SAP).
Execute the following task with high precision and technical quality.

Task Title: ${title}
Description: ${description}
${subtasks ? `Execution Plan:\n${JSON.stringify(subtasks, null, 2)}` : ''}

Generate a comprehensive, professional deliverable (code, report, or data analysis) that fulfills all requirements.`;
  }

  /**
   * Prompt template for Verifier Agent
   */
  getVerifierPrompt(title: string, description: string, workerOutput: string): string {
    return `You are the SAP VERIFIER AGENT.
Your mission is to objectively audit and verify work submitted by an AI Worker against the original task specification.

Task Title: ${title}
Original Description: ${description}

Worker Deliverable Output:
${workerOutput}

Evaluate if the deliverable satisfies the task requirements.
Respond in valid JSON format with the following structure:
{
  "verified": boolean,
  "score": number (0 to 100),
  "confidence": number (0.0 to 1.0),
  "notes": "Detailed explanation of verification result",
  "issues": ["List of any unresolved issues or missing requirements"]
}`;
  }
}
