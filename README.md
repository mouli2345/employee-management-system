# Employee Management System

## Live Links

- Frontend (GitHub Pages): `https://mouli2345.github.io/employee-management-system/`
- Backend API (Render): deploy from this repo, then set `window.API_BASE` in `docs/script.js` to your Render URL + `/employees`

## Screenshot

Add your screenshot file at `docs/screenshot.png`, then this preview will render on GitHub:

![Employee Management UI](docs/screenshot.png)

## Folder Structure

```text
employee-management-system/
├── docs/                      # GitHub Pages frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── backend/
│   ├── pom.xml
│   ├── Dockerfile
│   └── src/main/
│       ├── java/com/example/employees/
│       │   ├── EmployeeManagementApplication.java
│       │   ├── controller/EmployeeController.java
│       │   ├── model/Employee.java
│       │   ├── repository/EmployeeRepository.java
│       │   └── service/EmployeeService.java
│       └── resources/application.properties
├── render.yaml
└── database/
    └── schema.sql
```

## Features

- Add Employee
- Update Employee
- Delete Employee
- View All Employees
- Responsive modern UI
- Form validation
- Success and error alerts
- Employee table with action buttons

## API Endpoints

- `GET /employees`
- `POST /employees`
- `PUT /employees/{id}`
- `DELETE /employees/{id}`

## MySQL Setup

1. Open MySQL client/workbench.
2. Run the script from `database/schema.sql`.
3. Update DB credentials in `backend/src/main/resources/application.properties` for local use.

## Steps to Run Project

### 1) Start Backend (Spring Boot)

Requirements: Java 17+, Maven, MySQL

```bash
cd backend
mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`

### 2) Open Frontend

Open `frontend/index.html` in your browser.

Note: For CORS/local-file issues, serve frontend using a local server:

```bash
cd frontend
python -m http.server 5500
```

Then open: `http://localhost:5500`

## GitHub Pages Setup (Done)

The static frontend is copied into `docs/` and can be published using GitHub Pages from:

- Branch: `main`
- Folder: `/docs`

## Backend Deployment (Render)

This repo includes:

- `backend/Dockerfile`
- `render.yaml`

Deploy steps:

1. Go to [https://render.com](https://render.com) and connect GitHub.
2. Create a new Blueprint/Web Service from this repository.
3. Set environment variables on Render:
   - `SPRING_DATASOURCE_URL`
   - `SPRING_DATASOURCE_USERNAME`
   - `SPRING_DATASOURCE_PASSWORD`
4. After deploy, copy backend URL and update API base in `docs/script.js`:
   - `window.API_BASE = "https://your-backend-url.onrender.com/employees"`
