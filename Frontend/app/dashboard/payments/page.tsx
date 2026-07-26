"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { PaymentSummaryCards } from "@/components/payments/PaymentSummaryCards";
import { PaymentFilters } from "@/components/payments/PaymentFilters";
import { PaymentTable } from "@/components/payments/PaymentTable";
import { DepositWithdrawModal } from "@/components/payments/DepositWithdrawModal";
import { Button } from "@/components/ui/button";
import { CreditCard, ArrowDownLeft, ArrowUpRight } from "lucide-react";

export default function PaymentsLedgerPage() {
  const [selectedType, setSelectedType] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"deposit" | "withdraw">("deposit");

  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Stellar Ledger Transaction Archive"
        description="Auditable on-chain history of trustless Soroban escrow deposits, consensus settlement releases, and automated bounty disbursements."
        badge="Soroban Consensus Ledger"
        action={
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setModalMode("withdraw");
                setModalOpen(true);
              }}
              className="gap-2 border-white/20"
            >
              <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              <span>Withdraw XLM</span>
            </Button>
            <Button
              variant="purple"
              onClick={() => {
                setModalMode("deposit");
                setModalOpen(true);
              }}
              className="gap-2 shadow-lg shadow-purple-500/25 font-bold"
            >
              <ArrowDownLeft className="w-4 h-4 text-white" />
              <span>Claim Testnet XLM</span>
            </Button>
          </div>
        }
      />

      <PaymentSummaryCards />

      <PaymentFilters selectedType={selectedType} onTypeChange={setSelectedType} />

      <PaymentTable typeFilter={selectedType} />

      <DepositWithdrawModal open={modalOpen} onOpenChange={setModalOpen} mode={modalMode} />
    </div>
  );
}
