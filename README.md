<!-- 2026-12-07(월) [GitHub에서 1차 프로젝트를 소개하려고] 2차 프로젝트 README와 같은 구성으로 README 재작성, 포트폴리오 PDF와 영상 포함 PPTX, 화면과 다이어그램 추가 -->
<div align="center">

# [Azure를 활용한 실시간 데이터 기반 재고 예측 관리 서비스](https://github.com/c-m1ne/Microsoft-DataSchool-1st-Project)

**ZERO · 재고 판단을 숫자로 돕는 대시보드**

Microsoft Data School 5기 2팀 · 2026.07.30 – 08.12

[포트폴리오 보기 (PDF)](docs/ZERO_포트폴리오_최민.pdf)

[포트폴리오 다운로드 (PPTX, 시연 영상 포함)](docs/ZERO_포트폴리오_영상포함_최민.pptx?raw=true)

<sub>GitHub와 PDF에서는 시연 영상을 재생할 수 없어요. 영상은 PPTX를 내려받아 슬라이드 쇼로 확인해 주세요.</sub>

<img src="docs/assets/demo.gif" alt="ZERO 대시보드 시연, 매출 현황에서 HUB별 재고, 상품별 재고, 예측, AI 리포트까지 이어지는 모습" width="720">

<sub><a href="docs/assets/demo.mp4">전체 시연 영상 보기 (MP4)</a></sub>

</div>

MD, 상품·재고관리, 경영 담당이 같은 재고를 보면서도 서로 다른 질문을 합니다. 이 상품을 더 주문해도 되는지, 곧 품절되거나 남을지, 쌓인 재고 중 얼마가 매출이 되고 얼마가 비용으로 남는지입니다.<br>
세 질문 모두 감이 아니라 데이터로 판단할 수 있느냐로 모였고, 재고를 조회하는 데서 멈추지 않고 예측하고 발주 판단까지 돕는 서비스를 목표로 잡았습니다.<br>
매출 현황, HUB별 재고, 상품별 재고, 예측, AI 리포트를 한 흐름으로 묶었고, AI 리포트의 숫자는 DB에서 직접 가져오고 정책 설명만 문서 검색(RAG)으로 가져옵니다.

## 팀과 역할

6명이 함께 진행했습니다.

| 이름 | 역할 | 맡은 일 |
|---|---|---|
| 양지영 | Team Lead | 서비스·UI 기획 |
| 김이레 | ML | 수요예측 모델 |
| 박형준 | DB · Cloud | DB와 클라우드 파이프라인 |
| 이지훈 | Data · ML | 데이터와 ML 연동 |
| 이나경 | RAG · 서비스 기획 | 서비스 기획, 기간 파싱 조건과 엑셀 다운로드 연동(최민과 함께) |
| 최민 | Backend · RAG · 화면 | Next.js 대시보드 화면, FastAPI 서버, Azure AI Search·OpenAI 기반 AI 리포트(RAG), 기술조사서·요구사항 조사서·기획서 |

## UI 프리뷰

매출 현황에서 시작해 HUB와 상품 재고, 예측, AI 리포트까지 이어지는 화면입니다. 모두 가상 판매 데이터입니다.

