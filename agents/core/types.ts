/**
 * Core Type Definitions for Project-cli Orchestrator
 * Conforms to AGENTS.md & ARCHITECTURE.md specifications
 */

export type AgentRole =
  | "pm"
  | "architect"
  | "tech_lead"
  | "developer"
  | "qa"
  | "devops"
  | "reviewer";

export type TaskStatus =
  | "pending"
  | "in_progress"
  | "blocked"
  | "completed"
  | "failed";

export type TaskComplexity = "low" | "medium" | "high";

export interface TaskSpec {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dependencies: string[];
  affected_files: string[];
  acceptance_criteria: string[];
  estimated_complexity?: TaskComplexity;
  assigned_agent?: AgentRole;
  retry_count?: number;
  error_log?: string;
}

export type ArtifactType =
  | "prd"
  | "architecture"
  | "tasks"
  | "code"
  | "test"
  | "audit_report";

export interface ArtifactRecord {
  id: string;
  type: ArtifactType;
  path: string;
  version: number;
  created_at: string;
  updated_at: string;
  author: AgentRole;
  checksum?: string;
  metadata?: Record<string, unknown>;
}

export interface SecurityCheckItem {
  id: number;
  rule: string;
  passed: boolean;
  notes?: string;
}

export interface SecurityAuditResult {
  passed: boolean;
  items: SecurityCheckItem[];
  timestamp: string;
  auditor: AgentRole;
}

export type ExecutionPhase =
  | "init"
  | "requirements"
  | "architecture"
  | "task_decomposition"
  | "orchestration"
  | "verification"
  | "release"
  | "completed"
  | "paused";

export interface OrchestratorState {
  phase: ExecutionPhase;
  active_task_id: string | null;
  tasks: Record<string, TaskSpec>;
  artifacts: Record<string, ArtifactRecord>;
  execution_logs: string[];
  hitl_checkpoint: {
    required: boolean;
    reason?: string;
    approved: boolean;
  };
}

export interface TaskExecutionResult {
  taskId: string;
  success: boolean;
  output?: string;
  error?: string;
  securityAudit?: SecurityAuditResult;
}

