/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useEffect } from 'react';
import { Stage, Task } from '../types';
import { 
  CheckCircle2, 
  Play, 
  Cpu, 
  Hourglass,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Sparkle
} from 'lucide-react';
import { motion } from 'motion/react';

interface StageDetailsProps {
  currentStage: Stage | undefined;
  currentTaskIndex: number;
  isStageRunning: boolean;
  hasContext: boolean;
}

export default function StageDetails({ currentStage, currentTaskIndex, isStageRunning, hasContext }: StageDetailsProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [currentTaskIndex, currentStage]);

  if (!hasContext || !currentStage) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-0 py-8 border border-immersive-border bg-immersive-card/85 backdrop-blur-md rounded-xl p-8 text-center relative overflow-hidden" id="stage-details-empty">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.04] pointer-events-none" />
        <div className="w-12 h-12 rounded-full bg-slate-900 border border-immersive-border flex items-center justify-center mb-4 text-immersive-cyan animate-pulse">
          <Hourglass className="w-5 h-5" />
        </div>
        <h4 className="text-sm font-semibold text-zinc-300 font-sans tracking-wide">
          等待企业上下文注入
        </h4>
        <p className="text-xs text-zinc-500 max-w-xs mt-2 leading-relaxed">
          请点击左侧 “发送企业信息” 触发多维信息捕获，解锁白盒子工作协同引擎。
        </p>
      </div>
    );
  }

  // Calculate stage progress
  const completedCount = currentTaskIndex + 1;
  const isFinished = currentStage.status === 'completed';
  const progressPercent = isFinished 
    ? 100 
    : ((currentTaskIndex) / currentStage.tasks.length) * 100;

  return (
    <div className="border border-immersive-border bg-immersive-card/85 backdrop-blur-md rounded-xl p-4 shadow-inner relative flex flex-col justify-between h-full min-h-0" id="stage-details-container">
      {/* Absolute cyber accent corner */}
      <div className="absolute top-0 right-0 bg-immersive-cyan/10 text-immersive-cyan text-[8px] font-mono px-2 py-0.5 rounded-bl uppercase tracking-widest border-l border-b border-immersive-border">
        Trace Live
      </div>

      <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
        {/* Stage Header */}
        <div className="border-b border-immersive-border pb-2 mb-3 shrink-0">
          <div className="flex items-baseline gap-2">
            <span className="text-[10px] font-mono font-bold text-immersive-cyan px-1.5 py-0.5 rounded bg-cyan-950/70 border border-cyan-800/60 leading-none">
              STAGE {currentStage.number}
            </span>
            <h3 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">
              {currentStage.name}
            </h3>
          </div>
          <p className="text-[11.5px] text-zinc-400 font-mono mt-1 leading-normal">
            {currentStage.description}
          </p>
        </div>

        {/* Task list simulation */}
        <div 
          ref={scrollContainerRef}
          className="space-y-2 flex-1 min-h-0 overflow-y-auto pr-1"
        >
          {currentStage.tasks.map((task, idx) => {
            const isCompleted = idx < currentTaskIndex || isFinished;
            const isCurrent = idx === currentTaskIndex && !isFinished && isStageRunning;
            const isUpcoming = idx > currentTaskIndex && !isFinished;

            return (
              <div 
                key={task.id}
                className={`relative rounded-lg p-2.5 border transition-all duration-300 ${
                  isCurrent 
                    ? 'border-immersive-cyan bg-[#0d0d14]/90 shadow-cyan-glow' 
                    : isCompleted 
                    ? 'border-emerald-500/20 bg-emerald-950/5' 
                    : 'border-immersive-border bg-zinc-950/40 opacity-40'
                }`}
              >
                {/* Horizontal scanner bar for the active task */}
                {isCurrent && (
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-immersive-cyan rounded-l animate-pulse" />
                )}

                <div className="flex items-start justify-between gap-1.5">
                  <div className="flex items-start gap-2 max-w-[85%]">
                    {/* Bullet marker */}
                    <div className="mt-0.5">
                      {isCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      ) : isCurrent ? (
                        <Cpu className="w-3.5 h-3.5 text-immersive-cyan animate-spin flex-shrink-0" />
                      ) : (
                        <span className="w-3.5 h-3.5 inline-block rounded-full border border-[#2d2d3f] text-[8px] font-mono text-zinc-650 flex-shrink-0 text-center leading-3">
                          {idx + 1}
                        </span>
                      )}
                    </div>
                    <div>
                      <h4 className={`text-xs font-semibold ${
                        isCurrent ? 'text-immersive-cyan' : isCompleted ? 'text-zinc-300' : 'text-zinc-500'
                      }`}>
                        {task.name}
                      </h4>
                      <p className="text-[10px] text-zinc-405 mt-1 leading-normal">
                        {task.description}
                      </p>
                      
                      {/* Dynamic Outputs (Only show for completed / current) */}
                      {(isCompleted || isCurrent) && (
                        <div className="mt-1.5 pt-1.5 border-t border-immersive-border flex items-start gap-1">
                          <ChevronRight className="w-3 h-3 text-immersive-cyan mt-0.5" />
                          <p className="text-[10px] text-slate-300 font-mono leading-relaxed bg-[#161622] px-2 py-0.5 rounded border border-immersive-border w-full">
                            {task.result}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded uppercase ${
                      isCompleted 
                        ? 'bg-emerald-950/50 text-emerald-400 font-mono' 
                        : isCurrent 
                        ? 'bg-cyan-950/50 text-immersive-cyan border border-cyan-800 animate-pulse' 
                        : 'bg-zinc-900 text-zinc-650'
                    }`}>
                      {isCompleted ? 'COMPLETED' : isCurrent ? 'RUNNING' : 'LOCKED'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress metrics and timeline footer */}
      <div className="mt-4 pt-3 border-t border-immersive-border">
        <div className="flex items-center justify-between text-[10px] font-mono mb-1 text-slate-500">
          <span className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-immersive-cyan" />
            会审路由进度 PROCESS RATE
          </span>
          <span className="text-immersive-cyan font-bold">{Math.round(progressPercent)}%</span>
        </div>
        <div className="w-full h-1 bg-[#1a1a24] rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-immersive-cyan rounded-full transition-all duration-300" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Phase Summary Output if completed */}
        {isFinished && (
          <div className="mt-3 bg-[#11111a] rounded p-2 border border-immersive-border">
            <p className="text-[10px] text-green-400 font-mono flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-green-400 shrink-0" />
              【阶段总结】{currentStage.resultSummary}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
