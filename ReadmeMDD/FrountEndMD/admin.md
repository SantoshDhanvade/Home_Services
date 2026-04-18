# Frontend — Admin area (notes for maintainers)

This document focuses on the admin-specific parts of the frontend.

Files to inspect
- `src/Admin/AdminLogin.jsx` — admin login page.
- `src/Admin/Nav.jsx` — admin navigation.
- `src/Admin/CustomerAccounts.jsx`, `ProviderAccounts.jsx`, `Feedbacks.jsx` — admin pages for managing customers, providers and feedback.
- `src/Admin/AdminAuthContex.jsx` — small context provider used to gate admin routes.

Behavior & routing
- Admin area mounts at the `/admin` route and is protected via the `ProtectedAdminRoute` in `src/App.jsx` which checks `isAdminLoggedIn` from `AdminAuthContex.jsx`.

CSS & deployment notes
- Admin views have their own CSS under `src/Admin/css`, keep admin styles scoped.

Suggested improvements
- Add richer confirmation and non-blocking toasts instead of alerts in admin components.
- Consider adding pagination and search for large account lists.
