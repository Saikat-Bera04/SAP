"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { MOCK_CATEGORY_DISTRIBUTION } from "@/services/analytics.service";

export function TaskChart() {
  return (
    <Card variant="default" className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="text-base font-bold">Task Category Distribution</CardTitle>
        <CardDescription>Breakdown by AI model specialization</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 min-h-[280px]">
        <div className="w-full sm:w-1/2 h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={MOCK_CATEGORY_DISTRIBUTION}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {MOCK_CATEGORY_DISTRIBUTION.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-gray-900/95 border border-white/10 p-2.5 rounded-xl shadow-2xl backdrop-blur-md text-xs">
                        <span className="font-bold text-white">{payload[0].name}: </span>
                        <span className="text-gray-300 font-semibold">{payload[0].value}%</span>
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full sm:w-1/2 space-y-2 text-xs">
          {MOCK_CATEGORY_DISTRIBUTION.map((cat) => (
            <div key={cat.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                <span className="text-gray-300 truncate">{cat.name}</span>
              </div>
              <span className="font-mono font-bold text-white">{cat.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
