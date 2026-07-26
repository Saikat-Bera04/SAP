"use client";

import React, { useEffect, useState } from "react";
import { Agent } from "@/types/agent";
import { agentService } from "@/services/agent.service";
import { useAgentStore } from "@/store/agentStore";
import { AgentCard } from "./AgentCard";
import { EmptyState } from "@/components/common/EmptyState";
import { SkeletonCard } from "@/components/common/Loading";
import { Bot, RefreshCw } from "lucide-react";

export function AgentGrid() {
  const { selectedCategory, searchQuery, maxPrice, minRating } = useAgentStore();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    agentService.getAgents(selectedCategory, searchQuery).then((data) => {
      if (mounted) {
        // Apply price and rating filter
        const filtered = data.filter((a) => a.pricePerTask <= maxPrice && a.rating >= minRating);
        setAgents(filtered);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [selectedCategory, searchQuery, maxPrice, minRating]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (agents.length === 0) {
    return (
      <EmptyState
        icon={<Bot className="w-8 h-8 text-purple-400" />}
        title="No AI Agents Found"
        description={`No autonomous agents matched your criteria (${selectedCategory}, max ${maxPrice} XLM, ${minRating}+ stars). Try adjusting your search filters.`}
        actionLabel="Reset Filters"
        onAction={() => {
          useAgentStore.setState({ selectedCategory: "All Categories", searchQuery: "", maxPrice: 1000, minRating: 0 });
        }}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {agents.map((agent) => (
        <AgentCard key={agent.id} agent={agent} />
      ))}
    </div>
  );
}
