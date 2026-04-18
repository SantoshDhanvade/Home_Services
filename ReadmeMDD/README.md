# HomeServiceProvider — Documentation Index

This folder contains curated README files for the project (no source code is modified here). Use these documents to quickly understand and run the Backend and Frontend locally.

Structure

- BackEndMD/
  - backend-overview.md — API overview and important server classes
  - backend-setup.md — how to run the backend locally and troubleshooting notes

- FrountEndMD/
  - main-project.md — frontend overview, key files, and how to run
  - admin.md — admin-area notes and maintainers information

Quick start

1. Start backend (from `BackEnd` folder):

```powershell
cd "C:\my code\SpringBoot\HomeServiceProvider\BackEnd"
./mvnw spring-boot:run
# server runs at http://localhost:8080
```

2. Start frontend (from `FrountEnd` folder):

```powershell
cd "C:\my code\SpringBoot\HomeServiceProvider\FrountEnd"
npm install
npm run dev
# app typically runs on one of: http://localhost:5173, http://localhost:5174, http://localhost:5175 (Vite)

Environment & editors (observed from your setup)
- Backend: Java 25, Spring Boot 4.0.0, Apache Maven 3.9.11 (IntelliJ recommended)
- Frontend: npm 10.9.3 (VS Code recommended)
```

Notes
- These READMEs are read-only documentation resources and do not modify your existing `BackEnd` or `FrountEnd` code.
- If you'd like a single step-by-step developer guide or a Docker-based quick-start, I can add those next.
