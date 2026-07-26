"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { MOCK_MONTHLY_REVENUE } from "@/services/analytics.service";
import { formatXLM } from "@/lib/utils";

export function SettlementChart() {
  return (
    <Card variant="default" className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-bold">Stellar Settlement Volume (XLM)</CardTitle>
            <CardDescription>Trustless escrow disbursements over the last 6 months</CardDescription>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-white bg-white/10 border border-white/20 px-2.5 py-1 rounded-full">
              +38.5% MoM
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pt-4 min-h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MOCK_MONTHLY_REVENUE} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorSettlement" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffffff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#71717a" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="month" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#71717a"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `${val / 1000}k`}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-gray-900/95 border border-white/10 p-3 rounded-xl shadow-2xl backdrop-blur-md">
                      <p className="text-xs text-gray-400 font-semibold mb-1">{label} Settlement</p>
                      <p className="text-sm font-black text-white">
                        {formatXLM(payload[0].value as number)}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="revenueXLM"
              stroke="#ffffff"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorSettlement)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
