"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { MOCK_MONTHLY_REVENUE } from "@/services/analytics.service";
import { formatXLM } from "@/lib/utils";

export function RevenueChart() {
  return (
    <Card variant="default" className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="text-base font-bold">Protocol Fees Collected (XLM)</CardTitle>
        <CardDescription>1% automated settlement fee sent to Soroban treasury</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pt-4 min-h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={MOCK_MONTHLY_REVENUE} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="month" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `${val}`}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-gray-900/95 border border-white/10 p-3 rounded-xl shadow-2xl backdrop-blur-md">
                      <p className="text-xs text-gray-400 font-semibold mb-1">{label} Treasury Fees</p>
                      <p className="text-sm font-black text-white">
                        {formatXLM(payload[0].value as number)}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="protocolFees" fill="#e4e4e7" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
