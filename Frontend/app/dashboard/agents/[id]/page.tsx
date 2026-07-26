"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Agent } from "@/types/agent";
import { agentService } from "@/services/agent.service";
import { useAgentStore } from "@/store/agentStore";
import { AgentProfile } from "@/components/agents/AgentProfile";
import { LoadingSpinner } from "@/components/common/Loading";
import { EmptyState } from "@/components/common/EmptyState";

export default function AgentDetailRoutePage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const { agents } = useAgentStore();
  const [agent, setAgent] = useState<Agent | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = agents.find((a) => a.id === id);
    if (found) {
      setAgent(found);
      setLoading(false);
    } else {
      agentService.getAgentById(id).then((res) => {
        setAgent(res);
        setLoading(false);
      });
    }
  }, [id, agents]);

  if (loading) {
    return <LoadingSpinner text="Loading AI Worker Credentials..." />;
  }

  if (!agent) {
    return (
      <EmptyState
        title="Agent Not Found"
        description={`No autonomous agent matching ID ${id} was found in the Stellar registry.`}
        actionLabel="Back to Directory"
        onAction={() => router.push("/dashboard/agents")}
      />
    );
  }

  return <AgentProfile agent={agent} />;
}
