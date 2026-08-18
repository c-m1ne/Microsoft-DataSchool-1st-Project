# Tech Stack

# Cloud & AI
1. AZURE ML
2. AZURE OPEN AI
3. AZURE AI SEARCH
4. AZURE APP SERVICE

# Web Frameworks
1. NEXT.JS
2. FAST API

# Testing & Docs
1. SWAGGER UI

배포된 Azure App Service 환경과 로컬 개발 환경 중 선택하여 확인하실 수 있습니다.

1. 배포된 서비스 접속
- Azure App Service URL: https://team2-next-js-front-fnbbd8aqchdraudv.koreacentral-01.azurewebsites.net/ <br>

2. 로컬 개발 환경 실행
프론트엔드 (PORT :3000)<br>
cd md-dashboard<br>
npm run dev<br>

백엔드 (PORT :8000)
cd md-dashboard/backend<br>
.\.venv\Scripts\Activate.ps1<br>
uvicorn main:app --reload<br>

> ⚠️ 구동 전 필수 사항  <br>
> 본 프로젝트는 Azure 클라우드 리소스 연동이 필요합니다. 아래의 환경 변수(.env) 세팅을 진행해 주셔야 정상 작동합니다.<br>

환경 변수 (.env) 설정<br>
백엔드 폴더 내 .env 파일을 생성하고 다음 리소스 키를 설정합니다.<br>

.env
1. AZURE SQL DB<br>
DB_SERVER=<your_db_server><br>
DB_PORT=1433<br>
DB_USER=<your_db_user><br>
DB_PASSWORD=<your_db_password><br>

2. AZURE OPEN AI
AZURE_OPENAI_ENDPOINT=<your_openai_endpoint><br>
AZURE_OPENAI_KEY=<your_openai_key><br>
AZURE_DEPLOYMENT_NAME=<your_deployment_name><br>

3. AZURE AI SEARCH
AZURE_AI_SEARCH_ENDPOINT=<your_search_endpoint><br>
AZURE_AI_SEARCH_API_KEY=<your_search_key><br>

4. LOGIN ROLE PASSWORDS
ROLE_CEO_PASSWORD=<ceo_password><br>
ROLE_MD_PASSWORD=<md_password><br>
ROLE_STOCK_PASSWORD=<stock_password><br>

<img width="1059" height="597" alt="image" src="https://github.com/user-attachments/assets/bbcd986e-3988-48c3-bba2-7be1c9db37fd" />
<img width="1324" height="737" alt="image" src="https://github.com/user-attachments/assets/0a86fb08-f621-4800-9d83-453dbeb99251" />

