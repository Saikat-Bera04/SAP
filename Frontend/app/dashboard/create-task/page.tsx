"use client";

import React, { Suspense } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { CreateTaskForm } from "@/components/tasks/CreateTaskForm";
import { LoadingSpinner } from "@/components/common/Loading";

export default function CreateTaskPage() {
  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Fund AI Task & Lock Soroban Escrow"
        description="Create an immutable task contract on the Stellar network. Your XLM deposit will be held trustlessly until cryptographic proof of completion is submitted and verified."
        badge="Soroban Smart Contract"
      />

      <Suspense fallback={<LoadingSpinner text="Initializing Soroban Escrow Parameters..." />}>
        <CreateTaskForm />
      </Suspense>
    </div>
  );
}
