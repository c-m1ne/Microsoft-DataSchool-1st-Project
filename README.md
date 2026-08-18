.env 파일

1. AZURE SQL DB
- DB_SERVER
- DB_PORT
- DB_USER
- DB_PASSWORD

2. AZURE OPEN AI
- AZURE_OPENAI_ENDPOINT
- AZURE_OPENAI_KEY
- AZURE_DEPLOYMENT_NAME

3. AZURE AI SEARCH
- AZURE_AI_SEARCH_ENDPOINT
- AZURE_AI_SEARCH_API_KEY

4. LOGIN
- ROLE_CEO_PASSWORD
- ROLE_MD_PASSWORD
- ROLE_STOCK_PASSWORD

* 해당 프로젝트는 AZURE를 사용하여 클라우드 - 로컬간 연동이 필요한 프로젝트로 상기 3개의 리소스를 추가 후
* 로컬 폴더에서 .env 파일에 각 엔드포인트 연동을 진행해야 정상적으로 구동이 됩니다.


1. 로컬
프론트 엔드 (PORT : 3000)
cd md-dashboard
npm run dev

백엔드 (PORT : 8000)
cd md-dashboard/backend
.\.venv\Scripts\Activate.ps1
uvicorn main:app --reload

2. AZURE APP SERVICE
https://team2-next-js-front-fnbbd8aqchdraudv.koreacentral-01.azurewebsites.net/

* AZURE APP SERVICE로 배포까지 진행을 한 상태라 2가지 방법으로 대시보드를 열어 보실 수 있습니다.

<img width="1059" height="597" alt="image" src="https://github.com/user-attachments/assets/bbcd986e-3988-48c3-bba2-7be1c9db37fd" />
<img width="1324" height="737" alt="image" src="https://github.com/user-attachments/assets/0a86fb08-f621-4800-9d83-453dbeb99251" />

