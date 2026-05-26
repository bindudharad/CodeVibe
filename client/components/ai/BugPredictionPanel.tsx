"use client";

import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, ShieldCheck, Zap } from "lucide-react";
import { predictBugs } from "@/services/ecosystem";

export function BugPredictionPanel({ code }: { code: string }) {
  const predictions = useQuery({
    queryKey: ["bug-predictions", code],
    queryFn: () => predictBugs(code),
    enabled: code.length > 10,
    staleTime: 20_000
  });

  return (
    <div className="rounded-lg border border-white/10 bg-black/20 p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-cyanPulse">
        <Zap size={17} />
        AI Bug Prediction
      </div>
      <div className="space-y-2">
        {(predictions.data || []).map((item) => (
          <div key={item.title} className="flex gap-3 rounded-md border border-white/10 bg-black/25 p-3 text-sm text-ink/75">
            {item.severity === "low" ? <ShieldCheck className="mt-1 shrink-0 text-cyanPulse" size={16} /> : <AlertTriangle className="mt-1 shrink-0 text-solar" size={16} />}
            <span>
              <strong className="block text-white">{item.title}</strong>
              {item.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
