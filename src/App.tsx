/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { initialEnterprise, defaultStages, defaultAgents } from './data';
import { EnterpriseInfo, Stage, Agent, SystemMetrics } from './types';
import ParticleBackground from './components/ParticleBackground';
import EnterpriseInput from './components/EnterpriseInput';
import WorkflowTrack from './components/WorkflowTrack';
import StageDetails from './components/StageDetails';
import AgentMatrix, { getActiveAgentsForStage } from './components/AgentMatrix';
import KnowledgeBase from './components/KnowledgeBase';
import Simulator from './components/Simulator';
import ReportViewer from './components/ReportViewer';
import { 
  Play, 
  RefreshCw, 
  Maximize2, 
  Cpu, 
  Database, 
  Coins, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Application states
  const [hasContext, setHasContext] = useState(false);
  const [stages, setStages] = useState<Stage[]>(defaultStages);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [isStageRunning, setIsStageRunning] = useState(false);
  const [isWorkflowComplete, setIsWorkflowComplete] = useState(false);

  // Digital metrics
  const [tokenCount, setTokenCount] = useState(0);
  const [confidence, setConfidence] = useState(12.5);
  const [knowledgeFragments, setKnowledgeFragments] = useState(0);
  const [timecode, setTimecode] = useState('00:00:00');

  // Timers ref for clean tear-offs
  const timersRef = useRef<number[]>([]);

  // Timecode effect
  useEffect(() => {
    let seconds = 0;
    const interval = setInterval(() => {
      seconds++;
      const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
      const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
      const secs = String(seconds % 60).padStart(2, '0');
      setTimecode(`${hrs}:${mins}:${secs}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync active agents count
  const activeAgentsCount = hasContext 
    ? getActiveAgentsForStage(currentStageIndex, hasContext).length 
    : 0;

  // Clear running timers helper
  const clearAllTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  // Triggering the Stage
  const startStage = (stageIdx: number) => {
    clearAllTimers();
    setIsStageRunning(true);
    setCurrentTaskIndex(0);

    const activeStage = stages[stageIdx];
    const taskCount = activeStage.tasks.length;
    
    // Simulate step-by-step progress of the 4 micro-tasks
    const runTask = (taskIdx: number) => {
      if (taskIdx >= taskCount) {
        // Complete the stage after all tasks conclude
        setStages((prevStages) => {
          const updated = [...prevStages];
          updated[stageIdx].status = 'completed';
          return updated;
        });
        setIsStageRunning(false);
        return;
      }

      setCurrentTaskIndex(taskIdx);

      // Metri increments
      const tokenSteps = Math.round(activeStage.tokensUsed / taskCount);
      const confSteps = activeStage.confidenceIncrement / taskCount;

      const taskTimer = window.setTimeout(() => {
        setTokenCount((val) => val + tokenSteps);
        setConfidence((val) => Math.min(97.4, val + confSteps));
        
        // In knowledge search step, increase RAG index
        if (stageIdx === 3) {
          setKnowledgeFragments((prev) => prev + 9);
        }

        // Proceed to next task
        runTask(taskIdx + 1);
      }, 1500); // 1.5s per micro-task

      timersRef.current.push(taskTimer);
    };

    // Begin first task
    runTask(0);
  };

  // Handle Enterprise context submission
  const handleSendContext = (info: EnterpriseInfo) => {
    setHasContext(true);
    setConfidence(15.2);
    setTokenCount(2500);
    
    // Inundate local stage statuses
    setStages((prev) => {
      const reset = prev.map((s) => ({ ...s, status: 'pending' as const }));
      reset[0].status = 'running';
      return reset;
    });

    // Fire Stage 1 immediately
    startStage(0);
  };

  // Click Next Stage
  const handleNextStage = () => {
    if (isStageRunning || !hasContext) return;

    const nextIndex = currentStageIndex + 1;
    if (nextIndex < stages.length) {
      setCurrentStageIndex(nextIndex);
      setStages((prev) => {
        const nextList = [...prev];
        nextList[nextIndex].status = 'running';
        return nextList;
      });
      startStage(nextIndex);
    } else {
      setIsWorkflowComplete(true);
    }
  };

  // Reset demo
  const handleReset = () => {
    clearAllTimers();
    setHasContext(false);
    setCurrentStageIndex(0);
    setCurrentTaskIndex(0);
    setIsStageRunning(false);
    setIsWorkflowComplete(false);
    setTokenCount(0);
    setConfidence(12.5);
    setKnowledgeFragments(0);
    setStages(defaultStages.map((s) => ({ ...s, status: 'pending' })));
  };

  // Fullscreen support
  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn('Error attempting to enable full-screen mode:', err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Current stage helper
  const activeStage = stages[currentStageIndex];

  return (
    <div className="relative h-screen max-h-screen bg-immersive-bg text-slate-200 flex flex-col justify-between overflow-hidden p-3 select-none font-sans md:border-4 md:border-[#1a1a24] lg:px-6 lg:py-4">
      {/* Dynamic particles grid background */}
      <ParticleBackground />

      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.08] pointer-events-none z-0" />

      {/* Cybernetic top line accent */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-immersive-cyan via-blue-500 to-[#7000ff] shadow-md z-30" />

      {/* 1. Header (Widescreen HUD metric bars) */}
      <header className="relative z-10 w-full max-w-[1550px] mx-auto flex flex-col md:flex-row items-center justify-between border border-immersive-border bg-immersive-header rounded-xl px-4 py-2 mb-2.5 shadow-2xl backdrop-blur-md shrink-0">
        {/* Left Side Branding */}
        <div className="flex items-center gap-3.5 border-b md:border-b-0 md:border-r border-immersive-border pb-3 md:pb-0 md:pr-6 shrink-0 text-center md:text-left w-full md:w-auto justify-center md:justify-start">
          <div className="relative">
            {/* Glowing ring */}
            <div className="absolute inset-0 bg-gradient-to-br from-immersive-cyan to-[#7000ff] rounded-lg blur-md opacity-60 animate-pulse" />
            <div className="relative w-10 h-10 bg-gradient-to-br from-immersive-cyan to-[#7000ff] rounded-lg flex items-center justify-center shadow-cyan-glow">
              <span className="text-black font-black text-xl font-sans">硕</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <h1 className="text-base font-bold tracking-widest text-white">
                硕果AI <span className="text-[10px] font-mono text-immersive-cyan opacity-80 ml-1.5">V2.0.4-PRO</span>
              </h1>
              <span className="text-[10px] bg-cyan-950/50 text-immersive-cyan font-mono px-1.5 py-0.1 border border-cyan-800/50 rounded scale-90">
                STABLE
              </span>
            </div>
            <p className="text-[9px] text-slate-500 font-mono mt-0.5 uppercase tracking-wide">
              White-Box Agentic Consulting Engine
            </p>
          </div>
        </div>

        {/* Right Side HUD Telemetry Bars */}
        <div className="flex flex-wrap items-center justify-around md:justify-end gap-x-6 gap-y-2 mt-3.5 md:mt-0 w-full md:w-auto">
          {/* Timecode */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d0d14]/60 border border-immersive-border rounded-lg">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <div>
              <div className="text-[8px] text-slate-550 font-mono leading-none">TIMECODE SYSTEM</div>
              <div className="text-[11px] text-slate-300 font-mono font-bold">{timecode}</div>
            </div>
          </div>

          {/* Tokens scale */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d0d14]/60 border border-immersive-border rounded-lg">
            <Cpu className="w-3.5 h-3.5 text-immersive-cyan shrink-0" />
            <div>
              <div className="text-[8px] text-slate-550 font-mono leading-none font-bold">TOKENS CONSUMED</div>
              <div className="text-[11px] text-immersive-cyan font-mono font-bold">
                {tokenCount.toLocaleString()} <span className="text-[8px] text-slate-500">TKS</span>
              </div>
            </div>
          </div>

          {/* Active Agents */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d0d14]/60 border border-immersive-border rounded-lg">
            <div className="flex gap-1 mr-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00f2ff] animate-pulse"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#00f2ff]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#00f2ff]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
            </div>
            <div>
              <div className="text-[8px] text-slate-550 font-mono leading-none">ACTIVE ADVISORS</div>
              <div className="text-[11px] text-slate-300 font-mono font-bold">
                {activeAgentsCount} / <span className="text-[10px]">8 CORES</span>
              </div>
            </div>
          </div>

          {/* RAG Knowledge counter */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d0d14]/60 border border-immersive-border rounded-lg">
            <Database className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <div>
              <div className="text-[8px] text-slate-550 font-mono leading-none font-bold">KNOWLEDGE MATCHES</div>
              <div className="text-[11px] text-emerald-400 font-mono font-bold">{knowledgeFragments} FRAGS</div>
            </div>
          </div>

          {/* Confidence value */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d0d14]/80 border border-immersive-cyan/30 rounded-lg shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-immersive-cyan shrink-0 animate-pulse" />
            <div>
              <div className="text-[8px] text-slate-550 font-mono leading-none">CONVERGENCE CONFIDENCE</div>
              <div className="text-[11px] text-slate-200 font-mono font-bold flex items-baseline gap-0.5">
                {confidence.toFixed(1)}%
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Central Active Workflow Timeline (Timeline Track is full-width for widescreen) */}
      <main className="relative z-10 w-full max-w-[1550px] mx-auto flex-1 flex flex-col justify-start gap-3 min-h-0 overflow-hidden">
        {/* Horizontal ribbon tracker on its own row */}
        <WorkflowTrack 
          stages={stages} 
          currentStageIndex={currentStageIndex} 
          hasContext={hasContext} 
        />

        {/* Grid Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch min-h-0 flex-1 overflow-hidden">
          
          {/* Left Column (Grid width 4/12) - Injects Enterprise Inputs + Smart Knowledge Base */}
          <div className="lg:col-span-4 flex flex-col gap-3 min-h-0 overflow-hidden">
            {/* Input card */}
            <EnterpriseInput 
              hasContext={hasContext} 
              onSendContext={handleSendContext} 
              onReset={handleReset} 
            />
            {/* Knowledge card */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <KnowledgeBase 
                currentStageIndex={currentStageIndex} 
                hasContext={hasContext} 
                retrievedCount={knowledgeFragments} 
              />
            </div>
          </div>

          {/* Right Column (Grid width 8/12) - Interactive live simulator hubs */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch min-h-0 overflow-hidden">
            
            {/* Sub column 1: Smart advisor swarms + Strategy Simulator */}
            <div className="flex flex-col gap-3 min-h-0 overflow-hidden">
              <div className="flex-[1.25] min-h-0 overflow-hidden">
                <AgentMatrix 
                  agents={defaultAgents} 
                  currentStageIndex={currentStageIndex} 
                  hasContext={hasContext} 
                />
              </div>
              <div className="flex-[0.75] min-h-0 overflow-hidden">
                <Simulator 
                  currentStageIndex={currentStageIndex} 
                  hasContext={hasContext} 
                />
              </div>
            </div>

            {/* Sub column 2: Stage logger + Stream Outputs */}
            <div className="flex flex-col gap-3 min-h-0 overflow-hidden">
              <div className="flex-[1.1] min-h-0 overflow-hidden">
                <StageDetails 
                  currentStage={activeStage} 
                  currentTaskIndex={currentTaskIndex}
                  isStageRunning={isStageRunning}
                  hasContext={hasContext}
                />
              </div>
              <div className="flex-[0.9] min-h-0 overflow-hidden">
                <ReportViewer 
                  currentStageIndex={currentStageIndex} 
                  hasContext={hasContext} 
                />
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* 3. Immersive Bottom Command Panel Controls */}
      <footer className="relative z-10 w-full max-w-[1550px] mx-auto border border-immersive-border bg-immersive-header rounded-xl px-4 py-2 mt-2.5 shadow-xl flex flex-col md:flex-row items-center justify-between gap-3 shrink-0">
        {/* Help tooltip log */}
        <div className="text-[10px] text-zinc-500 font-mono flex items-center gap-2 text-center md:text-left justify-center md:justify-start">
          <span className="w-2 h-2 rounded-full bg-immersive-cyan animate-pulse shrink-0 shadow-cyan-glow" />
          <span className="text-slate-400">
            {isWorkflowComplete 
              ? '★ 全周期咨询蓝图已就学完毕。支持重设或全屏发布会呈现！' 
              : !hasContext 
              ? '▲ 航站大厅：待命中。请在左侧发送模型参数，激活多Agent会审。' 
              : isStageRunning
              ? `⚡ 执行监控：正在白盒运行 第 ${activeStage?.number} 阶段【${activeStage?.name}】...`
              : `✔ 校验阻击就绪：第 ${activeStage?.number} 阶段计算完毕。请点击下方“下一阶段下一阶步协同”`
            }
          </span>
        </div>

        {/* Buttons Controls Rack */}
        <div className="flex flex-wrap items-center justify-center gap-3 w-full md:w-auto shrink-0">
          {/* Reset Demo Button */}
          <button
            onClick={handleReset}
            className="cursor-pointer border border-immersive-border bg-transparent text-slate-400 hover:text-white px-4 py-2 rounded-lg text-xs font-mono transition-all hover:bg-slate-800 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            重置演示 Reset
          </button>

          {/* Fullscreen view */}
          <button
            onClick={handleFullscreen}
            className="cursor-pointer border border-immersive-border bg-transparent text-slate-400 hover:text-white px-4 py-2 rounded-lg text-xs font-mono transition-all hover:bg-slate-800 flex items-center gap-1.5"
          >
            <Maximize2 className="w-3.5 h-3.5 text-zinc-500" />
            全屏展示 Focus
          </button>

          {/* Primary Next Phase Control */}
          <button
            onClick={handleNextStage}
            disabled={!hasContext || isStageRunning || isWorkflowComplete}
            className={`px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer ${
              !hasContext 
                ? 'bg-zinc-900 text-zinc-600 border border-zinc-950 cursor-not-allowed' 
                : isStageRunning 
                ? 'bg-cyan-950 text-immersive-cyan border border-cyan-800 cursor-wait animate-pulse' 
                : isWorkflowComplete 
                ? 'bg-emerald-900/40 text-emerald-400 border border-emerald-800'
                : 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-blue-glow border border-blue-400/20'
            }`}
          >
            {isWorkflowComplete ? (
              <>
                工作流完整 COMPLETE
              </>
            ) : isStageRunning ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                正在运行中...
              </>
            ) : (
              <>
                下一阶段 NEXT PHASE
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </>
            )}
          </button>
        </div>
      </footer>

      {/* Direct fullscreen print support alerts keyframe rules */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #report-viewer-container, #report-viewer-container * {
            visibility: visible;
          }
          #report-viewer-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
            background: white !important;
            color: black !important;
          }
          #report-canvas-scroller {
            height: auto !important;
            overflow: visible !important;
            background: white !important;
            color: black !important;
          }
          p {
            color: #111 !important;
          }
          h5 {
            color: #900000 !important;
          }
        }
      `}</style>
    </div>
  );
}
