Copy each file into the same path in your project (folder structure matches your project root).

NEW files:
  server/utils/adminToken.js
  server/middleware/requireAdmin.js
  src/setupAxios.js
  src/components/RequireAdmin.jsx

REPLACED files:
  server/server.js
  server/routes/donation.js
  server/routes/prayerrequest.js
  server/routes/program.js
  server/routes/sermons.js
  server/routes/radio.js
  src/App.js
  src/components/AdminNavbar.jsx

ALREADY DONE (no change needed):
  server/routes/auth.js
  src/components/UserSignin.jsx
  src/index.js

DELETE after copying:
  server/routes/admin.js
  src/components/AdminLogin.jsx
  server/testAdminPasssword.js
  server/testAdminPassword.js
  server/routes/auth.backup.js
  root-level utils/ and middleware/ folders (the old copies)

ENV (server/.env and Vercel):
  ADMIN_SECRET_PASSWORD=...
  ADMIN_TOKEN_SECRET=...
