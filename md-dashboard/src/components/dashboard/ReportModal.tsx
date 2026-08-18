// 26.08.09 AI고도화의 따른 파일 추가
// 26.08.XX 조회 기간 명시 카드 추가 (period_card_label)

// src/components/ReportModal.tsx
'use client';

import React from 'react';
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportData: any; // 백엔드 ReportResponse 타입
}

export default function ReportModal({ isOpen, onClose, reportData }: ReportModalProps) {
  if (!isOpen || !reportData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
      <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[28px] border border-[#2d3748] bg-[#131822] p-6 shadow-2xl space-y-6 text-[#f8fafc]">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#2d3748] pb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 rounded-full bg-[#10b981] animate-pulse" />
            <h2 className="text-xl font-extrabold text-[#ffffff]">📊 AI 판매현황 & MD 액션플랜 리포트</h2>
          </div>
          <button 
            onClick={onClose} 
            className="px-3.5 py-1.5 bg-[#1e2638] hover:bg-[#28334a] border border-[#334155] text-[#cbd5e1] hover:text-white rounded-xl text-xs font-bold transition"
          >
            닫기
          </button>
        </div>

        {/* 0. 조회 기간 명시 배너 */}
        {reportData.period_card_label ? (
          <div className="p-4 bg-[#1e2638] border border-[#334155] rounded-2xl text-center shadow-sm">
            <p className="text-2xl font-black text-[#10b981] tracking-tight">
              📅 {reportData.period_card_label}
            </p>
          </div>
        ) : (
          <div className="p-3 bg-red-500/20 border border-red-500/40 rounded-xl text-xs text-red-400">
            ⚠ period_card_label 없음 - 백엔드 응답 확인 필요 (재시작 여부, Network 탭 Response)
          </div>
        )}

        {/* 1. 상단 KPI Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-[#1e2638] border border-[#334155] rounded-2xl shadow-sm">
            <p className="text-xs text-[#cbd5e1] font-bold">목표 달성률</p>
            <p className="text-2xl font-black text-[#10b981] mt-1">{reportData.summary_kpi?.target_rate}%</p>
          </div>
          <div className="p-4 bg-[#1e2638] border border-[#334155] rounded-2xl shadow-sm">
            <p className="text-xs text-[#cbd5e1] font-bold">총 매출액</p>
            <p className="text-2xl font-black text-[#ffffff] mt-1">{reportData.summary_kpi?.total_sales?.toLocaleString()} 원</p>
          </div>
          <div className="p-4 bg-[#1e2638] border border-[#334155] rounded-2xl shadow-sm">
            <p className="text-xs text-[#cbd5e1] font-bold">평균 판매단가 (ASP)</p>
            <p className="text-2xl font-black text-[#38bdf8] mt-1">{reportData.summary_kpi?.asp?.toLocaleString()} 원</p>
          </div>
        </div>

        {/* 2. 중앙 Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportData.charts?.map((chart: any) => (
            <div key={chart.id} className="p-5 border border-[#2d3748] rounded-2xl bg-[#1e2638] shadow-sm">
              <h3 className="text-sm font-extrabold text-[#ffffff] mb-4">{chart.title}</h3>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  {chart.type === 'line' ? (
                    <LineChart data={chart.data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                      <XAxis dataKey="name" tick={{ fill: '#cbd5e1', fontSize: 10 }} axisLine={{ stroke: '#334155' }} />
                      <YAxis tick={{ fill: '#cbd5e1', fontSize: 10 }} axisLine={{ stroke: '#334155' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#131822', borderColor: '#334155', color: '#ffffff', borderRadius: '12px' }} />
                      <Line type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={3} dot={{ fill: '#38bdf8', r: 4 }} />
                    </LineChart>
                  ) : (
                    <BarChart data={chart.data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                      <XAxis dataKey="name" tick={{ fill: '#cbd5e1', fontSize: 10 }} axisLine={{ stroke: '#334155' }} />
                      <YAxis tick={{ fill: '#cbd5e1', fontSize: 10 }} axisLine={{ stroke: '#334155' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#131822', borderColor: '#334155', color: '#ffffff', borderRadius: '12px' }} />
                      <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>

        {/* 3. 하단 MD Insights */}
        <div className="space-y-4 border-t border-[#2d3748] pt-4">
          <h3 className="font-extrabold text-base text-[#10b981]">💡 MD 시점 종합 진단 & 액션 플랜</h3>
          
          <div className="p-4 bg-[#1e2638] border border-[#334155] rounded-2xl text-xs text-[#cbd5e1] space-y-2 leading-relaxed">
            <p><strong className="text-white">• 매출 진단:</strong> {reportData.md_insights?.sales_analysis}</p>
            <p><strong className="text-white">• 재고 리스크:</strong> {reportData.md_insights?.inventory_risk}</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {reportData.md_insights?.action_plans?.map((plan: any, idx: number) => (
              <div key={idx} className="p-3.5 border border-[#334155] bg-[#1e2638] rounded-2xl shadow-sm">
                <span className="inline-block text-[10px] font-extrabold text-[#38bdf8] bg-blue-500/20 border border-blue-500/40 px-2 py-0.5 rounded-md">
                  {plan.team}
                </span>
                <p className="text-xs mt-2 text-[#f8fafc] font-bold leading-normal">{plan.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}