# System Exchange Card

Monorepo chuẩn gồm:
- Frontend: Next.js (TypeScript + Tailwind)
- Backend: FastAPI + SQLAlchemy
- Database: PostgreSQL

## 1) Cấu trúc thư mục

```text
.
├─ frontend/
│  ├─ app/
│  ├─ components/
│  └─ lib/
├─ backend/
│  ├─ app/
│  │  ├─ api/v1/endpoints/
│  │  ├─ core/
│  │  ├─ db/
│  │  ├─ models/
│  │  ├─ schemas/
│  │  ├─ crud/
│  │  └─ services/
│  └─ alembic/
├─ docker-compose.yml
└─ .env.example
```

## 2) Chạy nhanh với Docker

1. Tạo file env:

```bash
cp .env.example .env
```

Windows CMD:

```bat
copy .env.example .env
```

2. Chạy toàn bộ stack:

```bash
docker compose up --build
```

3. Truy cập:
- Frontend: http://localhost:3000
- Backend docs: http://localhost:8000/docs
- Health check: http://localhost:8000/api/v1/health

## 3) Chạy local không Docker

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## 4) API mẫu

### Lấy danh sách card

```http
GET /api/v1/cards
```

### Tạo card

```http
POST /api/v1/cards
Content-Type: application/json

{
  "title": "Card Kim Cuong",
  "owner_name": "An",
  "exchange_point": 250,
  "description": "Rare card"
}
```
# card-exchange-system 
