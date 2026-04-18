# Backend — Run & Setup Notes

This file explains how to run the backend locally and contains a short troubleshooting checklist.

Recommended environment (project used by the author)
- Java: 25 (LTS-style), vendor: Oracle
- Spring Boot: 4.0.0
- Maven: Apache Maven 3.9.11

Editor: IntelliJ IDEA is the recommended IDE for the backend (instructions below)

Local development run
1. From the `BackEnd` folder:

```powershell
cd "C:\my code\SpringBoot\HomeServiceProvider\BackEnd"
./mvnw spring-boot:run
# or if you have Maven installed: mvn spring-boot:run
```

2. The server runs at: `http://localhost:8080`

3. Uploads will be stored in the `Uploads/` directory and served via `http://localhost:8080/uploads/...`.

Configuration & database
- Database: SQLite DB file `home_service.db` is present at the project root (BackEnd folder). For production the DB should be migrated to a managed database.
- CORS: the app permits dev origins (ports 5173–5176) used by the React app.

Troubleshooting
- 404s on uploaded images — ensure the `Uploads/` subfolders exist (the app creates them at startup) and the server has write permission.
- CORS errors in browser — verify the dev server runs on a whitelisted port (5173–5176) or adjust `HomeServiceProviderApplication` CORS settings.
- Database locked/errors — the included SQLite file may be in use; stop other processes or remove stale journal files (`home_service.db-wal`, `-shm`) only if safe.

Security note
- This setup is for local development. Do not expose embedded SQLite and direct file uploads to the open internet without proper authentication, validation, and storage controls. Move to S3/GCS + RDBMS for production deployments.

Next steps I can help with
- Add Dockerfile or Docker Compose to containerize the backend.
- Add an environment-based configuration (e.g., `application-dev.properties`) and secrets handling.

IntelliJ quick tips (for backend developers)
- Environment: ensure JDK 25 is configured in IntelliJ (Project Structure → Project SDK). Use the same Java version as your runtime to avoid surprises.
- Lombok: install the Lombok plugin in IntelliJ and enable annotation processing (Settings → Build Tools → Annotation Processors) to avoid Lombok-related compilation errors.
- Run / Debug: create a Maven Run Configuration that runs `spring-boot:run` or use the Spring Boot App run configuration that IntelliJ provides. Use the debugger for breakpoints and step-through.
- Database: open the built-in Database tool window in IntelliJ to inspect the local `home_service.db` while the app is running (requires a JDBC driver configured in the IDE).
- Tips: if you alter environment variables or application.properties, restart the Spring Boot process — IntelliJ's hot-reload may not pick up all changes depending on the classloader.

If you'd like, I can add a sample `docker-compose.yml` to orchestrate the backend and the frontend for local testing.
