# Smart Multi-Agent Zone — Day 02

Day 02 is a cumulative update: it retains the complete Day 01 React/Vite foundation and original visual theme, then adds Firebase authentication state, protected workspace routing, citizen-only public registration, and role-aware workspace layouts.

## Day 02 additions

- Global Firebase auth/profile context.
- Protected `/workspace` route; signed-out users return to login.
- Firestore user profile at `users/{uid}`.
- Public signup always creates `role: "citizen"`.
- Existing Day 01 accounts without a profile are initialized as citizens.
- Role-specific workspace layouts for `super_admin`, `department_admin`, `department_staff`, and `citizen`.
- Department IDs: `police`, `fire_rescue`, `healthcare`, `municipal`, `traffic`, `education`, `nadra`, `passport`.
- Firestore security rules prevent a user from self-promoting or changing their department/active status.

## Run in PowerShell

```powershell
npm install
Copy-Item .env.example .env
# Add your Firebase Web App values to the root .env file
npm run dev
```

If `.env` already exists from Day 01, keep it. Do not overwrite it with `.env.example`. Restart Vite after editing environment values.

## Firebase setup

1. In Firebase Console, select the `smart-multi-agent-zone` project.
2. Authentication → Sign-in method → enable Email/Password.
3. Build → Firestore Database → create the database if it does not exist.
4. Open Firestore → Rules, paste the contents of `firestore.rules`, and Publish.
5. Keep the Firebase web config in the project-root `.env` using the `VITE_FIREBASE_*` variable names from `.env.example`.

## Important: creating admin and staff accounts

The signup page intentionally has no role selector. Every public signup is a citizen. Do not manually make the frontend trust a role value from a form or local storage. Super Admin, Department Admin and Department Staff profiles must be provisioned by a trusted backend using Firebase Admin SDK (or another server-side secured process). Never place a Firebase service-account private key in React or commit it to GitHub.

A privileged profile has this shape:

```json
{
  "uid": "FIREBASE_AUTH_UID",
  "displayName": "Department Admin",
  "email": "admin@example.com",
  "role": "department_admin",
  "departmentId": "police",
  "active": true
}
```

For a Super Admin use `role: "super_admin"` and `departmentId: null`. For staff use `role: "department_staff"` and the appropriate department ID. This is a data-shape reference only; create/update these records from trusted server-side code.

## Dashboard roles

- `citizen`: one common citizen workspace.
- `super_admin`: system-wide overview and all-department navigation.
- `department_admin`: only their own department's admin workspace.
- `department_staff`: staff task workspace for their assigned department.

The current dashboards are UI foundations with placeholder counts. Complaint assignment, staff CRUD, analytics and department data APIs are later implementation milestones. Firestore rules currently protect the user-profile collection; they deny other collections until their scoped rules are added.

## Security note

Frontend route protection improves navigation but is not the security boundary. Every future FastAPI endpoint and Firestore collection must verify the Firebase ID token and enforce role + department permissions server-side. Do not use a client-editable profile as the sole authorization check for sensitive operations.

## Day 01 features retained

React 19, Vite, Tailwind CSS v4, React Router, Lucide icons, Firebase client setup, login/signup screens, original dark civic-tech styling, and the project structure.
