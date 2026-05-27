/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Agent } from '../types';
import { 
  Compass, 
  Megaphone, 
  Coins, 
  RotateCw, 
  Users, 
  BarChart3, 
  Globe, 
  Sparkles,
  Link,
  Cpu,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

interface AgentMatrixProps {
  agents: Agent[];
  currentStageIndex: number;
  hasContext: boolean;
}

// Icon mapper helper
const getAgentIcon = (id: string, sizeClass = 'w-5 h-5') => {
  switch (id) {
    case 'agent-strat': return <Compass className={sizeClass} />;
    case 'agent-mkt': return <Megaphone className={sizeClass} />;
    case 'agent-fin': return <Coins className={sizeClass} />;
    case 'agent-ops': return <RotateCw className={sizeClass} />;
    case 'agent-hr': return <Users className={sizeClass} />;
    case 'agent-data': return <BarChart3 className={sizeClass} />;
    case 'agent-research': return <Globe className={sizeClass} />;
    case 'agent-content': return <Sparkles className={sizeClass} />;
    default: return <Cpu className={sizeClass} />;
  }
};

// Helper to determine active agents based on stage index
export function getActiveAgentsForStage(stageIndex: number, hasContext: boolean): string[] {
  if (!hasContext) return [];
  switch (stageIndex) {
    case 0: // Problem input
      return ['agent-data', 'agent-strat'];
    case 1: // Task route
      return ['agent-strat', 'agent-research'];
    case 2: // Parallel analysis
      return ['agent-strat', 'agent-mkt', 'agent-fin', 'agent-ops', 'agent-hr', 'agent-data', 'agent-research', 'agent-content']; // All active
    case 3: // Knowledge base
      return ['agent-research', 'agent-content', 'agent-data'];
    case 4: // Simulation
      return ['agent-fin', 'agent-ops', 'agent-mkt'];
    case 5: // Cross check/Audit
      return ['agent-strat', 'agent-fin', 'agent-hr'];
    case 6: // Generate report
      return ['agent-strat', 'agent-content', 'agent-mkt'];
    case 7: // Feedback learning
      return ['agent-data', 'agent-research', 'agent-ops'];
    default:
      return [];
  }
}

// Helper to determine the lead agent for the current stage index
export function getLeadAgentForStage(stageIndex: number, hasContext: boolean): string {
  if (!hasContext) return '';
  switch (stageIndex) {
    case 0: return 'agent-strat'; // 战略评估顾问 (诊断)
    case 1: return 'agent-strat'; // 任务拆解与路由 (主理顾问)
    case 2: return 'agent-strat'; // 多顾问并行分析 (主控)
    case 3: return 'agent-research'; // 知识检索 (区域情报研究)
    case 4: return 'agent-fin'; // 策略仿真 (首席财务)
    case 5: return 'agent-strat'; // 结论交叉校验 (战略消解)
    case 6: return 'agent-content'; // 报告生成 (整合内容)
    case 7: return 'agent-data'; // 持续反馈 (流动指标传感)
    default: return '';
  }
}

export default function AgentMatrix({ agents, currentStageIndex, hasContext }: AgentMatrixProps) {
  const activeAgentIds = getActiveAgentsForStage(currentStageIndex, hasContext);
  const leadAgentId = getLeadAgentForStage(currentStageIndex, hasContext);

  return (
    <div className="border border-immersive-border bg-immersive-card/85 backdrop-blur-md rounded-xl p-2.5 md:p-3 shadow-2xl relative h-full flex flex-col min-h-0 justify-between" id="agent-matrix-container">
      {/* Decorative frame elements */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-immersive-cyan/50" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-immersive-cyan/50" />

      <div className="flex flex-col flex-1 min-h-0 justify-between h-full">
        {/* Title & Metadata */}
        <div className="flex items-center justify-between border-b border-immersive-border pb-1 mb-1.5 shrink-0">
          <div className="flex items-center gap-1">
            <RefreshCw className="w-3 h-3 text-immersive-cyan animate-spin" style={{ animationDuration: '6s' }} />
            <div>
              <h4 className="text-[11px] font-semibold text-zinc-100 uppercase tracking-wider font-sans leading-none">
                Managed Agent 专家顾问矩阵
              </h4>
              <p className="text-[8px] text-zinc-500 font-mono uppercase tracking-widest leading-none mt-0.5">
                COOPERATIVE ADVISORY SWARM DIRECTORY
              </p>
            </div>
          </div>
          <span className="text-[7.5px] font-mono shrink-0 bg-[#0a0a0f] text-immersive-cyan border border-immersive-border px-1 py-0.5 rounded leading-none">
            ACTIVE: {hasContext ? activeAgentIds.length : 0}/8
          </span>
        </div>

        {/* Neural Network SVG Mesh */}
        <div className="relative mb-1.5 h-[125px] bg-black/40 border border-immersive-border rounded-lg overflow-hidden flex items-center justify-center shrink-0">
          {/* Inner mesh svg lines */}
          <svg className="absolute left-0 right-0 -top-2 bottom-2 w-full h-full pointer-events-none z-0">
            {/* Draw permanent faint lines */}
            <line x1="20%" y1="15%" x2="50%" y2="15%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="50%" y1="15%" x2="80%" y2="30%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="80%" y1="30%" x2="80%" y2="70%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="80%" y1="70%" x2="50%" y2="85%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="50%" y1="85%" x2="20%" y2="70%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="20%" y1="70%" x2="20%" y2="30%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="20%" y1="30%" x2="20%" y2="15%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            
            {/* Horizontal & Diagonal core connection matrix hubs */}
            <line x1="20%" y1="30%" x2="80%" y2="30%" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
            <line x1="20%" y1="70%" x2="80%" y2="70%" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
            <line x1="35%" y1="50%" x2="65%" y2="50%" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
            <line x1="50%" y1="15%" x2="50%" y2="85%" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />

            {/* Glowing Active Dynamic Flow Lines */}
            {hasContext && activeAgentIds.length > 1 && (
              <>
                <line 
                  x1="20%" y1="30%" x2="80%" y2="30%" 
                  stroke="rgba(0, 242, 255, 0.2)" strokeWidth="1.5"
                  strokeDasharray="5, 10" className="animate-[pulse_2s_infinite]"
                />
                <line 
                  x1="50%" y1="15%" x2="50%" y2="85%" 
                  stroke="rgba(0, 242, 255, 0.15)" strokeWidth="1.5"
                  strokeDasharray="4, 12" className="animate-[pulse_1.5s_infinite]"
                />
              </>
            )}
          </svg>

          {/* Docs indicating agents in position representing the layout coordinates */}
          <div className="absolute left-0 right-0 -top-2 bottom-2 z-10 pointer-events-none">
            {agents.map((agent) => {
              const isActive = activeAgentIds.includes(agent.id);
              const isLead = hasContext && agent.id === leadAgentId;
              return (
                <div 
                  key={agent.id}
                  className="absolute"
                  style={{ left: `${agent.coordinates.x}%`, top: `${agent.coordinates.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <div className={`w-2.5 h-2.5 rounded-full border transition-all duration-500 ${
                    isLead
                      ? 'bg-amber-400 border-white shadow-[0_0_12px_#fbbf24]'
                      : isActive 
                      ? 'bg-immersive-cyan border-white shadow-[0_0_10px_#00f2ff]' 
                      : 'bg-zinc-950 border-zinc-805'
                  }`} />
                </div>
              );
            })}
          </div>

          {/* Outer Mesh Text Box */}
          <div className="absolute bottom-1 left-2 right-2 flex items-center justify-between text-[7px] font-mono text-slate-500 bg-[#0d0d14]/90 px-1.5 py-0.5 rounded border border-immersive-border">
            <span>NETWORK SPEED: 4.8 GB/S</span>
            <span className="text-immersive-cyan font-bold">● PROTOCOL SECURE - AES256</span>
          </div>

          <div className="text-center font-mono text-[8px] text-immersive-cyan tracking-wider relative -top-2 z-20 bg-[#0d0d14]/90 px-3 py-1 rounded-md border border-immersive-border">
            {hasContext ? (
              <div className="flex items-center gap-1.5 text-immersive-cyan">
                {leadAgentId && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping mr-0.5" />
                )}
                <span className="w-1.5 h-1.5 rounded-full bg-immersive-cyan animate-ping" />
                多智能体白盒推理，消解经营意见割裂中
              </div>
            ) : (
              'SWARM ENGINE DORMANT - FILL CONTEXT'
            )}
          </div>
        </div>

        {/* Horizontal Swarm List Grid */}
        <div className="grid grid-cols-2 gap-1.5 flex-1 min-h-0 overflow-y-auto px-1" id="agent-matrix-scroll-deck">
          {agents.map((agent) => {
            const isActive = activeAgentIds.includes(agent.id);
            const isLead = hasContext && agent.id === leadAgentId;
            const currentActionText = isLead 
              ? '★ 主审' 
              : isActive 
              ? '正在计算数据' 
              : '等待激活';

            return (
              <div 
                key={agent.id}
                className={`rounded border transition-all duration-300 relative flex flex-col justify-between p-1 pt-2 min-h-[46px] ${
                  isLead
                    ? 'border-amber-400/80 bg-amber-950/15 shadow-[0_0_8px_rgba(251,191,36,0.15)] scale-[1.01]'
                    : isActive 
                    ? 'border-immersive-cyan/40 bg-immersive-cyan/10 shadow-[0_0_6px_rgba(0,242,255,0.08)]' 
                    : 'border-immersive-border bg-slate-900/10 opacity-60'
                }`}
              >
                <div className="flex items-start gap-1">
                  <div className={`p-0.5 mt-0.5 rounded shrink-0 ${
                    isLead 
                      ? 'bg-amber-950 text-amber-400' 
                      : isActive 
                      ? 'bg-[#1a1a24] text-immersive-cyan' 
                      : 'bg-[#1a1a24] text-zinc-650'
                  }`}>
                    {getAgentIcon(agent.id, 'w-2.5 h-2.5')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-0.5">
                      <h5 className={`text-[9px] font-semibold truncate leading-none ${
                        isLead ? 'text-amber-300 font-bold' : isActive ? 'text-zinc-100' : 'text-zinc-500'
                      }`}>
                        {agent.name}
                      </h5>
                      <span className={`text-[6px] font-mono shrink-0 px-0.5 py-0.1 rounded leading-none ${
                        isLead
                          ? 'bg-amber-950 text-amber-400'
                          : isActive 
                          ? 'bg-cyan-950/70 text-immersive-cyan' 
                          : 'bg-transparent text-zinc-650'
                      }`}>
                        {isLead ? 'LEAD' : isActive ? 'ACTIVE' : 'IDLE'}
                      </span>
                    </div>

                    <p className="text-[7px] text-zinc-500 truncate leading-none mt-0.5">
                      {agent.role}
                    </p>

                    {/* Skill Tags */}
                    {isActive && (
                      <div className="flex flex-wrap gap-0.5 mt-0.5 mb-0.5">
                        {agent.skills.slice(0, 2).map(s => (
                          <span 
                            key={s} 
                            className={`text-[6px] font-mono px-0.5 rounded py-0 border leading-none ${
                              isLead 
                                ? 'bg-amber-950/40 text-amber-300/90 border-amber-800/40'
                                : 'bg-[#161622] text-slate-300 border-immersive-border/40'
                            }`}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Log status line */}
                    <div className="mt-0.5 pt-0.5 border-t border-immersive-border/40">
                      <p className={`text-[7px] font-mono leading-none ${
                        isLead ? 'text-amber-400' : isActive ? 'text-immersive-cyan' : 'text-zinc-600'
                      } truncate`}>
                        {isActive ? `↳ ${currentActionText}` : '↳ 闲置 监听'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
