/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { simulationPlans } from '../data';
import { Ban, CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react';

interface SimulatorProps {
  currentStageIndex: number;
  hasContext: boolean;
}

export default function Simulator({ currentStageIndex, hasContext }: SimulatorProps) {
  const isSimulationStage = currentStageIndex === 4 && hasContext;
  const isPastSimulation = currentStageIndex > 4 && hasContext;

  return (
    <div className="border border-immersive-border bg-immersive-card/85 backdrop-blur-md rounded-xl p-4 shadow-2xl relative h-full flex flex-col justify-between min-h-0" id="simulator-container">
      {/* Decorative cyber framing lines */}
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#00f2ff]/40" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#00f2ff]/40" />

      <div className="flex flex-col flex-1 min-h-0">
        {/* Title Block */}
        <div className="flex items-center justify-between border-b border-immersive-border pb-2 mb-2 shrink-0">
          <div className="flex items-center gap-1.5">
            <TrendingUp className={`w-3.5 h-3.5 ${isSimulationStage ? 'text-immersive-cyan animate-pulse' : 'text-zinc-500'}`} />
            <div>
              <h4 className="text-xs font-semibold text-zinc-100 uppercase tracking-wider">
                策略方案博弈仿真引擎
              </h4>
              <p className="text-[8.5px] text-zinc-500 font-mono uppercase tracking-widest leading-none mt-0.5">
                QUANTITATIVE GAMING & STRESS SIMULATION
              </p>
            </div>
          </div>
          <span className={`text-[7.5px] font-mono px-1.5 py-0.5 rounded leading-none ${
            isSimulationStage 
              ? 'bg-cyan-950/75 text-immersive-cyan border border-[#00f2ff]/60 animate-pulse' 
              : 'bg-zinc-900 text-zinc-500'
          }`}>
            {isSimulationStage ? 'SIMULATING' : isPastSimulation ? 'SOLVED' : 'AWAITING INPUT'}
          </span>
        </div>

        {/* Info Label */}
        <p className="text-[9.5px] text-zinc-450 leading-relaxed mb-2 shrink-0">
          采用动态多顾问博弈网络，针对高频竞争的三个营销方案进行长效损益及财务寿命模拟：
        </p>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 overflow-y-auto flex-1 min-h-0 p-1" id="simulator-plans-deck">
          {simulationPlans.map((plan) => {
            const isActive = isSimulationStage || isPastSimulation;
            const isRejected = plan.id === 'sim-3'; 
            const isOptimized = plan.id === 'sim-2'; 

            return (
              <div 
                key={plan.id}
                className={`rounded-lg p-2.5 border transition-all duration-300 relative flex flex-col justify-between min-h-[145px] md:min-h-0 ${
                  !isActive 
                    ? 'border-immersive-border/30 bg-zinc-950/5 opacity-30 scale-95' 
                    : isRejected 
                    ? 'border-red-950 bg-[#160c0e]/90 shadow-[0_0_10px_rgba(239,68,68,0.06)]' 
                    : isOptimized 
                    ? 'border-immersive-cyan/80 bg-[#0d0d14] shadow-[0_0_10px_rgba(0,242,255,0.15)] scale-[1.01]' 
                    : 'border-blue-900/30 bg-[#0d0d14]'
                }`}
              >
                {/* Header status ribbons */}
                {isActive && (
                  <div className="absolute top-1.5 right-1.5 z-10">
                    {isRejected ? (
                      <span className="flex items-center gap-0.5 text-[6.5px] text-red-500 font-mono font-bold bg-red-950/60 px-1 py-0.1 border border-red-900/60 rounded">
                        VETOED
                      </span>
                    ) : isOptimized ? (
                      <span className="flex items-center gap-0.5 text-[6.5px] text-emerald-400 font-mono font-bold bg-emerald-950/60 px-1 py-0.1 border border-emerald-900/60 rounded animate-pulse">
                        OPTIMAL
                      </span>
                    ) : (
                      <span className="flex items-center gap-0.5 text-[6.5px] text-blue-400 font-mono font-bold bg-[#1a1a24] px-1 py-0.1 border border-blue-900/40 rounded">
                        FEASIBLE
                      </span>
                    )}
                  </div>
                )}

                <div className="min-h-0 flex-1 flex flex-col">
                  {/* Plan index and title */}
                  <h5 className={`text-[9.5px] font-bold leading-tight mb-1 pr-12 ${
                    !isActive ? 'text-zinc-500' : isRejected ? 'text-red-400' : isOptimized ? 'text-zinc-100' : 'text-immersive-cyan'
                  }`}>
                    {plan.title.replace('方案一：', '').replace('方案二：', '').replace('方案三：', '')}
                  </h5>

                  {/* Core Insight */}
                  <p className="text-[8.5px] text-zinc-400 leading-normal mb-1.5 font-sans line-clamp-2">
                    {isActive ? plan.insight : '等待计算单元载入...'}
                  </p>

                  {/* Cost/Revenue details */}
                  {isActive && (
                    <div className="space-y-0.5 text-[8px] border-t border-immersive-border/60 pt-1 mb-1.5 mt-auto">
                      <p className="text-zinc-500 truncate leading-none">
                        <strong className="text-zinc-400 font-medium">成本估计:</strong> {plan.cost.split('（')[0]}
                      </p>
                      <p className="text-zinc-500 truncate leading-none">
                        <strong className="text-zinc-400 font-medium">预期进账:</strong> {plan.revenue.split('。')[0]}
                      </p>
                    </div>
                  )}
                </div>

                {/* Simulated Meters */}
                {isActive ? (
                  <div className="space-y-1 pt-1 border-t border-immersive-border/65 shrink-0">
                    {/* Yield / Risk mini-meters */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex justify-between text-[6.5px] font-mono leading-none mb-0.5">
                          <span className="text-zinc-500">收益</span>
                          <span className="text-emerald-400 font-bold">{plan.yieldFactor}%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-950 rounded overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${isRejected ? 'bg-zinc-700' : isOptimized ? 'bg-immersive-cyan' : 'bg-blue-500'}`}
                            style={{ width: `${plan.yieldFactor}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between text-[6.5px] font-mono leading-none mb-0.5">
                          <span className="text-zinc-500">风险</span>
                          <span className={`font-bold ${plan.riskFactor > 70 ? 'text-red-500' : 'text-zinc-400'}`}>
                            {plan.riskFactor}%
                          </span>
                        </div>
                        <div className="w-full h-1 bg-slate-950 rounded overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${plan.riskFactor > 70 ? 'bg-red-500 shadow-[0_0_2px_red]' : 'bg-zinc-700'}`}
                            style={{ width: `${plan.riskFactor}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Simulation judgment brief note */}
                    <div className="text-[7.5px] font-mono leading-none mt-1">
                      {isRejected ? (
                        <p className="text-red-400 bg-red-950/20 py-0.5 rounded border border-red-950/30 text-center truncate">
                          第35天破产
                        </p>
                      ) : isOptimized ? (
                        <p className="text-immersive-cyan bg-cyan-950/20 py-0.5 rounded border border-immersive-border/60 text-center truncate font-bold animate-pulse">
                          ✔ 黄金锁客安全首选
                        </p>
                      ) : (
                        <p className="text-blue-400 bg-blue-950/15 py-0.5 rounded border border-blue-950/20 text-center truncate">
                          仅宜前期爆破3天
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-4 text-zinc-700">
                    <span className="text-[8px] font-mono uppercase tracking-widest animate-pulse">
                      Pending Ingestion
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
