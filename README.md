# Persian mobile login demo

A Next.js and TypeScript exercise in client-side form validation and session-like browser state. Enter an Iranian mobile number, and the form retrieves a sample profile from Random User, saves it in local storage and opens the dashboard. The phone number validates the input format only. The app does not send a verification code.

## Try the flow

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/login`. The validator accepts numbers beginning with `09`, `+989` or `00989` and checks the remaining digit count. Use a fictitious number in one of those formats. After login, reload `/dashboard` to see the locally saved profile, then sign out to clear it. Loading a new profile requires network access to `randomuser.me`.

## Read the implementation

- [LoginForm](src/components/forms/LoginForm.tsx) connects React Hook Form and Zod to the profile request.
- [Phone validation](src/lib/validation.ts) defines the three accepted formats.
- [Storage helpers](src/lib/storage.ts) serialize the sample profile for the browser.
- [Dashboard](src/app/dashboard/DashboardPage.tsx) reads the saved user and handles sign-out.

This flow is suitable for UI practice. Access control for real accounts would require a server to verify identity.
