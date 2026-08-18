// 26.08.05 UI 변경으로 인한 파일 추가 HUB별 재고 관리 컴포넌트

'use client';

import React, { useState, useEffect } from 'react';
import {
  getHubInventory,
  HubCardData,
  getHubInventoryMatrix,
  ProductHubRow,
  getHubTransferRecommendation,
  TransferRecommendation,
} from '@/services/dashboardApi';

export default function HubInventory() {
  const [selectedHub, setSelectedHub] = useState(0);
  const [hubs, setHubs] = useState<HubCardData[]>([]);
  const [matrixRows, setMatrixRows] = useState<ProductHubRow[]>([]);
  const [transfers, setTransfers] = useState<TransferRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([getHubInventory(), getHubInventoryMatrix(), getHubTransferRecommendation()])
      .then(([hubData, matrixData, transferData]) => {
        setHubs(hubData.hubs);
        setMatrixRows(matrixData.rows);
        setTransfers(transferData.transfers);
      })
      .catch(() => setError('HUB별 재고 데이터를 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, []);

  const maxSpeed = hubs.length ? Math.max(...hubs.map((h) => h.speed_per_day)) : 1;
  const maxWos = hubs.length ? Math.max(...hubs.map((h) => h.wos)) : 1;

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-sm font-medium text-[#cbd5e1]">
        불러오는 중...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/40 bg-red-500/20 px-4 py-3 text-xs text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6 text-[#f8fafc]">
      {/* 1. 상단 타이틀 및 액션 버튼 */}
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-[#f8fafc]">HUB별 제품 재고 관리</h2>
          <p className="mt-1 text-xs text-[#cbd5e1]">
            세 HUB의 재고량, 판매 속도, WOS와 위험 상태를 비교하고 HUB 이동 가능성을 검토합니다.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-2xl border border-[#334155] bg-[#1e2638] px-3.5 py-2 text-xs font-semibold text-[#cbd5e1] shadow-sm">
            목표재고 4주
          </span>
          <button
            onClick={() => document.getElementById('transferSection')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-2xl border border-[#334155] bg-[#10b981] px-4 py-2 text-xs font-extrabold text-[#000000] transition shadow-[0_0_12px_rgba(16,185,129,0.35)] hover:bg-[#059669] hover:text-[#ffffff]"
          >
            이동 요청 보기
          </button>
        </div>
      </div>

      {/* 2. HUB 카드 3종 */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {hubs.map((hub, idx) => (
          <div
            key={hub.hub_id}
            onClick={() => setSelectedHub(idx)}
            className={`cursor-pointer rounded-[24px] border p-5 transition shadow-xl ${
              selectedHub === idx
                ? 'border-[#10b981] bg-[#1a2332] ring-2 ring-[#10b981]/40'
                : 'border-[#2d3748] bg-[#131822] hover:border-[#334155] hover:bg-[#18202e]'
            }`}
          >
            <div className="text-[11px] font-bold text-[#94a3b8]">{hub.hub_id}</div>
            <div className="mt-1 text-xl font-extrabold text-[#f8fafc]">{hub.hub_name}</div>
            <div className="mt-1 text-xs font-semibold text-[#cbd5e1]">
              가용재고 <span className="font-extrabold text-[#ffffff]">{hub.available.toLocaleString()} EA</span> · WOS{' '}
              <span className="font-extrabold text-[#10b981]">{hub.wos}주</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-[#334155] bg-[#1e2638] p-2 text-center">
                <span className="block text-[10px] font-bold text-[#cbd5e1]">예약</span>
                <b className="text-xs font-black text-[#f8fafc]">{hub.reserved}</b>
              </div>
              <div className="rounded-xl border border-[#334155] bg-[#1e2638] p-2 text-center">
                <span className="block text-[10px] font-bold text-[#cbd5e1]">이동 중</span>
                <b className="text-xs font-black text-[#38bdf8]">{hub.in_transit}</b>
              </div>
              <div className="rounded-xl border border-[#334155] bg-[#1e2638] p-2 text-center">
                <span className="block text-[10px] font-bold text-[#cbd5e1]">입고 예정</span>
                <b className="text-xs font-black text-[#f8fafc]">{hub.incoming}</b>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. 소진 속도 & WOS 비교 그래프 */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* HUB별 소진 속도 */}
        <div className="rounded-[24px] border border-[#2d3748] bg-[#131822] p-6 shadow-xl">
          <h3 className="text-base font-extrabold text-[#f8fafc]">HUB별 소진 속도</h3>
          <p className="mb-4 text-[11px] text-[#cbd5e1]">최근 28일 순판매량 기준 EA/일</p>
          <div className="space-y-4">
            {hubs.map((hub) => (
              <div key={hub.hub_id} className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <span className="text-xs font-bold text-[#f8fafc]">{hub.hub_name}</span>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full border border-[#334155] bg-[#1e2638]">
                    <div
                      className="h-full rounded-full bg-[#10b981] shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-500"
                      style={{ width: `${Math.min(100, Math.max(0, (hub.speed_per_day / maxSpeed) * 100))}%` }}
                    />
                  </div>
                </div>
                <strong className="text-xs font-extrabold text-[#10b981]">
                  {hub.speed_per_day.toFixed(1)} EA/일
                </strong>
              </div>
            ))}
          </div>
        </div>

        {/* WOS 비교 */}
        <div className="rounded-[24px] border border-[#2d3748] bg-[#131822] p-6 shadow-xl">
          <h3 className="text-base font-extrabold text-[#f8fafc]">WOS 비교</h3>
          <p className="mb-4 text-[11px] text-[#cbd5e1]">4주 부족·12주 과잉 기준</p>
          <div className="space-y-4">
            {hubs.map((hub) => (
              <div key={hub.hub_id} className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <span className="text-xs font-bold text-[#f8fafc]">{hub.hub_name}</span>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full border border-[#334155] bg-[#1e2638]">
                    <div
                      className="h-full rounded-full bg-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,0.5)] transition-all duration-500"
                      style={{ width: `${Math.min(100, Math.max(0, (hub.wos / maxWos) * 100))}%` }}
                    />
                  </div>
                </div>
                <strong className="text-xs font-extrabold text-[#38bdf8]">{hub.wos}주</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. HUB 재고 균형 매트릭스 */}
      <div className="rounded-[24px] border border-[#2d3748] bg-[#131822] p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-[#f8fafc]">HUB 재고 균형 매트릭스</h3>
            <p className="text-[11px] text-[#cbd5e1]">동일 SKU의 HUB별 가용재고와 이동 후보</p>
          </div>
          <span className="rounded-full border border-[#334155] bg-[#1e2638] px-3 py-1 text-[10px] font-extrabold text-[#38bdf8]">
            WOS 차이 큰 순
          </span>
        </div>
        <div className="grid grid-cols-4 items-center gap-2 text-center">
          <div className="p-2 text-left text-[11px] font-bold text-[#cbd5e1]">SKU</div>
          {hubs.map((h) => (
            <div key={h.hub_id} className="p-2 text-[11px] font-bold text-[#cbd5e1]">
              {h.hub_name}
            </div>
          ))}
          {matrixRows.map((row, ri) => (
            <React.Fragment key={ri}>
              <div className="p-2 text-left text-xs font-extrabold text-[#f8fafc]">
                {row.product_name}
              </div>
              {row.cells.map((cell, ci) => (
                <div
                  key={ci}
                  className="rounded-xl border border-[#334155] bg-[#1e2638] p-3 text-xs text-[#f8fafc] shadow-sm transition hover:border-[#10b981]"
                >
                  <span className="font-extrabold text-white">{cell.available} EA</span>
                  <br />
                  <span className="text-[10px] font-bold text-[#38bdf8]">WOS {cell.wos}</span>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 5. 권장 이동 및 진행 상태 테이블 */}
      <div id="transferSection" className="rounded-[24px] border border-[#2d3748] bg-[#131822] p-6 shadow-xl">
        <h3 className="text-base font-extrabold text-[#f8fafc]">권장 이동 및 진행 상태</h3>
        <p className="mb-4 text-[11px] text-[#cbd5e1]">이동 전·후 WOS 비교</p>
        <div className="overflow-x-auto rounded-2xl border border-[#2d3748]">
          <table className="min-w-[700px] w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#2d3748] bg-[#1e2638] text-[10px] font-extrabold text-[#cbd5e1]">
                <th className="p-3">상품</th>
                <th className="p-3">출발 HUB</th>
                <th className="p-3">도착 HUB</th>
                <th className="p-3">권장 수량</th>
                <th className="p-3">출발 WOS 전→후</th>
                <th className="p-3">도착 WOS 전→후</th>
                <th className="p-3">상태</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2d3748]/60 text-xs text-[#f8fafc]">
              {transfers.map((t, idx) => (
                <tr key={idx} className="transition hover:bg-[#1e2638]/60">
                  <td className="p-3 font-bold text-white">{t.product_name}</td>
                  <td className="p-3 text-[#cbd5e1]">{t.from_hub}</td>
                  <td className="p-3 text-[#cbd5e1]">{t.to_hub}</td>
                  <td className="p-3 font-extrabold text-[#10b981]">{t.qty} EA</td>
                  <td className="p-3 font-semibold text-[#e2e8f0]">
                    {t.before_from} → {t.after_from}
                  </td>
                  <td className="p-3 font-semibold text-[#e2e8f0]">
                    {t.before_to} → {t.after_to}
                  </td>
                  <td className="p-3">
                    {/* 글씨가 잘 보이도록 고대비 다크 아쿠아 배지 적용 */}
                    <span className="inline-block rounded-md border border-blue-500/40 bg-blue-500/20 px-2.5 py-1 text-[10px] font-extrabold text-blue-400">
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}