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

  return (
    <div className="bg-white/95 border-2 border-[#c68a18]/40 rounded-2xl p-4 shadow-md text-stone-900">
      <div className="flex items-center justify-between pb-3 border-b border-amber-900/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          <h3 className="text-sm font-bold text-[#80182a] font-serif-ethiopic">
            የሊቃውንት ወኪሎች የሥራ ሂደት (Multi-Agent Supervisor Graph)
          </h3>
        </div>
        <span className="text-[11px] px-2 py-0.5 rounded bg-amber-50 border border-[#c68a18]/40 text-stone-700 font-semibold">
          ፈጣን ፍሰት (Fast Workflow)
        </span>
      </div>

      {plan?.routingReason && (
        <div className="mt-2.5 p-2 rounded-lg bg-amber-50/80 border border-amber-200 text-[11px] text-stone-700">
          <span className="font-bold text-[#80182a]">የሱፐርቫይዘር ውሳኔ፡ </span>
          {plan.routingReason}
        </div>
      )}

      {/* Visual Workflow Steps */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {steps.map((step) => {
          const Icon = getAgentIcon(step.agent);
          const isActive = activeAgent === step.agent || step.status === "running";
          const isCompleted = step.status === "completed";

          return (
            <div
              key={step.agent}
              className={`relative p-3 rounded-xl border transition-all duration-300 flex flex-col justify-between shadow-sm ${
                isActive
                  ? "bg-amber-100/90 border-[#c68a18] ring-2 ring-[#c68a18]/30"
                  : isCompleted
                  ? "bg-emerald-50/80 border-emerald-200"
                  : "bg-stone-50 border-stone-200 opacity-80"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shadow-sm ${
                      isActive
                        ? "bg-[#80182a] text-white"
                        : isCompleted
                        ? "bg-emerald-600 text-white"
                        : "bg-stone-200 text-stone-600"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-800">
                      {step.agentNameAmharic}
                    </h4>
                    <span className="text-[10px] text-stone-500 block">
                      {step.agentNameEnglish}
                    </span>
                  </div>
                </div>

                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : isActive ? (
                  <Clock className="w-4 h-4 text-[#80182a] animate-spin" />
                ) : null}
              </div>

              <p className="mt-2 text-[10px] text-stone-600 line-clamp-2 leading-relaxed">
                {step.taskDescription}
              </p>

              {step.durationMs && (
                <span className="mt-1 text-[9px] text-stone-400 self-end">
                  {step.durationMs}ms
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
