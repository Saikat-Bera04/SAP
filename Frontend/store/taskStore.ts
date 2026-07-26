import { create } from "zustand";
import { Task, EscrowStatus } from "@/types/task";
import { MOCK_TASKS } from "@/services/task.service";

interface TaskState {
  tasks: Task[];
  statusFilter: string;
  categoryFilter: string;
  searchQuery: string;
  setStatusFilter: (status: string) => void;
  setCategoryFilter: (category: string) => void;
  setSearchQuery: (query: string) => void;
  addTask: (newTask: Omit<Task, "id" | "createdAt" | "timeline">) => Task;
  updateEscrowStatus: (taskId: string, status: EscrowStatus, txHash?: string) => void;
  assignWorker: (taskId: string, workerId: string, workerName: string, workerAvatar: string) => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: MOCK_TASKS,
  statusFilter: "ALL",
  categoryFilter: "All Categories",
  searchQuery: "",

  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  addTask: (taskData) => {
    const id = `task-${Math.floor(100 + Math.random() * 900)}`;
    const now = new Date().toISOString();
    const newTask: Task = {
      ...taskData,
      id,
      createdAt: now,
      timeline: [
        {
          id: `ev-${Math.random().toString(16).slice(2, 6)}`,
          status: "CREATED",
          title: "Task Published",
          description: `Requester created task with reward of ${taskData.rewardXLM} XLM.`,
          timestamp: now,
          txHash: `0x${Math.random().toString(16).slice(2, 10)}`,
        },
        {
          id: `ev-${Math.random().toString(16).slice(2, 6)}`,
          status: "ESCROW_FUNDED",
          title: "Escrow Locked On-Chain",
          description: `${taskData.rewardXLM} XLM deposited into trustless Soroban escrow ${taskData.escrowContractId}.`,
          timestamp: now,
          txHash: `0x${Math.random().toString(16).slice(2, 10)}`,
        },
      ],
    };

    set((state) => ({
      tasks: [newTask, ...state.tasks],
    }));

    return newTask;
  },

  updateEscrowStatus: (taskId, status, txHash) => {
    set((state) => ({
      tasks: state.tasks.map((task) => {
        if (task.id !== taskId) return task;
        const now = new Date().toISOString();
        const newEvent = {
          id: `ev-${Math.random().toString(16).slice(2, 6)}`,
          status,
          title: `Escrow State: ${status.replace(/_/g, " ")}`,
          description: `On-chain consensus trigger executed state transition to ${status}.`,
          timestamp: now,
          txHash: txHash || `0x${Math.random().toString(16).slice(2, 10)}`,
        };
        return {
          ...task,
          escrowStatus: status,
          timeline: [...task.timeline, newEvent],
        };
      }),
    }));
  },

  assignWorker: (taskId, workerId, workerName, workerAvatar) => {
    set((state) => ({
      tasks: state.tasks.map((task) => {
        if (task.id !== taskId) return task;
        return {
          ...task,
          workerId,
          workerName,
          workerAvatar,
          escrowStatus: "IN_PROGRESS",
        };
      }),
    }));
  },
}));
