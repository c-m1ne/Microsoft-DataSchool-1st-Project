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
<img width="1012" height="563" alt="image" src="https://github.com/user-attachments/assets/ac9200f9-d1d7-47f2-a4a6-45e9ffb17cf2" />
<img width="1003" height="567" alt="image" src="https://github.com/user-attachments/assets/055f5b66-95ab-4681-bc5a-b5e42498142f" />
<img width="995" height="479" alt="image" src="https://github.com/user-attachments/assets/ce3a5368-09a1-47e4-a13a-6004bd28a14a" />
<img width="1008" height="567" alt="image" src="https://github.com/user-attachments/assets/665454e2-0038-47f8-926e-7fe0fb992f3d" />
<img width="995" height="481" alt="image" src="https://github.com/user-attachments/assets/ff4b3121-277c-4363-8feb-1945345f7d43" />
<img width="1010" height="565" alt="image" src="https://github.com/user-attachments/assets/ec3e4f56-3aa3-40a1-a384-b5a4b5e076bf" />
<img width="1009" height="564" alt="image" src="https://github.com/user-attachments/assets/e06a6717-7a44-489e-82ba-9170570d832a" />
<img width="1009" height="476" alt="image" src="https://github.com/user-attachments/assets/abc6357a-0e11-4487-a252-6f51da643131" />
<img width="1006" height="479" alt="image" src="https://github.com/user-attachments/assets/0c12d11b-794c-4642-8310-f5553b546711" />
<img width="1008" height="473" alt="image" src="https://github.com/user-attachments/assets/69962549-7324-48ec-a703-bbb75272e9c8" />
<img width="997" height="477" alt="image" src="https://github.com/user-attachments/assets/288ea357-7f78-4f96-894d-f89a626be95f" />
<img width="993" height="477" alt="image" src="https://github.com/user-attachments/assets/30b3009f-1d88-4756-9e9c-1aad50dd6578" />
<img width="992" height="476" alt="image" src="https://github.com/user-attachments/assets/e4bd03eb-731d-4e6b-b29b-61f073b78322" />
<img width="990" height="475" alt="image" src="https://github.com/user-attachments/assets/0302ba98-8934-4f5f-a46f-0ca68ecae86c" />




