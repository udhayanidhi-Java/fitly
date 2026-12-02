# Fitly

Fitly scores how well your resume fits a job description and shows the skills you are missing. Built mainly for freshers. Rule-based, no AI API.

**Live:** https://fitly-production-05cc2b00.up.railway.app

## What it does

- Sign up and log in (JWT authentication)
- Upload a resume PDF and paste a job description
- Get a **Job Match Score** and a separate **ATS Resume Score**
- See matched and missing skills, soft skills, degree, pass-out year and experience range checks
- Get resume improvement suggestions and skills-to-learn hints
- View resume templates (view-only)
- Privacy page and delete-account option
- Responsive layout, checked at iPhone 16 size

## Tech stack

- **Backend:** Java, Spring Boot, Maven, Spring Data JPA, Spring Security with JWT, PDFBox
- **Database:** MySQL
- **Frontend:** React (Vite)
- **Hosting:** Railway, deployed automatically from GitHub on every push

## Security

- Passwords hashed with BCrypt
- JWT authentication with per-user ownership checks and admin-only endpoints
- Login rate limiting (429 after 10 attempts per minute)
- Content-Security-Policy header and upload size limits
- No secrets in the repository: `application.properties` holds placeholders only, real values are kept in a local file that is never committed and in environment variables on Railway
- Only `/actuator/health` is public

## Run locally

1. Install Java, Maven, Node.js and MySQL.
2. Create a MySQL database for Fitly.
3. Create `application-local.properties` (not committed) with your own database login and JWT secret, following the placeholders in `application.properties`.
4. Start the Spring Boot app, then open http://localhost:8080.
5. For frontend work, go to the `frontend` folder, run `npm install` and `npm run dev`.

## Deploy flow

- Frontend change: `npm run build`, copy `dist` into `src/main/resources/static`, then commit and push.
- Backend change: commit and push.
- Railway rebuilds and redeploys automatically.

## Author

Udhayanidhi D, Java Full Stack Developer (fresher). LinkedIn: https://www.linkedin.com/in/udhayanidhi-d