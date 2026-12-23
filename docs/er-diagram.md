# Entity relationship model

```mermaid
erDiagram
  USER ||--o{ TASK : owns
  USER {
    int id PK
    string email UK
    string full_name
    string hashed_password
  }
  TASK {
    int id PK
    string title
    string description
    string priority
    boolean completed
    datetime created_at
    int owner_id FK
  }
```
