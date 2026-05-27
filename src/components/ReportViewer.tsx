/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { finalReportContent } from '../data';
import { FileText, Download, CheckSquare, Loader2, Sparkles, Printer, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface ReportViewerProps {
  currentStageIndex: number;
  hasContext: boolean;
}

export default function ReportViewer({ currentStageIndex, hasContext }: ReportViewerProps) {
  const isReportStage = currentStageIndex === 6 && hasContext;
  const isPastReport = currentStageIndex > 6 && hasContext;

  const [visibleParagraphs, setVisibleParagraphs] = useState<number[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Keep scrolling to bottom whenever visibleParagraphs updates to show the latest streamed chapter
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [visibleParagraphs]);

  // Handle paragraph typewriter stream
  useEffect(() => {
    if (isReportStage) {
      setIsTyping(true);
      setVisibleParagraphs([]);
      
      let pIdx = 0;
      const interval = setInterval(() => {
        if (pIdx < finalReportContent.length) {
          setVisibleParagraphs((prev) => [...prev, pIdx]);
          pIdx++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, 3000); // Stream a full diagnostic chapter every 3 seconds

      return () => clearInterval(interval);
    } else if (isPastReport) {
      // Immediately present the entire document
      setVisibleParagraphs(finalReportContent.map((_, i) => i));
      setIsTyping(false);
    } else {
      setVisibleParagraphs([]);
      setIsTyping(false);
    }
  }, [isReportStage, isPastReport]);

  const handleExport = () => {
    alert('【硕果AI 报告生成器】正在汇编《成都川味云享企业自救高质量发展白皮书.pdf》...\n\n全量报告正文 15,400 字、配图 4 幅、财务沙盒表 1 张。准备打包，可在本地浏览器直接保存或打印！');
    window.print();
  };

  const hasAnyReport = visibleParagraphs.length > 0;

  return (
    <div className="border border-immersive-border bg-immersive-card/85 backdrop-blur-md rounded-xl p-4 shadow-2xl relative h-full flex flex-col justify-between min-h-0" id="report-viewer-container">
      {/* Visual cyber cyan accent header tab */}
      <div className="absolute top-0 left-20 w-32 h-[2px] bg-gradient-to-r from-transparent via-immersive-cyan/50 to-transparent" />

      <div className="flex flex-col flex-1 min-h-0 overflow-hidden text-zinc-100">
        {/* Title Block */}
        <div className="flex items-center justify-between border-b border-immersive-border pb-2.5 mb-3 shrink-0">
          <div className="flex items-center gap-1.5">
            <FileText className={`w-4 h-4 ${isReportStage ? 'text-immersive-cyan animate-bounce' : 'text-zinc-500'}`} />
            <div>
              <h4 className="text-xs font-semibold text-zinc-100 uppercase tracking-wider">
                高质量发展咨询报告输出
              </h4>
              <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest leading-none mt-0.5">
                WHITE-BOX STRATEGY DELIVERABLE ENGINE
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {isTyping && (
              <span className="flex items-center gap-1 text-[9px] font-mono text-immersive-cyan">
                <Loader2 className="w-3 h-3 animate-spin" />
                流式装载中 SYNCING...
              </span>
            )}
            {!isTyping && hasAnyReport && (
              <span className="flex items-center gap-1 text-[9px] font-mono text-emerald-450 font-bold uppercase hover:opacity-90 transition-opacity">
                <CheckSquare className="w-3.5 h-3.5 text-emerald-400" />
                输出成功 READY TO DEPLOY
              </span>
            )}
          </div>
        </div>

        {/* Dynamic Display Area */}
        <div 
          ref={scrollContainerRef}
          className="relative bg-[#0d0d14]/70 border border-immersive-border rounded-lg p-3.5 flex-1 min-h-0 overflow-y-auto font-sans pr-2"
          id="report-canvas-scroller"
        >
          {/* Virtual scanning background laser for report */}
          {isTyping && (
            <div className="absolute top-0 left-0 w-full h-[3px] bg-[#00f2ff]/30 blur-[1px] animate-[pulse_1.5s_infinite]" />
          )}

          {!hasContext ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-10 text-zinc-700">
              <span className="text-[11px] font-mono uppercase tracking-widest animate-pulse">
                WAITING FOR PIPELINE OUTPUTS
              </span>
              <p className="text-[9px] text-zinc-450 font-mono mt-1 max-w-xs leading-normal">
                报告生成将在流程走到 “第 07 阶段” 后自动解锁，整合 8 大专业顾问的仿真校验结论。
              </p>
            </div>
          ) : !hasAnyReport ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-10 text-zinc-650">
              <RefreshCw className="w-6 h-6 text-zinc-800 animate-spin mb-2" />
              <span className="text-[10px] font-mono uppercase tracking-widest">
                准备装撰白包方案中...
              </span>
              <p className="text-[9px] text-zinc-500 font-mono mt-1 max-w-xs">
                当前正在分析或检索。请继续推进流程至“07 报告生成与建议输出”大节点。
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {finalReportContent.map((section, idx) => {
                const isParagraphVisible = visibleParagraphs.includes(idx);
                if (!isParagraphVisible) return null;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="border-b border-immersive-border w-full last:border-none pb-3 last:pb-0"
                  >
                    <h5 className="text-[11px] font-bold text-immersive-cyan flex items-center gap-1.5 mb-1.5 uppercase font-mono">
                      <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#00f2ff]/80" />
                      {section.title}
                    </h5>
                    <p className="text-[10.5px] text-slate-350 leading-relaxed font-sans whitespace-pre-line bg-[#161622]/55 p-3 rounded border border-immersive-border font-normal">
                      {section.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Export Deliverable Actions Bottom */}
      <div className="mt-3.5 pt-3 border-t border-immersive-border flex items-center justify-between">
        <div className="text-[8.5px] font-mono text-slate-500">
          DELIVERABLE: WHITE-BOX REPORT REV3.0
        </div>
        
        {hasAnyReport && !isTyping ? (
          <button
            onClick={handleExport}
            className="relative cursor-pointer overflow-hidden border border-immersive-cyan bg-[#0d0d14] px-4 py-2 rounded text-[10px] font-mono font-bold text-immersive-cyan shadow-cyan-glow hover:bg-immersive-cyan/10 transition-all flex items-center gap-1.5 uppercase tracking-wide"
          >
            <Download className="w-3.5 h-3.5 text-immersive-cyan" />
            打印 / 输出白皮书 Print Report
          </button>
        ) : (
          <button
            disabled
            className="border border-[#2d2d3f] bg-zinc-950 px-4 py-2 rounded text-[10px] font-mono text-zinc-650 flex items-center gap-1.5 uppercase"
          >
            <Printer className="w-3.5 h-3.5 text-zinc-700" />
            等待报告装撰 Deliverable Locked
          </button>
        )}
      </div>
    </div>
  );
}
