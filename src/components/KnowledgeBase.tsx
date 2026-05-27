/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Database, Flame, HardDrive, Cpu } from 'lucide-react';
import { defaultKnowledgeSources } from '../data';

interface KnowledgeBaseProps {
  currentStageIndex: number;
  hasContext: boolean;
  retrievedCount: number;
}

export default function KnowledgeBase({ currentStageIndex, hasContext, retrievedCount }: KnowledgeBaseProps) {
  const isSearchStage = currentStageIndex === 3 && hasContext;

  const conceptTags = [
    '工作日午餐市场',
    '外卖平台增长',
    '会员积分体系',
    '储值现金流模型',
    '爆品传播策略',
    '复购率提升',
    '成本利润测算',
    '社区团购场景'
  ];

  return (
    <div className="border border-immersive-border bg-immersive-card/85 backdrop-blur-md rounded-xl p-4 shadow-2xl relative flex flex-col justify-between h-full min-h-0" id="knowledge-base-container">
      {/* Absolute futuristic decoration */}
      <div className="absolute top-0 right-10 w-20 h-[1px] bg-gradient-to-r from-transparent via-immersive-cyan/30 to-transparent" />

      <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-immersive-border pb-2 mb-2.5 shrink-0">
          <div className="flex items-center gap-1.5 animate-pulse-slow">
            <Database className={`w-4 h-4 ${isSearchStage ? 'text-immersive-cyan animate-pulse' : 'text-zinc-500'}`} />
            <div>
              <h4 className="text-xs font-semibold text-zinc-100 uppercase tracking-wider leading-none">
                商业知识库 & 决策验证源
              </h4>
              <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest leading-none mt-0.5">
                VERIFIED CORPORATE KNOWLEDGE RETRIEVAL
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[8px] font-mono text-zinc-500">HIT:</span>
            <span className={`text-[10.5px] font-mono font-bold ${isSearchStage ? 'text-immersive-cyan animate-pulse' : 'text-immersive-cyan'}`}>
              {hasContext ? retrievedCount : 0} FRAGS
            </span>
          </div>
        </div>

        {/* Rolling Concept Tags Ribbon */}
        <div className="relative overflow-hidden w-full h-[24px] bg-[#0d0d14]/85 border border-immersive-border rounded-md flex items-center mb-2.5 shrink-0">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-immersive-header to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-immersive-header to-transparent z-10 pointer-events-none" />

          {/* Scrolling band */}
          <div className="flex gap-4 animate-[scroll_20s_linear_infinite] whitespace-nowrap px-4 select-none">
            {conceptTags.concat(conceptTags).map((tag, idx) => (
              <span 
                key={idx} 
                className={`text-[8.5px] font-mono font-medium px-2 py-0.5 rounded border flex items-center gap-1 shrink-0 ${
                  isSearchStage 
                    ? 'border-immersive-cyan/40 bg-immersive-cyan/5 text-immersive-cyan' 
                    : 'border-immersive-border bg-zinc-900/35 text-zinc-500'
                }`}
              >
                <Flame className="w-2.5 h-2.5 shrink-0" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Database Grid Queries */}
        <div className="space-y-2.5 flex-1 min-h-0 overflow-y-auto pr-1" id="knowledge-base-scroller">
          {defaultKnowledgeSources.map((source, index) => {
            // Gradually show queries matching the counts as workflow steps forward, or instantly all during search stage
            const isHit = hasContext && (isSearchStage || retrievedCount > (index * 4) || currentStageIndex > 3);

            return (
              <div 
                key={source.id} 
                className={`border rounded-lg p-2.5 transition-all duration-300 relative ${
                  isHit 
                    ? 'border-immersive-cyan/30 bg-immersive-cyan/5 shadow-[0_0_8px_rgba(0,242,255,0.05)]' 
                    : 'border-immersive-border bg-zinc-950/20 opacity-30'
                }`}
              >
                {/* Search hit target highlight line */}
                {isSearchStage && isHit && (
                  <div className="absolute right-2 top-2">
                    <span className="flex h-1.5 w-1.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-immersive-cyan opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-immersive-cyan"></span>
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between gap-1 mb-1">
                  <span className={`text-[8px] font-mono px-1 py-0.1 space-x-0.5 rounded uppercase font-bold ${
                    isHit ? 'bg-immersive-cyan/15 text-immersive-cyan' : 'bg-zinc-900 text-zinc-600'
                  }`}>
                    {source.category}
                  </span>
                  <span className="text-[9px] font-mono text-zinc-500 font-bold">
                    RELEVANCE: {isHit ? `${source.relevance}%` : '??%'}
                  </span>
                </div>

                <h5 className={`text-[10px] font-semibold leading-tight ${
                  isHit ? 'text-zinc-200' : 'text-zinc-650'
                }`}>
                  {source.title}
                </h5>

                {isHit && (
                  <p className="text-[9px] text-zinc-400 font-sans mt-1 leading-normal italic">
                    "{source.snippet}"
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Cybernetic sub status tracker */}
      <div className="mt-3 pt-2.5 border-t border-immersive-border flex items-center justify-between text-[8px] font-mono text-slate-500">
        <span className="flex items-center gap-1">
          <HardDrive className="w-3.5 h-3.5" />
          KNOWLEDGE SYNC: SECURE SSLV3
        </span>
        <span className="flex items-center gap-1 text-immersive-cyan font-bold">
          <Cpu className="w-3 h-3" />
          RAG MATCHING ACTIVE
        </span>
      </div>

      {/* Styled scrolling keys keyframes */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