<table>
<tr>
<td colspan="2" align="center"><img src="docs/assets/screens/status.jpg" alt="매출 현황 화면, 목표 달성률과 기간, 시즌, 상품 조건"><br><sub><b>매출 현황</b><br>목표 달성률을 맨 위에, 기간·시즌·상품 조건을 그 아래에 두었습니다.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/assets/screens/sales.jpg" alt="주문 지표와 매출 추이, 판매 효율"><br><sub><b>매출 추이</b><br>주문 지표 아래에 매출 추이와 판매 효율을 이어 붙였습니다.</sub></td>
<td width="50%"><img src="docs/assets/screens/risk.jpg" alt="카테고리별 매출과 재고 상태, 우선 확인 위험 SKU"><br><sub><b>위험 SKU</b><br>카테고리별 매출 옆에 재고 상태를 두고, 아래에 먼저 볼 SKU를 정리했습니다.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/assets/screens/hub.jpg" alt="HUB별 재고 화면, HUB 카드와 소진 속도, WOS 비교"><br><sub><b>HUB별 재고</b><br>HUB 카드를 고르면 소진 속도와 WOS를 비교해 볼 수 있습니다.</sub></td>
<td width="50%"><img src="docs/assets/screens/wos.jpg" alt="HUB 재고 균형 매트릭스와 권장 이동"><br><sub><b>권장 이동</b><br>HUB 재고 균형 매트릭스 아래에 권장 이동과 진행 상태를 붙였습니다.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/assets/screens/products.jpg" alt="상품별 재고 SKU 목록과 재고 상태 태그"><br><sub><b>상품별 재고</b><br>SKU마다 재고 상태 태그를 달아 목록에서 바로 구분되게 했습니다.</sub></td>
<td width="50%"><img src="docs/assets/screens/forecast.jpg" alt="예측 화면, 실제와 예측 판매 추이와 예상 기말재고 구성"><br><sub><b>예측</b><br>실제 판매와 예측을 한 선으로 잇고, 오른쪽에 예상 기말재고 구성을 두었습니다.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/assets/screens/forecast2.jpg" alt="다른 상품과 기간 조건의 예측 화면"><br><sub><b>조건 바꿔 보기</b><br>상품과 기간을 바꾸면 예측과 재고 구성이 다시 그려집니다.</sub></td>
<td width="50%"><img src="docs/assets/screens/aiinput.jpg" alt="AI 리포트 생성기 입력창"><br><sub><b>AI 리포트 요청</b><br>왼쪽 입력창에 기간과 요청을 적으면 리포트를 만듭니다.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/assets/screens/report.jpg" alt="AI 리포트 팝업 상단, KPI와 HUB별 재고 차트"><br><sub><b>AI 리포트 상단</b><br>KPI, HUB별 가용재고와 위험수량, 판매효율 지표를 먼저 보여줍니다.</sub></td>
<td width="50%"><img src="docs/assets/screens/report2.jpg" alt="AI 리포트 팝업 하단, MD 시사점"><br><sub><b>MD 시사점</b><br>실적 분석, 재고 리스크 진단, 부서별 제안 액션을 나누어 적고, 참고용이라는 문구를 달았습니다.</sub></td>
</tr>
<tr>
<td colspan="2" align="center"><img src="docs/assets/screens/excel.jpg" alt="AI 리포트를 내려받은 엑셀 화면"><br><sub><b>엑셀 다운로드</b><br>같은 리포트를 엑셀로 내려받아 바로 공유할 수 있습니다.</sub></td>
</tr>
</table>

## AI 리포트 (RAG)

![AI 리포트 RAG 파이프라인](docs/assets/rag-pipeline.png)

질문 하나가 리포트가 되는 흐름입니다. 의도, 기간, 데이터 범위를 먼저 거르고, 통과한 요청만 리포트를 만듭니다.

- 의도가 리포트인지, 기간이 분명한지, DB에 그 기간 데이터가 있는지 차례로 확인하고, 아니면 되묻습니다. “이번 달” 같은 표현은 날짜로 바꾸고, 바꿀 수 없으면 되묻고 끝냅니다.
- 정확한 숫자는 RAG가 아니라 DB를 직접 조회해서 가져옵니다. RAG는 그 숫자를 해석할 때 참고할 정책 설명만 맡습니다.
- DB 수치와 정책 문서를 함께 모아 프롬프트를 만들고, Azure OpenAI가 JSON 리포트를 만듭니다. 정책 문서 4건에서 상위 3건을 검색하고, temperature는 0.3, 응답은 JSON으로 고정했습니다.
- AI 리포트는 참고용이라고 화면에 적었고, 판단은 담당자가 합니다.

## 아키텍처

![ZERO 시스템 아키텍처](docs/assets/architecture.jpg)

- 데이터 수집, Azure SQL, 수요예측 모델은 팀원들이 만들었고, 저는 그 위의 화면(Next.js)과 서버(FastAPI), AI 리포트의 Azure AI Search·OpenAI 연동을 맡았습니다.
- 화면과 서버를 나눴습니다. Next.js 화면은 REST API로 FastAPI 서버를 부릅니다.
- 서버는 평소에 Azure SQL만 조회하고, “AI 리포트 작성” 요청이 들어올 때만 Azure OpenAI를 함께 호출합니다.
- 서버 코드는 라우팅(`api/v1`), DB 스키마(`models`), 데이터 검증(`schemas`), AI·분석 로직(`services`)으로 나눴습니다. AI 로직(`rag_service.py`, `forecasting.py`)은 독립 모듈이라 API 라우터를 건드리지 않고 고칠 수 있습니다.
- DB 접속 정보와 Azure OpenAI 키는 코드에 쓰지 않고 `.env`와 `core/config.py`로 관리합니다.

### 왜 이 기술인가

