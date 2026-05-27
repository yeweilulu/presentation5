/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, FormEvent } from 'react';
import { initialEnterprise } from '../data';
import { EnterpriseInfo } from '../types';
import { Building2, MapPin, Users, Target, Activity, Send, Lock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EnterpriseInputProps {
  hasContext: boolean;
  onSendContext: (info: EnterpriseInfo) => void;
  onReset: () => void;
}

export default function EnterpriseInput({ hasContext, onSendContext, onReset }: EnterpriseInputProps) {
  const [info, setInfo] = useState<EnterpriseInfo>(initialEnterprise);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSendContext(info);
  };

  const handleFieldChange = (key: keyof EnterpriseInfo, value: string) => {
    if (hasContext) return; // Prevent edits when locked
    setInfo((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div 
      className={`relative rounded-xl border p-5 transition-all duration-500 overflow-hidden bg-immersive-card/80 backdrop-blur-md ${
        hasContext 
          ? 'border-immersive-cyan/40 shadow-[0_0_25px_rgba(0,242,255,0.15)]' 
          : 'border-immersive-border hover:border-slate-700 shadow-xl'
      }`}
      id="enterprise-input-container"
    >
      {/* Background cyber trim lines */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-immersive-cyan/50" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-immersive-cyan/50" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-immersive-cyan/50" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-immersive-cyan/50" />

      {/* Decorative pulse glow */}
      {hasContext && (
        <div className="absolute inset-0 bg-radial-gradient from-immersive-cyan/5 via-transparent to-transparent pointer-events-none" />
      )}

      {/* Title */}
      <div className="flex items-center justify-between border-b border-immersive-border pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded ${hasContext ? 'bg-orange-500/10 text-orange-400' : 'bg-cyan-950/40 text-immersive-cyan'}`}>
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-medium tracking-wide text-zinc-100 font-sans uppercase">
              企业原始信息模型
            </h3>
            <p className="text-[10px] text-zinc-500 font-mono">
              RAW ENTERPRISE CONTEXT MODEL - INGESTION
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${hasContext ? 'bg-orange-550 animate-pulse' : 'bg-zinc-600'}`} />
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
            {hasContext ? 'LOCKED / EXTRACTED' : 'AWAITING DISPATCH'}
          </span>
        </div>
      </div>

      {hasContext ? (
        <div className="space-y-2 mt-1">
          <div className="bg-[#0c0c12]/75 border border-immersive-cyan/30 rounded-lg p-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2 h-2 bg-immersive-cyan/70 animate-ping" />
            <div className="text-[9px] font-mono text-immersive-cyan uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-immersive-cyan" />
              INGESTED ENTITY PROFILE
            </div>
            
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between border-b border-immersive-border/30 pb-1">
                <span className="text-zinc-500 font-mono text-[9px]">公司名称</span>
                <span className="text-zinc-100 font-bold max-w-[170px] truncate">{info.name}</span>
              </div>
              <div className="flex items-center justify-between border-b border-immersive-border/30 pb-0.5">
                <span className="text-zinc-500 font-mono text-[9px]">行业品类</span>
                <span className="text-immersive-cyan font-semibold text-[11px] truncate max-w-[170px]">{info.type}</span>
              </div>
              <div className="flex items-center justify-between border-b border-immersive-border/30 pb-0.5">
                <span className="text-zinc-500 font-mono text-[9px]">物理地缘</span>
                <span className="text-zinc-300 truncate max-w-[170px] text-[10.5px]">{info.region}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500 font-mono text-[9px]">团队规模</span>
                <span className="text-zinc-300 text-[10.5px]">{info.scale}</span>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden w-full bg-blue-500/10 border border-blue-500/25 rounded-lg p-2.5 text-center">
            {/* Green scanner line animation */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-immersive-cyan/50 shadow-md animate-[bounce_3s_infinite]" />

            <div className="flex flex-col items-center justify-center gap-1 text-immersive-cyan">
              <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest font-mono text-white leading-none">
                <Lock className="w-3 h-3 text-immersive-cyan" />
                TUNNEL LOCKED & SYNCED
              </div>
              <p className="text-[8.5px] text-zinc-400 font-mono leading-normal mt-0.5">
                已调配 8 路数字合伙人，分析沙盒流式激活
              </p>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5 relative">
          {/* Fields */}
          <div className="grid grid-cols-2 gap-3">
            {/* Name */}
            <div className="col-span-2">
              <label className="text-[10px] text-zinc-400 font-mono uppercase flex items-center gap-1 mb-1">
                企业名称 / Legal Entity
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={info.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  disabled={hasContext}
                  required
                  className="w-full bg-[#161622] border border-[#2d2d3f] focus:border-immersive-cyan/50 rounded px-3 py-1.5 text-xs text-white font-sans transition-all duration-300 outline-none disabled:opacity-80"
                />
                <span className="absolute right-2 top-2.5 text-zinc-650 pr-1 select-none">
                  <Building2 className="w-3.5 h-3.5 text-zinc-500" />
                </span>
              </div>
            </div>

            {/* Type */}
            <div>
              <label className="text-[10px] text-zinc-400 font-mono uppercase flex items-center gap-1 mb-1">
                行业品类 / Category
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={info.type}
                  onChange={(e) => handleFieldChange('type', e.target.value)}
                  disabled={hasContext}
                  required
                  className="w-full bg-[#161622] border border-[#2d2d3f] focus:border-immersive-cyan/50 rounded px-3 py-1.5 text-xs text-white transition-all outline-none"
                />
              </div>
            </div>

            {/* Region */}
            <div>
              <label className="text-[10px] text-zinc-400 font-mono uppercase flex items-center gap-1 mb-1">
                物理地域 / Location
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={info.region}
                  onChange={(e) => handleFieldChange('region', e.target.value)}
                  disabled={hasContext}
                  required
                  className="w-full bg-[#161622] border border-[#2d2d3f] focus:border-immersive-cyan/50 rounded px-3 py-1.5 text-xs text-white transition-all outline-none"
                />
                <span className="absolute right-2 top-2 text-zinc-650">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                </span>
              </div>
            </div>

            {/* Scale */}
            <div className="col-span-2">
              <label className="text-[10px] text-zinc-400 font-mono uppercase flex items-center gap-1 mb-1">
                企业规模 / Org Spectrum
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={info.scale}
                  onChange={(e) => handleFieldChange('scale', e.target.value)}
                  disabled={hasContext}
                  required
                  className="w-full bg-[#161622] border border-[#2d2d3f] focus:border-immersive-cyan/50 rounded px-3 py-1.5 text-xs text-white transition-all outline-none"
                />
                <span className="absolute right-2 top-2 text-zinc-650">
                  <Users className="w-3.5 h-3.5 text-zinc-500" />
                </span>
              </div>
            </div>

            {/* Current Status */}
            <div className="col-span-2">
              <label className="text-[10px] text-zinc-400 font-mono uppercase flex items-center gap-1 mb-1">
                企业经营现状 / Friction Matrix
              </label>
              <div className="relative">
                <textarea
                  value={info.status}
                  onChange={(e) => handleFieldChange('status', e.target.value)}
                  disabled={hasContext}
                  required
                  rows={3}
                  className="w-full bg-[#161622] border border-[#2d2d3f] focus:border-immersive-cyan/50 rounded px-3 py-1.5 text-xs text-slate-200 font-sans transition-all outline-none resize-none"
                />
                <span className="absolute right-2 top-2 text-zinc-650">
                  <Activity className="w-3.5 h-3.5 text-zinc-500" />
                </span>
              </div>
            </div>

            {/* Consulting Goal */}
            <div className="col-span-2">
              <label className="text-[10px] text-zinc-400 font-mono uppercase flex items-center gap-1 mb-1">
                期望咨询目标 / Final Objectives
              </label>
              <div className="relative">
                <textarea
                  value={info.goal}
                  onChange={(e) => handleFieldChange('goal', e.target.value)}
                  disabled={hasContext}
                  required
                  rows={3}
                  className="w-full bg-[#161622] border border-[#2d2d3f] focus:border-immersive-cyan/50 rounded px-3 py-1.5 text-xs text-slate-200 font-sans transition-all outline-none resize-none"
                />
                <span className="absolute right-2 top-2 text-zinc-650">
                  <Target className="w-3.5 h-3.5 text-zinc-500" />
                </span>
              </div>
            </div>
          </div>

          {/* Lock scanning overlay or send button */}
          <AnimatePresence mode="wait">
            {!hasContext ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="pt-2"
              >
                <button
                  type="submit"
                  className="w-full relative group cursor-pointer overflow-hidden border border-blue-500/60 bg-gradient-to-r from-blue-900/30 to-blue-950/40 px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider text-white shadow-blue-glow hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {/* Flow lines effect */}
                  <span className="absolute inset-0 w-full h-full bg-blue-500/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <Send className="w-4 h-4 text-white" />
                  发送企业信息 COMMAND INGESTION
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </form>
      )}
    </div>
  );
}
