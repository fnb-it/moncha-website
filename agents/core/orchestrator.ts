/**
 * Graph Orchestrator for Project-cli
 * Coordinates Task DAG execution, HITL interceptors, Self-Healing feedback loops,
 * and Security Verification Gates in strict accordance with AGENTS.md and ARCHITECTURE.md.
 */

import { StateManager } from "./state.ts";
import type {
  SecurityAuditResult,
  TaskExecutionResult,
  TaskSpec,
} from "./types.ts";

export type TaskRunnerFn = (task: TaskSpec) => Promise<TaskExecutionResult>;
export type SecurityGateFn = (task: TaskSpec) => Promise<SecurityAuditResult>;

export interface OrchestratorOptions {
  maxRetries?: number;
  autoApproveHitl?: boolean;
}

export class GraphOrchestrator {
  private stateManager: StateManager;
  private maxRetries: number;
  private taskRunner?: TaskRunnerFn;
  private securityGate?: SecurityGateFn;

  constructor(
    stateManager: StateManager,
    options: OrchestratorOptions = {}
  ) {
    this.stateManager = stateManager;
    this.maxRetries = options.maxRetries ?? 3;
  }

  public registerTaskRunner(runner: TaskRunnerFn): void {
    this.taskRunner = runner;
  }

  public registerSecurityGate(gate: SecurityGateFn): void {
    this.securityGate = gate;
  }

  /**
   * Identifies unblocked tasks whose dependencies have all completed successfully.
   */
  public getReadyTasks(): TaskSpec[] {
    const allTasks = this.stateManager.getAllTasks();
    const completedTaskIds = new Set(
      allTasks.filter((t) => t.status === "completed").map((t) => t.id)
    );

    return allTasks.filter((task) => {
      if (task.status !== "pending") {
        return false;
      }
      return task.dependencies.every((depId) => completedTaskIds.has(depId));
    });
  }

  /**
   * Checks if all tasks are completed.
   */
  public isExecutionComplete(): boolean {
    const allTasks = this.stateManager.getAllTasks();
    return allTasks.length > 0 && allTasks.every((t) => t.status === "completed");
  }

  /**
   * Executes a single task, handling the self-healing retry loop and security verification gate.
   */
  public async executeTask(taskId: string): Promise<boolean> {
    const task = this.stateManager.getTask(taskId);
    if (!task) {
      throw new Error(`Task ${taskId} not found`);
    }

    if (!this.taskRunner) {
      throw new Error("No task runner registered on orchestrator");
    }

    this.stateManager.setActiveTask(taskId);
    this.stateManager.updateTaskStatus(taskId, "in_progress");

    let attempts = 0;
    while (attempts <= this.maxRetries) {
      attempts++;
      this.stateManager.log(
        `Dispatching Task [${taskId}] to agent '${task.assigned_agent || "developer"}' (Attempt ${attempts}/${this.maxRetries + 1})`
      );

      try {
        // Step 1: Execute code generation / tests in sandbox
        const result = await this.taskRunner(task);

        if (!result.success) {
          this.stateManager.log(
            `Execution failed for Task [${taskId}]: ${result.error || "Unknown error"}. Triggering self-healing feedback loop.`
          );
          if (attempts > this.maxRetries) {
            this.stateManager.updateTaskStatus(taskId, "failed", result.error);
            this.stateManager.setActiveTask(null);
            return false;
          }
          this.stateManager.updateTaskStatus(taskId, "in_progress", result.error);
          continue; // Self-heal: retry execution
        }

        // Step 2: Pass through the Mandatory Security Verification Gate
        if (this.securityGate) {
          this.stateManager.log(
            `Task [${taskId}] passed tests. Submitting to Security Verification Gate (20-Point Checklist)...`
          );
          const audit = await this.securityGate(task);
          if (!audit.passed) {
            const failedItems = audit.items
              .filter((i) => !i.passed)
              .map((i) => `#${i.id}: ${i.rule}`)
              .join(", ");
            const secError = `Security audit failed: [${failedItems}]`;
            this.stateManager.log(
              `Task [${taskId}] rejected by Security Verification Gate. Error: ${secError}`
            );

            if (attempts > this.maxRetries) {
              this.stateManager.updateTaskStatus(taskId, "failed", secError);
              this.stateManager.setActiveTask(null);
              return false;
            }
            continue; // Self-heal: loop back to fix security defects
          }
        }

        // Passed both execution and security gate
        this.stateManager.updateTaskStatus(taskId, "completed");
        this.stateManager.setActiveTask(null);
        return true;
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        this.stateManager.log(`Unexpected runtime error on task [${taskId}]: ${errorMsg}`);
        if (attempts > this.maxRetries) {
          this.stateManager.updateTaskStatus(taskId, "failed", errorMsg);
          this.stateManager.setActiveTask(null);
          return false;
        }
      }
    }

    this.stateManager.updateTaskStatus(taskId, "failed", "Exceeded max retries");
    this.stateManager.setActiveTask(null);
    return false;
  }

  /**
   * Run all ready tasks sequentially through the DAG until all completed or blocked/paused.
   */
  public async runUntilComplete(): Promise<boolean> {
    this.stateManager.setPhase("orchestration");

    while (!this.isExecutionComplete()) {
      if (this.stateManager.getState().hitl_checkpoint.required) {
        this.stateManager.log("Execution halted at HITL Checkpoint. Awaiting human input.");
        return false;
      }

      const readyTasks = this.getReadyTasks();
      if (readyTasks.length === 0) {
        const remainingTasks = this.stateManager
          .getAllTasks()
          .filter((t) => t.status !== "completed");
        if (remainingTasks.length > 0) {
          this.stateManager.log(
            `Deadlock detected or unresolved dependencies. Remaining tasks: ${remainingTasks
              .map((t) => `${t.id}(${t.status})`)
              .join(", ")}`
          );
          return false;
        }
        break;
      }

      // Execute next ready task
      const nextTask = readyTasks[0];
      const success = await this.executeTask(nextTask.id);
      if (!success) {
        this.stateManager.log(`Execution aborted due to failure in Task [${nextTask.id}]`);
        return false;
      }
    }

    this.stateManager.setPhase("completed");
    this.stateManager.log("All tasks in the DAG have successfully completed.");
    return true;
  }
}