- **AI 코드 생성 툴 대신 직접 개발:** 구조 수정이 쌓이면 결합도가 높아져 고치기 어려워지는 기술 부채를 피하고, 요구사항이 자주 바뀔 것으로 보여 팀이 코드의 제어권을 갖는 쪽을 택했습니다.
- **Next.js:** 서버 사이드 렌더링으로 최신 재고·매출 데이터를 서버에서 가져오고, App Router로 서버 컴포넌트(데이터)와 클라이언트 컴포넌트(UI)의 경계를 나눴습니다. TypeScript 타입을 백엔드 스키마와 맞췄습니다.
- **FastAPI:** 비동기 처리를 기본으로 지원해 AI 응답을 기다리는 동안에도 다른 대시보드 요청을 막지 않고, 예측 모델과 재고 계산을 Python으로 직접 연동할 수 있습니다. Swagger UI로 API 명세가 자동으로 만들어집니다.

## 문제 해결

문제를 오류가 아닌 Test Case로 관리했습니다.

| TC | 문제 | 수정 |
|---|---|---|
| API 응답 실패 | 데이터 없음과 서버 연결 실패를 구분하지 못했습니다. | 두 상태를 화면에서 다르게 표시했습니다. |
| 매출 현황 조회 | HUB 한글값을 인식하지 못해 일부 데이터가 빠졌습니다. | 한글 HUB 값 처리 로직을 고쳤습니다. |
| 카테고리 필터 | 대카테고리를 골라도 무관한 중카테고리가 나왔습니다. | 대에서 중으로 이어지는 종속 필터로 바꿨습니다. |

## 폴더 구조

```text
.
├─ md-dashboard/
│  ├─ src/                       Next.js 화면
│  │  ├─ app/                    App Router 페이지, 레이아웃
│  │  ├─ components/             charts, dashboard, layout, tabs
│  │  ├─ services/               백엔드 API 통신
│  │  └─ types/                  TypeScript 타입 정의
│  └─ backend/                   FastAPI 서버
│     └─ app/
│        ├─ api/v1/              REST 엔드포인트
│        ├─ models/, schemas/    DB 스키마, 데이터 검증
│        ├─ services/            RAG, 수요예측, 엑셀, 기간 파싱
│        └─ core/                설정, DB 연결
├─ docs/                         포트폴리오 PDF·PPTX, README 화면
└─ .github/workflows/            Azure Web App 배포
```

## 실행 방법

Azure 리소스(Azure SQL, Azure OpenAI, Azure AI Search) 연동이 필요해 `.env` 설정이 있어야 정상 동작합니다.

**프론트엔드 (포트 3000)**

```bash
cd md-dashboard
npm install
npm run dev
```

**백엔드 (포트 8000)**

```bash
cd md-dashboard/backend
python -m venv .venv
.venv\Scripts\activate          # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

API 문서(Swagger)는 `http://localhost:8000/docs`에서 볼 수 있습니다.

**환경 변수 (`md-dashboard/backend/.env`)**

```env
# Azure SQL
DB_SERVER=<your_db_server>
DB_PORT=1433
DB_USER=<your_db_user>
DB_PASSWORD=<your_db_password>

# Azure OpenAI
AZURE_OPENAI_ENDPOINT=<your_openai_endpoint>
AZURE_OPENAI_KEY=<your_openai_key>
AZURE_DEPLOYMENT_NAME=<your_deployment_name>

# Azure AI Search
AZURE_AI_SEARCH_ENDPOINT=<your_search_endpoint>
AZURE_AI_SEARCH_API_KEY=<your_search_key>

# 로그인 역할 비밀번호
ROLE_CEO_PASSWORD=<ceo_password>
ROLE_MD_PASSWORD=<md_password>
ROLE_STOCK_PASSWORD=<stock_password>
```

배포된 서비스(Azure App Service)에서도 확인할 수 있습니다: [Team2-Next-js-front](https://team2-next-js-front-fnbbd8aqchdraudv.koreacentral-01.azurewebsites.net/)

## 아쉬운 점

- 정책 문서가 4건뿐이고, 운영 서비스의 검색은 키워드 일치입니다. 의미 검색은 로컬 환경에서만 동작합니다.
- 항상 상위 3건을 쓰고 같은 질문도 매번 새로 생성하며, 검색이 실패해도 알림 없이 진행되어 품질을 검증하는 체계가 없습니다.
- `ai.py`, `weather.py`, `products.py`는 남아 있지만 현재 라우트에 연결되지 않아 쓰이지 않습니다. 끝까지 정리하지 못했습니다.
- 실제 서비스 데이터를 구하지 못해 가상 판매 데이터로 만들었고, 실제 운영 환경에서 검증하지 못했습니다.
- 책임 있는 AI 6대 원칙 중 포용성은 이번 범위에서 직접 구현하지 못했고, 사용자 검증 단계의 과제로 남겼습니다.
