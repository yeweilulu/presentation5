/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface EnterpriseInfo {
  name: string;
  type: string;
  scale: string;
  region: string;
  status: string;
  goal: string;
}

export interface Task {
  id: string;
  name: string;
  description: string;
  result: string;
}

export interface Stage {
  id: string;
  number: string;
  name: string;
  description: string;
  tasks: Task[];
  status: 'pending' | 'running' | 'completed';
  resultSummary: string;
  confidenceIncrement: number;
  tokensUsed: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string; // Dynamic icon reference
  skills: string[];
  status: 'idle' | 'analyzing' | 'collaborating';
  currentAction: string;
  coordinates: { x: number; y: number }; // For canvas mapping
}

export interface KnowledgeItem {
  id: string;
  category: string;
  title: string;
  snippet: string;
  relevance: number;
}

export interface SimulationPlan {
  id: string;
  title: string;
  insight: string;
  cost: string;
  revenue: string;
  risk: string; // percentage/level
  riskFactor: number; // 0-100
  yieldFactor: number; // 0-100
  details: string;
}

export interface SystemMetrics {
  timecode: string;
  tokens: number;
  activeAgents: number;
  confidence: number;
  knowledgeFragments: number;
  workflowStage: number;
}
