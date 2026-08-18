'use client';

import React from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { DisplayCurrency } from '../dashboard/FilterBar';

export type SalesTrendUnit = 'week' | 'month' | 'year';

export interface SalesTrendPoint {
  label: string;
  period_start: string;
  period_days: number;
  current_net_sales: number;
  current_gross_sales: number;
  previous_net_sales: number;
  previous_gross_sales: number;
  two_year_net_sales: number;
  two_year_gross_sales: number;
}

export interface SalesTrendData {
  current_label: string;
  previous_label: string;
  two_year_label: string;
  points: SalesTrendPoint[];
}

interface TooltipPayloadItem {
  dataKey?: string;
  payload?: SalesTrendPoint;
}

/* 다크 모드용 시리즈 설정 (메인은 형광 민트, 과거 비교군은 보조 회색/파란색 설정) */
const series = [
  { netKey: 'current_net_sales', grossKey: 'current_gross_sales', labelKey: 'current_label', opacity: 1, width: 3, dash: '', color: '#10b981' },
  { netKey: 'previous_net_sales', grossKey: 'previous_gross_sales', labelKey: 'previous_label', opacity: 0.7, width: 1.8, dash: '8 5', color: '#60a5fa' },
  { netKey: 'two_year_net_sales', grossKey: 'two_year_gross_sales', labelKey: 'two_year_label', opacity: 0.5, width: 1.4, dash: '3 4', color: '#94a3b8' },
] as const;

type SeriesKey = (typeof series)[number]['netKey'];

