// 26.08.05 UI 변경에 따른 파일 추가 재고 상태 & 위험 상태 분석

'use client';

import React from 'react';

export default function InventoryStatus() {
  return (
    <div className="bg-[#131822] border border-[#2d3748] rounded-[32px] p-6 shadow-xl flex flex-col justify-between h-full min-h-[360px]">
      <div>
        <h3 className="text-base font-extrabold text-[#f8fafc] mb-0.5">재고 상태</h3>
        <p className="text-xs text-[#cbd5e1] mb-5">2025년 12월 31일 스냅샷</p>

        {/* 상단: 보유/가용/예약/이동중 카드 */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          <div className="bg-[#1e2638] border border-[#334155] p-3 rounded-[20px] text-center">
            <p className="text-[10px] font-bold text-[#cbd5e1] mb-1">보유재고</p>
            <h4 className="text-lg font-black text-[#f8fafc]">7,917</h4>
            <span className="text-[9px] text-[#cbd5e1] font-bold">EA</span>
          </div>
          <div className="bg-[#1e2638] border border-[#334155] p-3 rounded-[20px] text-center">
            <p className="text-[10px] font-bold text-[#cbd5e1] mb-1">가용재고</p>
            <h4 className="text-lg font-black text-[#f8fafc]">7,436</h4>
            <span className="text-[9px] text-[#cbd5e1] font-bold">EA</span>
          </div>
          <div className="bg-[#1e2638] border border-[#334155] p-3 rounded-[20px] text-center">
            <p className="text-[10px] font-bold text-[#cbd5e1] mb-1">예약재고</p>
            <h4 className="text-lg font-black text-[#f8fafc]">481</h4>
            <span className="text-[9px] text-[#cbd5e1] font-bold">EA</span>
          </div>
          <div className="bg-[#1e2638] border border-[#334155] p-3 rounded-[20px] text-center">
            <p className="text-[10px] font-bold text-[#cbd5e1] mb-1">이동 중</p>
            <h4 className="text-lg font-black text-[#f8fafc]">821</h4>
            <span className="text-[9px] text-[#cbd5e1] font-bold">EA</span>
          </div>
        </div>
      </div>

      {/* 하단: 품절/과잉/장기재고 SKU 바 */}
      <div className="space-y-3">
        <div className="flex items-center text-xs">
          <span className="w-24 font-bold text-[#f8fafc]">품절 SKU</span>
          <div className="flex-1 mx-3 bg-[#1e2638] border border-[#334155] h-2.5 rounded-full overflow-hidden">
            <div className="bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.5)] h-full rounded-full w-[8%]" />
          </div>
          <span className="font-extrabold text-[#f8fafc] w-6 text-right">13</span>
        </div>

        <div className="flex items-center text-xs">
          <span className="w-24 font-bold text-[#f8fafc]">과잉재고 SKU</span>
          <div className="flex-1 mx-3 bg-[#1e2638] border border-[#334155] h-2.5 rounded-full overflow-hidden">
            <div className="bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.5)] h-full rounded-full w-[75%]" />
          </div>
          <span className="font-extrabold text-[#f8fafc] w-6 text-right">151</span>
        </div>

        <div className="flex items-center text-xs">
          <span className="w-24 font-bold text-[#f8fafc]">장기재고 SKU</span>
          <div className="flex-1 mx-3 bg-[#1e2638] border border-[#334155] h-2.5 rounded-full overflow-hidden">
            <div className="bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.5)] h-full rounded-full w-[25%]" />
          </div>
          <span className="font-extrabold text-[#f8fafc] w-6 text-right">26</span>
        </div>
      </div>
    </div>
  );
}