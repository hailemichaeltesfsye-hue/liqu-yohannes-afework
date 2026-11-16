import React from "react";
import {
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import { SupervisorPlan } from "../types";

interface AgentGraphVisualizerProps {
  plan?: SupervisorPlan;
  activeAgent?: string;
}

export const AgentGraphVisualizer: React.FC<AgentGraphVisualizerProps> = ({
  plan,
  activeAgent,
}) => {
  const steps = plan?.steps || [];

  const getAgentIcon = (agent: string) => {
    switch (agent) {
      case "master_supervisor":
        return Cpu;
      case "old_testament_scholar":
      case "new_testament_scholar":
        return Layers;
      case "monastic_scholar":
      case "patristic_scholar":
        return Sparkles;
      case "orthodox_rag":
        return Search;
      case "critic_judge":
        return ShieldCheck;
      case "liqu_yohannes_voice":
        return Volume2;
      default:
        return Cpu;
    }
  };

  if (steps.length === 0) {
    return (
      <div className="sanctuary-card rounded-2xl p-5 text-stone-700">
        <div className="flex items-center justify-between pb-3 border-b border-[#b47614]/15">
          <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
            የሊቃውንት ወኪሎች የሥራ ፍሰት (Multi-Agent Orchestration)
          </h3>
          <span className="text-xs text-stone-500">Ready</span>
        </div>
        <p className="mt-3 text-xs text-stone-600 font-serif-ethiopic leading-relaxed">
          ጥያቄ ሲጠይቁ ዋናው ሱፐርቫይዘር ተገቢውን የብሉይ፣ የሐዲስ፣ የገዳማዊና የሊቃውንት ወኪል መርጦ ከተረጋገጡ ምንጮችና ከCritic Judge ጋር በቀጥታ ያቀናጃል።
        </p>
      </div>
    );
  }

  return (
    <div className="sanctuary-card rounded-2xl p-5 text-stone-900">
      <div className="flex items-center justify-between pb-3 border-b border-[#b47614]/15">
        <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
          የሊቃውንት ወኪሎች የሥራ ፍሰት (Multi-Agent Orchestration)
        </h3>
        <span className="text-xs text-stone-500 tabular-nums">
          {steps.filter((s) => s.status === "completed").length} / {steps.length} completed
        </span>
      </div>

      {plan?.routingReason && (
        <p className="mt-3 text-xs text-stone-700 font-serif-ethiopic leading-relaxed">
          <span className="font-bold text-[#80182a]">የሱፐርቫይዘር ውሳኔ፡ </span>
          {plan.routingReason}
        </p>
      )}

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {steps.map((step) => {
          const Icon = getAgentIcon(step.agent);
          const isActive = step.status === "running" || (activeAgent === step.agent && step.status !== "completed");
          const isCompleted = step.status === "completed";

          return (
            <div
              key={step.agent}
              className={`p-3 rounded-xl border transition-colors flex flex-col justify-between ${
                isActive
                  ? "bg-amber-50 border-[#b47614]"
                  : isCompleted
                  ? "bg-[#f4faf6] border-emerald-200"
                  : "bg-[#faf7f0] border-stone-200"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isActive
                        ? "bg-[#80182a] text-white"
                        : isCompleted
                        ? "bg-emerald-700 text-white"
                        : "bg-stone-200 text-stone-600"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-stone-900 font-serif-ethiopic truncate">
                      {step.agentNameAmharic}
                    </h4>
                    <span className="text-[11px] text-stone-500 block truncate">
                      {step.agentNameEnglish}
                    </span>
                  </div>
                </div>

                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                ) : isActive ? (
                  <Clock className="w-4 h-4 text-[#80182a] animate-spin shrink-0" />
                ) : null}
              </div>

              <p className="mt-2 text-[11px] text-stone-600 line-clamp-2 leading-relaxed">
                {step.taskDescription}
              </p>

              <div className="mt-1.5 flex items-center justify-between text-[10px] text-stone-500 tabular-nums">
                <span>
                  {isActive ? "Running..." : isCompleted ? "Verified" : "Queued"}
                </span>
                {step.durationMs !== undefined && <span>{step.durationMs}ms</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