function formatMoney(value: number, currency: DisplayCurrency, exchangeRate: number) {
  if (currency === 'USD') {
    return `$${(value / exchangeRate).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  }
  return `${Math.round(value).toLocaleString()}원`;
}

function formatAxisValue(value: number, currency: DisplayCurrency, exchangeRate: number) {
  const converted = currency === 'USD' ? value / exchangeRate : value;
  if (Math.abs(converted) >= 100000000) return `${(converted / 100000000).toFixed(1)}억`;
  if (Math.abs(converted) >= 10000) return `${(converted / 10000).toFixed(0)}만`;
  return converted.toLocaleString('ko-KR', { maximumFractionDigits: 0 });
}

/* 툴팁 다크모드 및 고가시성 텍스트 반영 */
function SalesTooltip({
  active,
  payload,
  chartData,
  goalAmount,
  currency,
  exchangeRate,
  visibleSeries,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  chartData: SalesTrendData;
  goalAmount: number;
  currency: DisplayCurrency;
  exchangeRate: number;
  visibleSeries: SeriesKey[];
}) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;

  const totalDays = chartData.points.reduce((sum, item) => sum + item.period_days, 0);
  const pointGoal = totalDays > 0 ? goalAmount * (point.period_days / totalDays) : 0;

  return (
    <div className="min-w-56 rounded-2xl border border-[#334155] bg-[#1e2638] p-4 shadow-2xl backdrop-blur-md">
      <p className="mb-3 text-xs font-extrabold text-[#f8fafc]">{point.label}</p>
      <div className="space-y-3">
        {series.filter((item) => visibleSeries.includes(item.netKey)).map((item) => {
          const netSales = Number(point[item.netKey] ?? 0);
          const grossSales = Number(point[item.grossKey] ?? 0);
          return (
            <div key={item.netKey} style={{ opacity: item.opacity }}>
              <p className="text-[10px] font-bold text-[#cbd5e1]">{chartData[item.labelKey]}</p>
              <p className="text-sm font-black text-[#10b981]">순매출 {formatMoney(netSales, currency, exchangeRate)}</p>
              <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] font-semibold text-[#94a3b8]">
                <span>총매출 {formatMoney(grossSales, currency, exchangeRate)}</span>
                <span>목표매출 {formatMoney(pointGoal, currency, exchangeRate)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function SalesTrendChart({
  data,
  unit,
  onUnitChange,
  goalAmount,
  currency,
  exchangeRate,
}: {
  data: SalesTrendData | null;
  unit: SalesTrendUnit;
  onUnitChange: (unit: SalesTrendUnit) => void;
  goalAmount: number;
  currency: DisplayCurrency;
  exchangeRate: number;
}) {
  const hasData = Boolean(data?.points.length);
  const [visibleSeries, setVisibleSeries] = React.useState<SeriesKey[]>(series.map((item) => item.netKey));
  const toggleSeries = (key: SeriesKey) => {
    setVisibleSeries((current) => (
      current.includes(key)
        ? current.length === 1 ? current : current.filter((item) => item !== key)
        : [...current, key]
    ));
  };

  return (
    /* 1. 배경보다 확실히 밝은 다크 카드 배경 적용 */
    <div className="flex min-h-[430px] h-full flex-col justify-between rounded-[24px] border border-[#2d3748] bg-[#131822] p-6 shadow-xl">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          {/* 2. 주 텍스트 화이트/보조 텍스트 연회색 가시성 대폭 상향 */}
          <h3 className="text-base font-extrabold text-[#f8fafc]">순매출 추이</h3>
          <p className="mt-0.5 text-xs text-[#cbd5e1]">총매출에서 클레임 금액을 제외한 순매출 비교</p>
        </div>
        <div className="flex items-start gap-4">
          <span className="rounded-full border border-[#334155] bg-[#1e2638] px-3 py-1 text-[11px] font-bold text-[#cbd5e1]">
            Y축 단위: {currency === 'KRW' ? '원' : '달러'}
          </span>
          {data && (
            <div className="flex items-start gap-3" role="group" aria-label="순매출 비교 기간 표시">
              <span className="pt-0.5 text-[11px] font-extrabold text-[#e2e8f0]">표시 기간</span>
              <div className="flex flex-col gap-1.5">
                {series.map((item) => {
                  const selected = visibleSeries.includes(item.netKey);
                  return (
                    <button
                      key={item.netKey}
                      type="button"
                      role="checkbox"
                      aria-checked={selected}
                      onClick={() => toggleSeries(item.netKey)}
                      className={`flex cursor-pointer items-center justify-end gap-2 text-[11px] font-bold transition ${selected ? 'text-[#f8fafc]' : 'text-[#64748b]'}`}
                      style={{ opacity: selected ? 1 : 0.5 }}
                    >
                      <span>{data[item.labelKey]}</span>
                      <span className="grid h-3.5 w-3.5 place-items-center rounded-full border border-[#475569]" aria-hidden="true">
                        {selected && <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color }} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. 단위 선택 버튼 다크 스타일 전환 */}
      <div className="mb-4 flex flex-wrap items-center justify-start gap-2" aria-label="순매출 집계 단위">
        {(
          [
            ['week', '1주일'],
            ['month', '한달'],
            ['year', '1년'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={unit === value}
            onClick={() => onUnitChange(value)}
            className={`min-w-16 rounded-[10px] px-3.5 py-1.5 text-xs font-bold transition-all ${
              unit === value
                ? 'bg-[#10b981] text-white shadow-md'
                : 'bg-[#1e2638] text-[#cbd5e1] border border-[#334155] hover:bg-[#2d3748] hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 4. 그래프 X, Y 축 색상 및 형광 그린 라인 적용 */}
      <div className="h-[290px] w-full">
        {hasData && data ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.points} margin={{ top: 12, right: 14, left: 8, bottom: 0 }}>
              <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: '#334155' }} tick={{ fill: '#e2e8f0', fontSize: 11 }} />
              <YAxis
                width={64}
                tickLine={false}
                axisLine={{ stroke: '#334155' }}
                tick={{ fill: '#e2e8f0', fontSize: 11 }}
                tickFormatter={(value: number) => formatAxisValue(value, currency, exchangeRate)}
              />
              <Tooltip
                cursor={{ stroke: '#10b981', strokeOpacity: 0.3 }}
                content={<SalesTooltip chartData={data} goalAmount={goalAmount} currency={currency} exchangeRate={exchangeRate} visibleSeries={visibleSeries} />}
              />
              {series.filter((item) => visibleSeries.includes(item.netKey)).map((item) => (
                <Line
                  key={item.netKey}
                  type="monotone"
                  dataKey={item.netKey}
                  stroke={item.color}
                  strokeOpacity={item.opacity}
                  strokeWidth={item.width}
                  strokeDasharray={item.dash || undefined}
                  connectNulls
                  dot={{ r: 4, fill: item.color, fillOpacity: 1, stroke: '#ffffff', strokeWidth: 1.5 }}
                  activeDot={{ r: 7, fill: '#34d399', stroke: '#ffffff', strokeWidth: 2 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-2xl border border-dashed border-[#334155] bg-[#1e2638]/50 text-sm font-medium text-[#cbd5e1]">
            조회된 매출 데이터가 없습니다.
          </div>
        )}
      </div>
    </div>
  );
}