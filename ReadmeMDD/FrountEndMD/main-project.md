# Frontend — Project Overview (Main)

This document describes the frontend (React + Vite) for the HomeServiceProvider project. The files under `FrountEnd` were read but left untouched.

Project overview
- React + Vite project (see `FrountEnd/package.json`).
- React Router v7 for routing.
- UI is split into pages (Home, Login, Register, Feedback, Book Provider, Detail, All Providers) and admin pages (Admin login + Admin dashboard pages).

Key code locations & responsibilities
- `src/App.jsx` — central router; there is a `Dashboard` layout that renders `Nav` + child pages and a route setup that keeps `Login` and `Register` at root (no navigation) per user preference.
- `src/components/common/Nav.jsx` — navigation + search/autocomplete and dispatches search filters to other pages. Navigates to `/allproviders` when a search is chosen.
- `src/components/customer/CustomerDashBord.jsx` — customer home/dashboard; providers grouped by service with horizontally-scrollable rows and arrow controls.
- `src/components/provider/ProviderDashBord.jsx` — provider dashboard.
- `src/pages/AllProviders.jsx` — results page for a selected search filter.
- `src/javaScript/api.js` — contains helper functions that call backend endpoints (e.g., /login, /providers, /reviews, /feedback).

How to run locally
1. From `FrountEnd` run:

```powershell
cd "C:\my code\SpringBoot\HomeServiceProvider\FrountEnd"
npm install    # (if dependencies not yet installed)
npm run dev
```

2. Development server runs on `http://localhost:5173` by default (Vite), but this project commonly uses ports `5173`, `5174` and `5175` during parallel frontend development. The backend should run at `http://localhost:8080`.

Recommended environment (observed from your system)
- Node / npm: npm 10.9.3 (matches Node >= 20 series)

Editor: Visual Studio Code tips (don't edit source with these automated changes unless you want them)
- Recommended extensions: ESLint, Prettier, Debugger for Chrome / Microsoft Edge, React/React Native snippets.
- Tasks: add a VS Code task for `npm run dev` (one-liner in `.vscode/tasks.json`) and a debug `launch.json` configuration that launches the browser and connects to Vite for a single-step debug experience. These are examples you can copy into your workspace — I did not add files automatically to the `FrountEnd` folder.

Sample tasks.json (copy into `.vscode/tasks.json`):

```json
{
	"version": "2.0.0",
	"tasks": [
		{
			# Frontend — Project Overview (Main)

			This document describes the frontend (React + Vite) for the HomeServiceProvider project. The files under `FrountEnd` were read but left untouched.

			Project overview
			- React + Vite project (see `FrountEnd/package.json`).
			- React Router v7 for routing.
			- UI is split into pages (Home, Login, Register, Feedback, Book Provider, Detail, All Providers) and admin pages (Admin login + Admin dashboard pages).

			Key code locations & responsibilities
			- `src/App.jsx` — central router; there is a `Dashboard` layout that renders `Nav` + child pages and a route setup that keeps `Login` and `Register` at root (no navigation) per user preference.
			- `src/components/common/Nav.jsx` — navigation + search/autocomplete and dispatches search filters to other pages. Navigates to `/allproviders` when a search is chosen.
			- `src/components/customer/CustomerDashBord.jsx` — customer home/dashboard; providers grouped by service with horizontally-scrollable rows and arrow controls.
			- `src/components/provider/ProviderDashBord.jsx` — provider dashboard.
			- `src/pages/AllProviders.jsx` — results page for a selected search filter.
			- `src/javaScript/api.js` — contains helper functions that call backend endpoints (e.g., /login, /providers, /reviews, /feedback).

			How to run locally
			1. From `FrountEnd` run:

			```powershell
			cd "C:\my code\SpringBoot\HomeServiceProvider\FrountEnd"
			npm install    # (if dependencies not yet installed)
			npm run dev
			```

			2. Development server runs on `http://localhost:5173` by default (Vite), but this project commonly uses ports `5173`, `5174` and `5175` during parallel frontend development. The backend should run at `http://localhost:8080`.

			Recommended environment (observed from your system)
			- Node / npm: npm 10.9.3 (matches Node >= 20 series)

			Editor: Visual Studio Code tips (don't edit source with these automated changes unless you want them)
			- Recommended extensions: ESLint, Prettier, Debugger for Chrome / Microsoft Edge, React/React Native snippets.
			- Tasks: add a VS Code task for `npm run dev` (one-liner in `.vscode/tasks.json`) and a debug `launch.json` configuration that launches the browser and connects to Vite for a single-step debug experience. These are examples you can copy into your workspace — I did not add files automatically to the `FrountEnd` folder.

			Sample tasks.json (copy into `.vscode/tasks.json`):

			```json
			{
			    "version": "2.0.0",
			    "tasks": [
			        {
			            "label": "Start frontend (dev)",
			            "type": "npm",
			            "script": "dev",
			            "group": "build",
			            "presentation": { "reveal": "always" }
			        }
			    ]
			}
			```

			Sample launch.json (copy into `.vscode/launch.json`) — Vite + Chrome debug:

			```json
			{
			    "version": "0.2.0",
			    "configurations": [
			        {
			            "name": "Launch Chrome against localhost",
			            "type": "pwa-chrome",
			            "request": "launch",
			            "url": "http://localhost:5173",
			            "webRoot": "${workspaceFolder}/FrountEnd/src"
			        }
			    ]
			}
			```

			UX and design notes
			- The app uses a dark theme and per-page CSS files under `src/css` (customer / provider / account styles).
			- The nav search persists the search filter into localStorage and dispatches a `search-filter-changed` event so dashboard/allproviders pages can respond.

			Testing / verification checklist
			- Try navigation links: Home, Login, Register, Feedback, AllProviders and ensure the Router re-renders child pages as you navigate.
			- Verify search → AllProviders results page shows matching providers.
			- Ensure role-based guards (e.g., feedback only for `Customer`) are functioning as expected.

			If you'd like, I can add a short developer's guide for the frontend that documents where to make UI changes and how components are organized.

			If you want, tell me and I will add the `.vscode` JSON files in `FrountEnd` for quick one-click start/debug setup (I won't change your code).
