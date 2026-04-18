# Backend — HomeServiceProvider (Overview)

This document summarizes the backend code for the HomeServiceProvider project (do not change any code files).

- Key facts
- Java + Spring Boot REST API (maven project) — see `BackEnd/pom.xml`.
- Recommended runtime (used by author): Java 25, Spring Boot 4.0.0, Maven 3.9.11
- Uses SQLite as the embedded database (`home_service.db`).
- Handles image uploads — stored under the `Uploads/` directory and served as static resources via `/uploads/**`.

Important entry points & files
- `src/main/java/backend/HomeServiceProvider/HomeServiceProviderApplication.java`
  - Boots the Spring application.
  - Creates Uploads folders on startup: `Uploads/Customer`, `Uploads/Provider`, `Uploads/Review`.
  - Configures CORS to allow the frontend dev servers (ports 5173–5176) and mounts the `/uploads` static handler.
- `src/main/java/backend/HomeServiceProvider/PostGet/ApiControll.java`
  - REST endpoints for authentication, providers, customers, bookings, reviews and app feedback.
  - Uploads files on certain POST endpoints and returns a public URL.
- `src/main/java/backend/HomeServiceProvider/DataBaseHandle/SQLiteHandler.java`
  - Database access layer (SQLite) used by the API controller.

Endpoints overview (examples)
- POST `/login` — performs login for Customer/Provider.
- GET `/providers` — list active providers.
- GET `/providers/{id}` — provider details.
- POST `/providers` — register provider (multipart form with optional image).
- POST `/customers` — register customer.
- GET `/providers/{id}/reviews`, POST `/providers/{id}/reviews` — provider reviews.
- GET `/providers/{id}/bookings`, POST `/providers/{id}/bookings` — bookings per provider, plus bookings endpoints for customers.
- POST `/feedback` — app-level feedback.

Design notes & assumptions
- SQLite is used for simple local development — the DB file is in the repository (for local testing) and should be migrated to a proper hosted DB for production.
- The server stores files under `Uploads/` and exposes them at `http://localhost:8080/uploads/...`.
- CORS allows a few local dev origins (adjust for production).

Where to look next (code locations)
- API controller: `BackEnd/src/main/java/backend/HomeServiceProvider/PostGet/ApiControll.java`
- DB layer: `BackEnd/src/main/java/backend/HomeServiceProvider/DataBaseHandle/SQLiteHandler.java`
- App entrypoint and config: `BackEnd/src/main/java/backend/HomeServiceProvider/HomeServiceProviderApplication.java`

If you want, I can produce a step-by-step run / debug checklist for the backend (how to start, which ports, and database notes).