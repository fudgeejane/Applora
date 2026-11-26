# Applora

**A centralized job application management platform.**

Applora is a web-based application designed to help job seekers organize, track, and manage their job search journey in one place. It provides a centralized workspace for managing job applications, resumes, interview schedules, and career-related activities.

The project focuses on simplifying the job search process through organized application tracking, resume management, and AI-powered career assistance.


## Technology Stack

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- Vite
- GSAP
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)

### Authentication & Email
- JWT Authentication
- Nodemailer
- React Email
- One-Time Password (OTP) Email Verification

### Development Tools
- Visual Studio Code
- Git & GitHub
- Postman
- Vercel

## Deployment

See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for separate frontend and backend Vercel project setup. The Vite frontend is at the repository root and the Express backend is in `server/`.
The backend requires Node.js 22.13+ or 24+; its Vercel function bundles the PDF.js worker, fonts, and native canvas packages used for resume PDF extraction.

## SEO deployment notes

The frontend publishes `public/robots.txt` and `public/sitemap.xml`. Canonical
URLs and social metadata currently use `https://applora-seven.vercel.app`; update
that origin in `index.html`, `src/components/public/SeoHead.jsx`, and both
public SEO files if the production domain changes. After deployment, verify the
domain in Google Search Console and submit `/sitemap.xml`. Page metadata is
updated client-side, so prerendering or server-side rendering may be needed for
non-JavaScript crawlers and social preview bots.

Interview email reminders are opt-in and sent to the application owner's email 7 days and 24 hours before the interview. In production, the GitHub Actions workflow in `.github/workflows/interview-reminders.yml` calls the backend reminder endpoint every five minutes, so Vercel Cron plan limits do not apply. Configure the backend Vercel project's `CRON_SECRET` (at least 32 random bytes) and existing `EMAIL_USER` / `EMAIL_PASS` credentials. In GitHub, add an Actions variable named `INTERVIEW_REMINDER_URL` with the deployed backend URL ending in `/api/cron/interview-reminders`, and an Actions secret named `CRON_SECRET` with the same value as the backend variable. The workflow must be on the repository's default branch with Actions enabled. Local development checks for reminders when the backend starts and every minute while it is running.

## Authentication Workflow

Applora implements an email-based authentication process.

1. **Registration** – Users create an account using their email address and password.
2. **Email Verification** – A one-time verification code is sent to the registered email address.
3. **OTP Validation** – Users must enter the verification code before proceeding. Codes expire after a defined period.
4. **Profile Completion** – Newly verified users are redirected to complete their profile when required.
5. **Login** – Verified users can authenticate and access protected application routes.
6. **Session Management** – JWT-based authentication is used to manage authenticated requests and access to protected resources.


## Development Status

**Currently under development.**

Applora is an ongoing personal development project. Features and functionality are continuously being improved as development progresses.
