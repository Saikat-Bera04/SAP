"use client";

import React, { useEffect, useState } from "react";
import { Task } from "@/types/task";
import { taskService } from "@/services/task.service";
import { useTaskStore } from "@/store/taskStore";
import { TaskCard } from "./TaskCard";
import { EmptyState } from "@/components/common/EmptyState";
import { SkeletonCard } from "@/components/common/Loading";
import { CheckSquare, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export function TaskList() {
  const { statusFilter, categoryFilter, searchQuery, tasks: storeTasks } = useTaskStore();
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [statusFilter]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  const filteredTasks = storeTasks.filter((t) => {
    if (statusFilter !== "ALL" && t.escrowStatus !== statusFilter) return false;
    if (categoryFilter !== "All Categories" && t.category !== categoryFilter) return false;
    if (searchQuery && !t.title.toLowerCase().includes(searchQuery.toLowerCase()) && !t.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  if (filteredTasks.length === 0) {
    return (
      <EmptyState
        icon={<CheckSquare className="w-8 h-8 text-cyan-400" />}
        title="No Escrow Tasks Found"
        description="No settlement tasks match your active status or search filters. Ready to fund an AI task with trustless Soroban escrow?"
        actionLabel="Create New Task"
        onAction={() => router.push("/dashboard/create-task")}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {filteredTasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
