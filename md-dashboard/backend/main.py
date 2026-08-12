# 26.08.04 백엔드 구축 FastAPI 서버 실행 진입점 (Uvicorn 서버)
# 26.08.05 UI 수정으로 인한 백엔드 코드 수정

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import Base, engine
from app.api.v1.router import api_router

# Azure SQL DB에 정의된 모든 모델 테이블 자동 생성 (없을 경우)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url="/docs",      # Swagger UI 주소 명시
    redoc_url="/redoc"     # ReDoc 주소 명시
)

# CORS 허용 도메인 목록 정의 (로컬 + Azure 프론트엔드 URL)
# CORS 허용 도메인 목록
origins = [
    "http://localhost:3000",
    "https://team2-next-js-front-fnbbd8aqchdraudv.koreacentral-01.azurewebsites.net",
    "https://team2-next-js-front-fnbbd8aqchdraudv.koreacentral-01.azurewebsites.net/", # 끝에 슬래시 포함 버전 추가
]

# settings.CORS_ORIGINS에 설정값이 있는 경우 함께 추가
if hasattr(settings, "CORS_ORIGINS") and settings.CORS_ORIGINS:
    for origin in settings.CORS_ORIGINS:
        origins.append(str(origin))

# CORS 설정 적용
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Content-Disposition"],
)

# API v1 라우터 등록 (/api/v1)
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/")
def root():
    return {"message": "Fashion MD Dashboard API Server is running!"}