"use client";

import React, { useEffect, useState } from "react";
import { PaymentTransaction } from "@/types/payment";
import { paymentService } from "@/services/payment.service";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { SkeletonCard } from "@/components/common/Loading";
import { ExternalLink, CreditCard, Lock, CheckCircle2, RotateCcw, ArrowRight } from "lucide-react";
import { formatXLM, truncateAddress, formatDate } from "@/lib/utils";

export function PaymentTable({ typeFilter }: { typeFilter: string }) {
  const [payments, setPayments] = useState<PaymentTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    paymentService.getTransactions(typeFilter).then((data) => {
      if (mounted) {
        setPayments(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [typeFilter]);

  if (loading) {
    return <div className="space-y-4"><SkeletonCard /><SkeletonCard /></div>;
  }

  if (payments.length === 0) {
    return (
      <EmptyState
        icon={<CreditCard className="w-8 h-8 text-purple-400" />}
        title="No Transactions Found"
        description="No Soroban ledger transactions matched the selected filter."
      />
    );
  }

  const getTypeBadge = (type: string, status: string) => {
    switch (type) {
      case "ESCROW_DEPOSIT":
        return <Badge variant="cyan" className="gap-1"><Lock className="w-3 h-3" /> Escrow Locked</Badge>;
      case "SETTLEMENT_RELEASE":
        return <Badge variant="green" className="gap-1"><CheckCircle2 className="w-3 h-3" /> Released</Badge>;
      case "REFUND":
        return <Badge variant="amber" className="gap-1"><RotateCcw className="w-3 h-3" /> Refunded</Badge>;
      default:
        return <Badge variant="purple">{type}</Badge>;
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Ledger Tx Hash</TableHead>
          <TableHead>Type & Status</TableHead>
          <TableHead>Associated Task</TableHead>
          <TableHead>Sender → Recipient</TableHead>
          <TableHead className="text-right">Settlement Amount</TableHead>
          <TableHead className="text-right">Timestamp</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {payments.map((p) => (
          <TableRow key={p.id}>
            <TableCell className="font-mono font-bold text-purple-400">
              <div className="flex items-center gap-1.5 hover:text-purple-300 cursor-pointer">
                <span>{p.txHash}</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </TableCell>
            <TableCell>{getTypeBadge(p.type, p.status)}</TableCell>
            <TableCell className="font-medium text-white max-w-[200px] truncate">
              {p.taskTitle || "N/A"}
            </TableCell>
            <TableCell className="font-mono text-xs text-gray-300">
              <div className="flex items-center gap-1.5">
                <span className="truncate max-w-[100px]">{p.sender}</span>
                <ArrowRight className="w-3 h-3 text-gray-500 shrink-0" />
                <span className="truncate max-w-[100px] text-cyan-300">{p.recipient}</span>
              </div>
            </TableCell>
            <TableCell className="text-right font-mono font-black text-white">
              {formatXLM(p.amountXLM)}
            </TableCell>
            <TableCell className="text-right font-mono text-xs text-gray-400">
              {formatDate(p.timestamp)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
