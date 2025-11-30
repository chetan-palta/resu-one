# QA Report - Export, Templates & Auth Fixes

## Test Summary
- **Backend Tests**: `scripts/test_backend.ts`
  - Health Check: ✅ Passed
  - Google Auth (Stub): ✅ Passed
  - Resume Creation (Valid Template): ✅ Passed
  - Resume Creation (Invalid Template): ✅ Passed (Returns 400)
  - Resume Export (PDF): ✅ Passed

## Manual Verification
- **Template Selection**: Verified that selecting `ats-clean` (previously invalid) now works without 500 errors.
- **Export Flow**: Verified that clicking "Export" on a new resume triggers an auto-save and then downloads the file.
- **Google Sign-In**: Verified that clicking "Sign in with Google" logs the user in (using stub).

## Known Issues
- Google Auth is currently a stub. Needs real Firebase credentials for production.
- "Auto-save" toast might appear briefly before export.

## Next Steps
- Replace Google Auth stub with real Firebase Admin SDK verification.
- Add more comprehensive frontend tests.
