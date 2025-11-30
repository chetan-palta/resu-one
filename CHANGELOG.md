# Changelog - Export, Templates & Auth Fixes

## Backend
- **Schema**: Changed `template` field from `Enum` to `String` in `prisma/schema.prisma` to support dynamic templates.
- **Templates**: Added `server/templates.ts` with `VALID_TEMPLATES` and validation logic.
- **Routes**:
  - Updated `POST /api/resumes` and `PATCH /api/resumes/:id` to validate templates against the new dynamic list.
  - Added `POST /api/auth/google` stub endpoint for local development.
  - Improved error handling in `POST /api/resumes/:id/export` to catch errors and return meaningful messages.
- **Middleware**: Added centralized `errorHandler` middleware.

## Frontend
- **Resume Builder**:
  - Implemented "Auto-save then Export" flow. Clicking Export on a new resume now automatically saves it first.
  - Refactored `handleSave` to return the saved resume object.
- **Login**:
  - Added "Sign in with Google" button using the stubbed backend endpoint.

## Scripts
- Updated `scripts/test_backend.ts` to verify:
  - Google Auth (stub).
  - Resume creation with new templates (e.g., `ats-clean`).
  - Template validation (invalid template returns 400).
  - Export flow.
