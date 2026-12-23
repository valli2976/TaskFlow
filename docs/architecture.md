# Architecture

```mermaid
flowchart TD
  M[Expo React Native App] --> UI[Screens and reusable components]
  UI --> ST[Zustand state]
  ST --> API[Axios API client]
  API --> BE[FastAPI REST API]
  BE --> AUTH[JWT authentication]
  BE --> SVC[Task service / validation]
  SVC --> DB[(PostgreSQL)]
```

## Responsibilities
- `mobile/app`: routes and screens (Expo Router).
- `mobile/components`: reusable visual components.
- `mobile/services`: API and authentication calls.
- `mobile/store`: shared client state.
- `backend/app/routes.py`: HTTP endpoints.
- `backend/app/models.py`: SQLAlchemy persistence models.
- `backend/app/schemas.py`: request/response validation.

## Security boundaries
Passwords are hashed using bcrypt. Protected endpoints require a signed bearer token. Each task query is scoped to the authenticated user. Configure a strong secret and restrict CORS before production use.
