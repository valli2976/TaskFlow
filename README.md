# TaskFlow — Full-Stack Mobile Task Manager

React Native + TypeScript mobile client with a FastAPI REST backend and PostgreSQL database.

## Features
- Register, sign in and log out (JWT)
- Create, edit, complete and delete tasks
- Priority and due dates
- Search and filters (All, Pending, Done, High)
- Pull to refresh

## Demo
- Live demo: Add your deployed URL after deployment.
- Demo video: Add a screen-recording URL after recording the working app.

## Screenshots
Add real device/simulator screenshots to `docs/screenshots/`. See its README.

## Run backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0
```
API docs: http://localhost:8000/docs

## Run mobile
```bash
cd mobile
npm install
npx expo start
```
Create `mobile/.env` based on `.env.example`. Use `http://10.0.2.2:8000` for Android emulator, `http://localhost:8000` for iOS simulator, or your computer's LAN IP for a physical phone.

## Tests
From `backend/`, install requirements and run `pytest`.

## Documentation
See `docs/architecture.md`, `docs/er-diagram.md`, `docs/api-documentation.md`, and `docs/future-improvements.md`.

## Limitations
A learning project, not production-ready. No offline sync or hosted demo yet.

If you ran an older version, delete `backend/taskflow.db` first (this erases its data). With Docker, `docker compose down -v` does the same for PostgreSQL.
