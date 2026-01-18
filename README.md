# QuickTask - Task Management Dashboard

QuickTask is a comprehensive task management application designed for Students, Developers, and Project Managers. It features a modern React frontend (Next.js), a robust Node.js/Express backend for core API services, and a Python/FastAPI microservice for advanced analytics.

## Backend Architecture

The backend ecosystem follows a microservices-inspired architecture:

1.  **Node.js API (Main Service)**
    *   **Port**: 5000
    *   **Stack**: Express, MongoDB (Mongoose), JWT Auth.
    *   **Responsibilities**: User Authentication, Task CRUD (Create, Read, Update, Delete), Proxy for Analytics.
    *   **Design Pattern**: Controller-Service-Repository (CSR).

2.  **Python Analytics Service (Microservice)**
    *   **Port**: 8000
    *   **Stack**: FastAPI, PyMongo, Pydantic.
    *   **Responsibilities**: Aggregating user stats, calculating "Productivity Score", and analyzing completion trends.

## Setup & Running

### Prerequisites
*   Node.js (v16+)
*   Python (v3.9+)
*   MongoDB (running locally on port 27017)

### 1. Start Support Services
Ensure MongoDB is running:
```bash
mongod
```

### 2. Start Node.js API
```bash
cd backend/node-api
npm install
npm run dev
```
Check: http://localhost:5000

### 3. Start Python Analytics Service
```bash
cd backend/python-analytics
pip install -r requirements.txt
python main.py
```
Check: http://localhost:8000/docs

### 4. Start Frontend
```bash
cd .
npm install
npm run dev
```
Check: http://localhost:3000

## API Endpoints

### User Auth
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/users/register` | Register a new user |
| POST | `/api/users/login` | Login and get JWT |

### Tasks
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/tasks` | Get all tasks (supports filtering/sorting) |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Analytics
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/analytics/user-stats` | Get user task statistics & productivity score |
| GET | `/api/analytics/productivity-analysis` | Get completion trends over time |

## Roles & Metrics

*   **Roles**: `student`, `developer`, `project-manager`
*   **Productivity Score**: Weighted score based on completed task priority (High=10, Medium=5, Low=2).
