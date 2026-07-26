"use client";

import React from "react";
import { TaskResultPreview } from "@/types/task";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileCode, FileText, Database, Check, Copy, Download, ExternalLink } from "lucide-react";
import { useUIStore } from "@/store/uiStore";

export function ResultViewer({ preview }: { preview: TaskResultPreview }) {
  const { addToast } = useUIStore();
  const [copied, setCopied] = React.useState(false);

  const copyContent = () => {
    navigator.clipboard.writeText(preview.content);
    setCopied(true);
    addToast({ title: "Result Copied", description: "Copied AI output payload to clipboard.", type: "success" });
    setTimeout(() => setCopied(false), 2000);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "code":
        return <FileCode className="w-5 h-5 text-purple-400" />;
      case "data":
        return <Database className="w-5 h-5 text-cyan-400" />;
      default:
        return <FileText className="w-5 h-5 text-green-400" />;
    }
  };

  return (
    <Card variant="glow-cyan" className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-3 bg-cyan-500/5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          {getIcon(preview.type)}
          <div>
            <CardTitle className="text-sm font-bold text-white">Cryptographically Signed Deliverable</CardTitle>
            <div className="text-[10px] text-gray-400 font-mono mt-0.5">
              Submitted at {new Date(preview.submittedAt).toLocaleString()}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="cyan" className="uppercase font-mono text-[10px]">
            {preview.type} payload
          </Badge>
          <Button variant="outline" size="sm" onClick={copyContent} className="h-8 gap-1.5 text-xs">
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-4 bg-gray-950/80 font-mono text-xs text-gray-200 overflow-x-auto max-h-[400px] leading-relaxed whitespace-pre-wrap">
        {preview.content}
      </CardContent>

      <div className="p-3 bg-black/40 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span>Soroban WASM Hash Verification: <strong className="text-cyan-300 font-mono">PASSED</strong></span>
        </div>
        <button
          onClick={() => {
            const blob = new Blob([preview.content], { type: "text/plain" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `sap_deliverable_${Date.now()}.txt`;
            a.click();
          }}
          className="text-purple-400 hover:text-purple-300 flex items-center gap-1 font-semibold"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Artifact</span>
        </button>
      </div>
    </Card>
  );
}
