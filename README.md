# KaziDesk frontend

A Next.js and TypeScript frontend for the KaziDesk business software website.
The App Router pages cover the home page, features, pricing, articles, contact,
sign-in, sign-up and password reset. Shared controls use React Hook Form, Zod,
Radix UI and Tailwind CSS.

## Project status

This is a frontend preview. Authentication, account creation, password reset,
contact delivery and newsletter subscription are not connected to a backend.
Some screens contain simulated responses or placeholder links; do not enter
real credentials or treat those responses as completed operations. The separate
React Router prototype under `app/support` is not an App Router route.

This repository does not include a backend API, database, deployment secrets,
or end-to-end authentication tests. Connect and test those services before
using the forms in a public production deployment.

## Local development

Use Node.js 22 and npm. The npm lockfile is the supported dependency source.

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. Edit routes under `app/` and shared components
under `components/`. The project has several older page-specific component
copies; check which route imports a component before changing it.

## Validation and production build

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Linting runs ESLint directly. Type checking includes the older prototypes as
well as routed pages. The layout uses `next/font/google`, so the production
build needs access to the Google Fonts endpoints. `npm start` serves an
already completed build; it does not connect or enable any backend features.

## Security and reuse

Keep local secrets in ignored environment files and never put private API keys
in client components or `NEXT_PUBLIC_` variables. Form values and passwords
must not be written to browser logs. A real integration must validate inputs
on the server and enforce authentication and authorization there.

No license file is present in this repository. Reuse rights have not been
specified by this project.
