/**
 * State Manager for Project-cli Orchestrator
 * Implements deterministic, immutable state management as specified in ARCHITECTURE.md
 */

import type {
  ArtifactRecord,
  ExecutionPhase,
  OrchestratorState,
  TaskSpec,
  TaskStatus,
} from "./types.ts";

export class StateManager {
  private state: OrchestratorState;

  constructor(initialTasks: TaskSpec[] = []) {
    const taskMap: Record<string, TaskSpec> = {};
    for (const t of initialTasks) {
      taskMap[t.id] = { ...t };
    }

    this.state = {
      phase: "init",
      active_task_id: null,
      tasks: taskMap,
      artifacts: {},
      execution_logs: [],
      hitl_checkpoint: {
        required: false,
        approved: false,
      },
    };
  }

  public getState(): Readonly<OrchestratorState> {
    return JSON.parse(JSON.stringify(this.state));
  }

  public setPhase(phase: ExecutionPhase): void {
    this.log(`Phase transition: ${this.state.phase} -> ${phase}`);
    this.state.phase = phase;
  }

  public getPhase(): ExecutionPhase {
    return this.state.phase;
  }

  public setTasks(tasks: TaskSpec[]): void {
    this.state.tasks = {};
    for (const t of tasks) {
      this.state.tasks[t.id] = { ...t };
    }
    this.log(`Loaded ${tasks.length} tasks into state`);
  }

  public getTask(taskId: string): TaskSpec | undefined {
    const task = this.state.tasks[taskId];
    return task ? { ...task } : undefined;
  }

  public getAllTasks(): TaskSpec[] {
    return Object.values(this.state.tasks).map((t) => ({ ...t }));
  }

  public updateTaskStatus(
    taskId: string,
    status: TaskStatus,
    errorLog?: string
  ): void {
    const task = this.state.tasks[taskId];
    if (!task) {
      throw new Error(`Task with id ${taskId} not found`);
    }

    task.status = status;
    if (errorLog) {
      task.error_log = errorLog;
      task.retry_count = (task.retry_count || 0) + 1;
    }

    this.log(
      `Task [${taskId}] status updated to '${status}'${
        errorLog ? ` (Retry #${task.retry_count})` : ""
      }`
    );
  }

  public setActiveTask(taskId: string | null): void {
    this.state.active_task_id = taskId;
  }

  public registerArtifact(artifact: ArtifactRecord): void {
    this.state.artifacts[artifact.id] = { ...artifact };
    this.log(`Artifact registered: ${artifact.id} (${artifact.type}) at ${artifact.path}`);
  }

  public getArtifact(artifactId: string): ArtifactRecord | undefined {
    return this.state.artifacts[artifactId];
  }

  public triggerHitlCheckpoint(reason: string): void {
    this.state.hitl_checkpoint = {
      required: true,
      reason,
      approved: false,
    };
    this.state.phase = "paused";
    this.log(`HITL Checkpoint Triggered: ${reason}. Execution paused awaiting approval.`);
  }

  public approveHitlCheckpoint(): void {
    if (!this.state.hitl_checkpoint.required) {
      return;
    }
    this.state.hitl_checkpoint.approved = true;
    this.state.hitl_checkpoint.required = false;
    this.state.phase = "orchestration";
    this.log(`HITL Checkpoint Approved. Execution resumed.`);
  }

  public log(message: string): void {
    const timestamp = new Date().toISOString();
    this.state.execution_logs.push(`[${timestamp}] ${message}`);
  }

  public getLogs(): string[] {
    return [...this.state.execution_logs];
  }
}
