/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Stage } from '../types';
import { 
  LogIn, 
  GitFork, 
  Network, 
  SearchCode, 
  TrendingUp, 
  Scale, 
  FileCheck2, 
  Activity, 
  CheckCircle2,
  Lock
} from 'lucide-react';

interface WorkflowTrackProps {
  stages: Stage[];
  currentStageIndex: number;
  hasContext: boolean;
}

// Icon mapper helper
const getStageIcon = (id: string, sizeClass = 'w-4 h-4') => {
  switch (id) {
    case 'stage-1': return <LogIn className={sizeClass} />;
    case 'stage-2': return <GitFork className={sizeClass} />;
    case 'stage-3': return <Network className={sizeClass} />;
    case 'stage-4': return <SearchCode className={sizeClass} />;
    case 'stage-5': return <TrendingUp className={sizeClass} />;
    case 'stage-6': return <Scale className={sizeClass} />;
    case 'stage-7': return <FileCheck2 className={sizeClass} />;
    case 'stage-8': return <Activity className={sizeClass} />;
    default: return <Activity className={sizeClass} />;
  }
};

export default function WorkflowTrack({ stages, currentStageIndex, hasContext }: WorkflowTrackProps) {
  return (
    <div className="w-full bg-[#0d0d14]/85 backdrop-blur-md border border-immersive-border rounded-xl p-3 shadow-2xl relative overflow-hidden" id="workflow-track-outer">
      {/* Visual cyber mesh lines inside the track */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-20" />

      {/* Decorative Label */}
      <div className="flex items-center justify-between mb-2 border-b border-immersive-border pb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-immersive-cyan animate-ping" />
          <h4 className="text-[10.5px] font-mono tracking-widest text-[#00f2ff]/80 uppercase">
            白盒子 Agentic 运作轨道 / WHITE-BOX AGENTIC PIPELINE
          </h4>
        </div>
        <div className="text-[9px] text-slate-500 font-mono">
          ORCHESTRATION PROTOCOL V1.2.9
        </div>
      </div>

      {/* Horizontal Rail Grid */}
      <div className="grid grid-cols-8 gap-2 relative">
        {stages.map((stage, idx) => {
          const isCurrent = currentStageIndex === idx && hasContext;
          const isCompleted = idx < currentStageIndex && hasContext;

          return (
            <div key={stage.id} className="relative flex flex-col justify-between group">
              
              {/* Connector line to the next node */}
              {idx < stages.length - 1 && (
                <div className="absolute top-8 left-[65%] right-[-35%] h-[2px] z-0 pointer-events-none">
                  {/* Background track line */}
                  <div className="absolute inset-0 bg-slate-900" />
                  
                  {/* Energy Flow Animation */}
                  {isCompleted && (
                    <div className="absolute inset-0 bg-emerald-500/60 shadow-[0_0_8px_#10b981]" />
                  )}
                  {isCurrent && (
                    <div className="absolute inset-0 bg-neutral-900">
                      <div className="absolute top-0 h-full w-[20px] bg-gradient-to-r from-transparent via-immersive-cyan/90 to-transparent animate-[flow_1.5s_infinite]" />
                    </div>
                  )}
                </div>
              )}

              {/* Node Card */}
              <div 
                className={`flex flex-col p-1.5 py-2 rounded-lg border z-10 transition-all duration-300 min-h-[75px] ${
                  isCurrent 
                    ? 'border-immersive-cyan bg-[#00f2ff]/5 shadow-cyan-glow' 
                    : isCompleted 
                    ? 'border-emerald-500/40 bg-emerald-950/10' 
                    : 'border-immersive-border bg-zinc-950/80 opacity-55'
                }`}
              >
                {/* Stage number and status */}
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[9px] font-mono font-bold leading-none ${
                    isCurrent ? 'text-immersive-cyan' : isCompleted ? 'text-emerald-400' : 'text-zinc-500'
                  }`}>
                    {stage.number}
                  </span>

                  {isCompleted ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  ) : isCurrent ? (
                    <span className="flex h-1.5 w-1.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-immersive-cyan opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-immersive-cyan"></span>
                    </span>
                  ) : (
                    <Lock className="w-2 h-2 text-zinc-700" />
                  )}
                </div>

                {/* Icon & Label */}
                <div className="flex items-center gap-1 mb-1 min-w-0">
                  <div className={`p-0.5 rounded shrink-0 ${
                    isCurrent 
                      ? 'bg-immersive-cyan/20 text-immersive-cyan' 
                      : isCompleted 
                      ? 'bg-emerald-950/50 text-emerald-400' 
                      : 'bg-[#1a1a24] text-zinc-500'
                  }`}>
                    {getStageIcon(stage.id, 'w-3 h-3')}
                  </div>
                  <h5 className={`text-[10px] font-semibold leading-none tracking-tight truncate ${
                    isCurrent ? 'text-zinc-100' : isCompleted ? 'text-zinc-300' : 'text-zinc-600'
                  }`}>
                    {stage.name}
                  </h5>
                </div>

                {/* Brief tagline info */}
                <p className="text-[8.5px] text-zinc-500 line-clamp-1 leading-none">
                  {stage.status === 'completed' || isCompleted ? '已就绪' : isCurrent ? '运行中' : '等待注入'}
                </p>
              </div>

              {/* Decorative step indicator below */}
              {isCurrent && (
                <div className="flex justify-center mt-1">
                  <div className="w-5 h-1 bg-immersive-cyan rounded shadow-cyan-glow animate-pulse" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Styled Flow Animation keyframe custom injection */}
      <style>{`
        @keyframes flow {
          0% { left: -100%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
}
