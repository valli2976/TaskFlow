# TaskFlow – Mobile Task Management App

\<p align="center">   \<strong>Plan smarter. Stay organized. Get things done.\</strong> \</p>

\<p align="center">   A full-stack mobile task management application built with React Native, Expo, TypeScript and FastAPI. \</p>

\<p align="center">   ![React Native]\([https://img.shields.io/badge/React_Native-2025-blue](https://img.shields.io/badge/React_Native-2025-blue))   ![Expo]\([https://img.shields.io/badge/Expo-SDK_53-black](https://img.shields.io/badge/Expo-SDK_53-black))   ![TypeScript]\([https://img.shields.io/badge/TypeScript-5.8-blue](https://img.shields.io/badge/TypeScript-5.8-blue))   ![Python]\([https://img.shields.io/badge/Python-3.12-yellow](https://img.shields.io/badge/Python-3.12-yellow))   ![FastAPI]\([https://img.shields.io/badge/FastAPI-Backend-green](https://img.shields.io/badge/FastAPI-Backend-green))   ![License]\([https://img.shields.io/badge/License-MIT-green](https://img.shields.io/badge/License-MIT-green)) \</p>

---

## Overview

TaskFlow is a mobile task management application that helps users organize their daily activities, manage priorities, track deadlines and monitor task completion.

The application combines a React Native mobile frontend with a Python FastAPI backend and database integration.

## Features

- **User Authentication:** Account registration, login and logout using JWT authentication.
- **Task Management:** Create, view, edit and delete tasks.
- **Priority Management:** Categorize tasks as Low, Medium or High.
- **Due Dates:** Assign deadlines to individual tasks.
- **Task Status:** Track Pending and Completed tasks.
- **Search:** Find tasks using their titles.
- **Filters:** Filter tasks by All, Pending, Done and High priority.
- **Dashboard:** View total, pending and completed task statistics.

## Technology Stack

| Component            | Technologies                      |
| -------------------- | --------------------------------- |
| Mobile Frontend      | React Native, Expo                |
| Programming Language | TypeScript                        |
| Backend              | Python, FastAPI                   |
| API Communication    | REST API, Axios                   |
| Authentication       | JWT                               |
| Database Layer       | SQLAlchemy                        |
| Database             | SQLite / PostgreSQL configuration |
| State Management     | Zustand                           |
| Development Tools    | Git, GitHub, VS Code              |

## Application Screenshots

Add actual application screenshots in `docs/screenshots/`.

| Screen       | Screenshot                         |
| ------------ | ---------------------------------- |
| Login        | `docs/screenshots/login.png`       |
| Registration | `docs/screenshots/register.png`    |
| Dashboard    | `docs/screenshots/dashboard.png`   |
| Task List    | `docs/screenshots/tasks.png`       |
| Create Task  | `docs/screenshots/create-task.png` |
| Edit Task    | `docs/screenshots/edit-task.png`   |

## System Architecture

```text
       React Native Mobile App
                 |
                 v
          Axios / REST API
                 |
                 v
           FastAPI Backend
                 |
          JWT Authentication
                 |
                 v
          SQLAlchemy ORM
                 |
                 v
             Database
```

## Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── app/
│   ├── tests/
│   ├── requirements.txt
│   └── Dockerfile
│
├── mobile/
│   ├── app/
│   ├── services/
│   ├── store/
│   ├── types/
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   ├── architecture.md
│   ├── api-documentation.md
│   └── future-improvements.md
│
├── docker-compose.yml
├── .env.example
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/valli2976/TaskFlow.git
cd TaskFlow
```

### 2. Start the Backend

```bash
cd backend

python -m venv venv
```

Activate the virtual environment:

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start FastAPI:

```bash
uvicorn app.main:app --reload --host 0.0.0.0
```

Backend API documentation:

`http://localhost:8000/docs`

### 3. Start the Mobile Application

Open another terminal:

```bash
cd mobile

npm install

npx expo start
```

Configure `mobile/.env` with the backend API URL before launching the application.

For a physical Android device, use your computer's reachable network IP address. For an Android emulator, use `10.0.2.2` to access the host machine.

## API Functionality

| Method | Endpoint         | Description              |
| ------ | ---------------- | ------------------------ |
| POST   | `/auth/register` | Register a user          |
| POST   | `/auth/login`    | Authenticate a user      |
| GET    | `/auth/me`       | Get current user         |
| GET    | `/tasks`         | Retrieve tasks           |
| POST   | `/tasks`         | Create a task            |
| PATCH  | `/tasks/{id}`    | Update a task            |
| DELETE | `/tasks/{id}`    | Delete a task            |
| GET    | `/dashboard`     | Retrieve task statistics |

## Testing

Run backend tests from the backend directory:

```bash
pytest
```

## Demo

- GitHub Repository: [https://github.com/valli2976/TaskFlow](https://github.com/valli2976/TaskFlow)
- Live Backend: To be deployed
- API Documentation: Available locally during development
- Android APK: To be generated
- Demo Video: To be added

## Future Enhancements

- Offline task synchronization
- Push notifications and reminders
- Calendar integration
- Advanced task analytics
- Cloud deployment
- Improved accessibility and UI experience

## Project Status

Core mobile application functionality has been implemented and tested locally.

Production hosting, public APK distribution and additional enhancements are planned.

---

**Built with React Native, FastAPI and Python.**

