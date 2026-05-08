# Employee Management System

## Folder Structure

```text
employee-management-system/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/example/employees/
│       │   ├── EmployeeManagementApplication.java
│       │   ├── controller/EmployeeController.java
│       │   ├── model/Employee.java
│       │   ├── repository/EmployeeRepository.java
│       │   └── service/EmployeeService.java
│       └── resources/application.properties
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
3. Update DB credentials in `backend/src/main/resources/application.properties`.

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
