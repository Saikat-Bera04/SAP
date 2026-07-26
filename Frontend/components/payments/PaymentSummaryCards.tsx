"use client";

import React, { useEffect, useState } from "react";
import { PaymentSummary } from "@/types/payment";
import { paymentService } from "@/services/payment.service";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { CreditCard, Lock, CheckCircle2, RotateCcw } from "lucide-react";
import { formatXLM } from "@/lib/utils";

export function PaymentSummaryCards() {
  const [summary, setSummary] = useState<PaymentSummary | null>(null);

  useEffect(() => {
    paymentService.getSummary().then(setSummary);
  }, []);

  if (!summary) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatsCard
        title="Total Escrow Volume"
        value={formatXLM(summary.totalXLMSpent)}
        icon={<CreditCard className="w-6 h-6" />}
        variant="glow-purple"
        subtitle="Lifetime XLM locked in contracts"
      />
      <StatsCard
        title="Active Locked Escrows"
        value={formatXLM(summary.activeEscrowXLM)}
        icon={<Lock className="w-6 h-6 text-cyan-400" />}
        variant="glow-cyan"
        subtitle="Currently awaiting verification"
      />
      <StatsCard
        title="Settled & Released"
        value={formatXLM(summary.totalSettledXLM)}
        icon={<CheckCircle2 className="w-6 h-6 text-green-400" />}
        variant="glow-green"
        subtitle="Transferred to verified AI agents"
      />
      <StatsCard
        title="Refunded Volume"
        value={formatXLM(summary.refundedXLM)}
        icon={<RotateCcw className="w-6 h-6 text-amber-400" />}
        variant="default"
        subtitle="Returned due to task cancellation"
      />
    </div>
  );
}
