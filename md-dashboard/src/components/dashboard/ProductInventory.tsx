// 26.08.05 UI 변경으로 인한 파일 추가 상품별 재고 관리 컴포넌트
// 안전재고 설정 모달 팝업 상태 및 변경 기능이 추가

'use client';

import React, { useState, useEffect } from 'react';
import {
  getProductInventory, getProductFilterOptions,
  ProductSkuRow, ProductFilterOptionsData,
} from '@/services/dashboardApi';

export default function ProductInventory() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('전체');
  const [categoryLargeFilter, setCategoryLargeFilter] = useState('');
  const [categoryMiddleFilter, setCategoryMiddleFilter] = useState('');
  const [skuFilter, setSkuFilter] = useState('');

  const [filterOptions, setFilterOptions] = useState<ProductFilterOptionsData | null>(null);
  const [products, setProducts] = useState<ProductSkuRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 안전재고 설정 모달 상태
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [serviceLevel, setServiceLevel] = useState('95');
  const [leadTimeFactor, setLeadTimeFactor] = useState('1.5');

  // 대/중분류 바뀔 때마다 필터 옵션(중분류·SKU 목록) 갱신
  useEffect(() => {
    getProductFilterOptions({
      category_large: categoryLargeFilter || undefined,
      category_middle: categoryMiddleFilter || undefined,
    })
      .then(setFilterOptions)
      .catch(() => setFilterOptions(null));
  }, [categoryLargeFilter, categoryMiddleFilter]);

  // 대분류 바뀌면 중분류·SKU 선택 초기화
  const handleCategoryLargeChange = (value: string) => {
    setCategoryLargeFilter(value);
    setCategoryMiddleFilter('');
    setSkuFilter('');
  };

  // 필터 또는 안전재고 산출 기준 바뀔 때마다 상품 목록 재조회
  useEffect(() => {
    setLoading(true);
    getProductInventory({
      category_large: categoryLargeFilter || undefined,
      category_middle: categoryMiddleFilter || undefined,
      sku_id: skuFilter || undefined,
      risk_status: statusFilter !== '전체' ? statusFilter : undefined,
      service_level: Number(serviceLevel),
      leadtime_factor: Number(leadTimeFactor),
    })
      .then((data) => {
        setProducts(data.products);
        setSelectedIdx(0);
      })
      .catch(() => setError('상품별 재고 데이터를 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, [categoryLargeFilter, categoryMiddleFilter, skuFilter, statusFilter, serviceLevel, leadTimeFactor]);

  const filtered = products.filter(p => {
    const term = search.toLowerCase();
    return !term || (p.product_name + p.sku_id).toLowerCase().includes(term);
  });

  const p = filtered[selectedIdx] || filtered[0];

  // 위험 상태별 고대비 다크 배지 스타일
  const renderRiskBadge = (status: string) => {
    switch (status) {
      case '과잉재고':
      case '과잉':
        return (
          <span className="inline-block rounded-md border border-amber-500/40 bg-amber-500/20 px-2.5 py-1 text-[10px] font-extrabold text-amber-300">
            과잉재고
          </span>
        );
      case '품절 임박':
      case '품절':
      case '품절위험':
        return (
          <span className="inline-block rounded-md border border-red-500/40 bg-red-500/20 px-2.5 py-1 text-[10px] font-extrabold text-red-400">
            {status}
          </span>
        );
      case '장기재고':
        return (
          <span className="inline-block rounded-md border border-blue-500/40 bg-blue-500/20 px-2.5 py-1 text-[10px] font-extrabold text-blue-400">
            장기재고
          </span>
        );
      case '정상':
      default:
        return (
          <span className="inline-block rounded-md border border-emerald-500/40 bg-emerald-500/20 px-2.5 py-1 text-[10px] font-extrabold text-emerald-400">
            정상
          </span>
        );
    }
  };

  return (
    <div className="relative space-y-5 text-[#f8fafc]">
      {/* 상단 제목 및 우측 버튼 영역 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#f8fafc]">상품별 제품 재고 관리</h2>
          <p className="text-xs text-[#cbd5e1] mt-1">상품·SKU·옵션별 판매 속도, 안전재고, WOS, 클레임과 공급 조건을 확인합니다.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-[#1e2638] border border-[#334155] px-4 py-2.5 rounded-2xl text-xs font-bold text-[#10b981] shadow-sm">
            안전재고 서비스 수준 {serviceLevel}%
          </span>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[#10b981] hover:bg-[#059669] border border-[#10b981] px-4 py-2.5 rounded-2xl text-xs font-extrabold text-black shadow-md transition cursor-pointer"
          >
            안전재고 설정
          </button>
        </div>
      </div>

      {/* 필터 영역 */}
      <div className="bg-[#131822] border border-[#2d3748] p-5 rounded-[28px] shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-[#cbd5e1] mb-1.5">상품 검색</label>
            <input 
              type="text" 
              placeholder="상품명 또는 SKU" 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-[#1e2638] border border-[#334155] rounded-2xl px-4 py-2.5 text-xs text-[#f8fafc] placeholder-[#94a3b8] outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#cbd5e1] mb-1.5">위험 상태</label>
            <select 
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full bg-[#1e2638] border border-[#334155] rounded-2xl px-4 py-2.5 text-xs text-[#f8fafc] outline-none cursor-pointer"
            >
              <option>전체</option>
              <option>품절 임박</option>
              <option>과잉재고</option>
              <option>장기재고</option>
              <option>정상</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#cbd5e1] mb-1.5">대분류</label>
            <select 
              value={categoryLargeFilter}
              onChange={e => handleCategoryLargeChange(e.target.value)}
              className="w-full bg-[#1e2638] border border-[#334155] rounded-2xl px-4 py-2.5 text-xs text-[#f8fafc] outline-none cursor-pointer"
            >
              <option value="">전체</option>
              {filterOptions?.category_large.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#cbd5e1] mb-1.5">중분류</label>
            <select 
              value={categoryMiddleFilter}
              onChange={e => { setCategoryMiddleFilter(e.target.value); setSkuFilter(''); }}
              className="w-full bg-[#1e2638] border border-[#334155] rounded-2xl px-4 py-2.5 text-xs text-[#f8fafc] outline-none cursor-pointer"
            >
              <option value="">전체</option>
              {filterOptions?.category_middle.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-[#cbd5e1] mb-1.5">SKU</label>
            <select 
              value={skuFilter}
              onChange={e => setSkuFilter(e.target.value)}
              className="w-full bg-[#1e2638] border border-[#334155] rounded-2xl px-4 py-2.5 text-xs text-[#f8fafc] outline-none cursor-pointer"
            >
              <option value="">전체</option>
              {filterOptions?.skus.map((s) => (
                <option key={s.sku_id} value={s.sku_id}>
                  {s.sku_id} · {s.color_name} · {s.size_code}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 상품·SKU 목록 */}
      <div className="bg-[#131822] border border-[#2d3748] p-6 rounded-[28px] shadow-xl space-y-3">
        <div>
          <h3 className="text-base font-extrabold text-[#f8fafc]">상품·SKU 목록</h3>
          <p className="text-[11px] text-[#cbd5e1] mt-0.5">행을 선택하면 하단 상세 지표가 갱신됩니다.</p>
        </div>

        <div className="space-y-2 mt-3">
          {loading && (
            <div className="text-center text-xs text-[#cbd5e1] py-8">불러오는 중...</div>
          )}
          {!loading && error && (
            <div className="text-center text-xs text-red-400 py-8">{error}</div>
          )}
          {!loading && !error && filtered.map((item, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <div
                key={item.sku_id}
                onClick={() => setSelectedIdx(idx)}
                className={`grid grid-cols-8 gap-4 items-center p-4 rounded-2xl cursor-pointer transition text-xs ${
                  isSelected 
                    ? 'bg-[#1a2332] border border-[#10b981] ring-1 ring-[#10b981]/50 shadow-md' 
                    : 'bg-[#1e2638] hover:bg-[#253047] border border-[#334155]'
                }`}
              >
                <div className="col-span-2">
                  <div className="font-extrabold text-white text-sm">{item.product_name}</div>
                  <div className="text-[11px] text-[#cbd5e1] mt-0.5">{item.sku_id} · {item.color_name} · {item.size_code}</div>
                </div>
                <div><span className="text-[10px] text-[#cbd5e1] block mb-0.5">가용</span><strong className="text-sm font-black text-white">{item.available}</strong> EA</div>
                <div><span className="text-[10px] text-[#cbd5e1] block mb-0.5">안전</span><strong className="text-sm font-black text-white">{item.safety_stock}</strong> EA</div>
                <div><span className="text-[10px] text-[#cbd5e1] block mb-0.5">WOS</span><strong className="text-sm font-black text-[#38bdf8]">{item.wos}</strong></div>
                <div><span className="text-[10px] text-[#cbd5e1] block mb-0.5">판매율</span><strong className="text-sm font-black text-white">{item.sell_through}%</strong></div>
                <div><span className="text-[10px] text-[#cbd5e1] block mb-0.5">클레임</span><strong className="text-sm font-black text-[#f87171]">{item.claim_rate}%</strong></div>
                <div className="flex justify-end">
                  {renderRiskBadge(item.risk_status)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 상세 지표 */}
      {p && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#131822] border border-[#2d3748] p-6 rounded-[28px] shadow-xl">
            <h3 className="text-base font-extrabold text-[#f8fafc]">{p.product_name} 상세</h3>
            <p className="text-[11px] text-[#cbd5e1] mt-0.5 mb-4">현재고·안전재고·판매속도</p>
            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#334155]">
                <span className="block text-[10px] text-[#cbd5e1] mb-1 font-bold">가용재고</span>
                <span className="text-lg font-black text-white">{p.available}</span> <span className="text-xs text-[#cbd5e1]">EA</span>
              </div>
              <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#334155]">
                <span className="block text-[10px] text-[#cbd5e1] mb-1 font-bold">안전재고</span>
                <span className="text-lg font-black text-white">{p.safety_stock}</span> <span className="text-xs text-[#cbd5e1]">EA</span>
              </div>
              <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#334155]">
                <span className="block text-[10px] text-[#cbd5e1] mb-1 font-bold">WOS</span>
                <span className="text-lg font-black text-[#38bdf8]">{p.wos}</span> <span className="text-xs text-[#cbd5e1]">주</span>
              </div>
              <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#334155]">
                <span className="block text-[10px] text-[#cbd5e1] mb-1 font-bold">판매율</span>
                <span className="text-lg font-black text-white">{p.sell_through}</span> <span className="text-xs text-[#cbd5e1]">%</span>
              </div>
            </div>
          </div>

          <div className="bg-[#131822] border border-[#2d3748] p-6 rounded-[28px] shadow-xl">
            <h3 className="text-base font-extrabold text-[#f8fafc]">공급 조건</h3>
            <p className="text-[11px] text-[#cbd5e1] mt-0.5 mb-4">입고 예정량·MOQ·리드타임</p>
            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#334155]">
                <span className="block text-[10px] text-[#cbd5e1] mb-1 font-bold">입고 예정량</span>
                <span className="text-lg font-black text-white">{p.incoming}</span> <span className="text-xs text-[#cbd5e1]">EA</span>
              </div>
              <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#334155]">
                <span className="block text-[10px] text-[#cbd5e1] mb-1 font-bold">MOQ</span>
                <span className="text-lg font-black text-white">{p.moq}</span> <span className="text-xs text-[#cbd5e1]">EA</span>
              </div>
              <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#334155]">
                <span className="block text-[10px] text-[#cbd5e1] mb-1 font-bold">리드타임</span>
                <span className="text-lg font-black text-white">{p.lead_time}</span> <span className="text-xs text-[#cbd5e1]">일</span>
              </div>
              <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#334155]">
                <span className="block text-[10px] text-[#cbd5e1] mb-1 font-bold">클레임률</span>
                <span className="text-lg font-black text-[#f87171]">{p.claim_rate}</span> <span className="text-xs text-[#cbd5e1]">%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 안전재고 설정 모달 팝업 */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
          <div className="bg-[#131822] border border-[#2d3748] rounded-[32px] p-6 w-full max-w-md shadow-2xl space-y-5">
            <div>
              <h3 className="text-lg font-extrabold text-[#f8fafc]">안전재고 산출 기준 설정</h3>
              <p className="text-xs text-[#cbd5e1] mt-1">목표 서비스 수준 및 리드타임 안전 계수를 변경합니다.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#f8fafc] mb-2">목표 서비스 수준 (Service Level)</label>
                <div className="grid grid-cols-3 gap-2">
                  {['90', '95', '99'].map(lvl => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setServiceLevel(lvl)}
                      className={`py-2 rounded-xl text-xs font-bold transition ${
                        serviceLevel === lvl 
                          ? 'bg-[#10b981] text-black shadow-md' 
                          : 'bg-[#1e2638] border border-[#334155] text-[#cbd5e1] hover:text-white'
                      }`}
                    >
                      {lvl}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#f8fafc] mb-1">리드타임 변동 가중치</label>
                <input 
                  type="number" 
                  step="0.1" 
                  value={leadTimeFactor}
                  onChange={e => setLeadTimeFactor(e.target.value)}
                  className="w-full bg-[#1e2638] border border-[#334155] rounded-2xl px-4 py-2.5 text-xs text-[#f8fafc] outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 bg-[#1e2638] hover:bg-[#28334a] border border-[#334155] rounded-2xl text-xs font-bold text-[#cbd5e1] transition"
              >
                취소
              </button>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 bg-[#10b981] hover:bg-[#059669] rounded-2xl text-xs font-extrabold text-black shadow-md transition"
              >
                적용하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}