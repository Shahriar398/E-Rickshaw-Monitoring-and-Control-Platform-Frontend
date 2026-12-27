# Pothchola — পথচলা

E-Rickshaw Monitoring and Control Platform.

## Technologies

- Next.js
- TypeScript
- Tailwind CSS
- Docker
- NestJS REST API

## Local Setup

Install dependencies:

```bash
npm ci
```

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Start the backend Docker services first.
Then start the frontend:

```bash
npm run dev
```

Visit http://localhost:3000.

## User Roles

- Admin
- Operator
- Verifier
- Owner

Users are redirected to their assigned dashboard after login.
Privileged accounts must be created by an authorized admin.

## Branches

- dev: frontend development
- main: final production release

All members work on dev until the final tested release.