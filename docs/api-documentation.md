# API quick reference

Base URL: `http://localhost:8000`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/health` | No | Health check |
| POST | `/auth/register` | No | Create account |
| POST | `/auth/login` | No | Obtain JWT (form fields: username, password) |
| GET | `/auth/me` | Yes | Current user |
| GET | `/tasks` | Yes | List own tasks |
| POST | `/tasks` | Yes | Create task |
| PATCH | `/tasks/{id}` | Yes | Update task |
| DELETE | `/tasks/{id}` | Yes | Delete task |
| GET | `/dashboard` | Yes | Task counts |

Interactive OpenAPI documentation is available at `/docs`.
