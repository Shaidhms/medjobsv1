# MedJobs v1

A healthcare job marketplace platform connecting medical professionals (doctors, nurses, paramedics, support staff) with healthcare institutions (hospitals, clinics, pharma, diagnostic labs, home care, healthtech) across India.

Built with Next.js 16, TypeScript, PostgreSQL, Prisma, Supabase, and deployed on Vercel.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Fork & Clone](#fork--clone)
4. [Prerequisites](#prerequisites)
5. [Supabase Setup (Step-by-Step)](#supabase-setup-step-by-step)
6. [Environment Variables](#environment-variables)
7. [Database Setup](#database-setup)
8. [Run the Project](#run-the-project)
9. [Seed Test Data](#seed-test-data)
10. [Test Credentials](#test-credentials)
11. [API Endpoints](#api-endpoints)
12. [Project Structure](#project-structure)
13. [Database Schema](#database-schema)
14. [Testing](#testing)
15. [Deployment (Vercel)](#deployment-vercel)
16. [Troubleshooting](#troubleshooting)

---

## Features

### For Job Seekers (Medical Professionals)
- Browse and search healthcare jobs with filters (category, qualification, location, experience)
- Apply to jobs with cover letter and resume
- Save/bookmark jobs for later
- Professional dashboard with application tracking
- Profile management with qualifications, skills, work history
- Multi-resume upload (up to 5 files, drag-and-drop) via Supabase Storage
- OTP-based email verification via email
- Password reset via email link

### For Employers (Healthcare Institutions)
- Post job listings with detailed requirements, salary, amenities
- Manage job postings (draft, active, closed, filled)
- View and manage applicants per job with resume downloads
- Update application statuses (shortlisted, interview, offered, rejected)
- Organization profile with institution type, departments, locations
- Logo upload + document-based verification (MCA certificate, utility bill, CEA certificate)
- Multiple branch locations with state/district selectors
- Account settings: change password, delete account

### Community
- Category-based community feed for healthcare professionals
- Create posts with text content and images (up to 4)
- Like/unlike posts with optimistic UI updates
- Comment system with real-time submission
- Category filtering, user profile sidebar

### Admin Panel
- RBAC-protected admin panel (ADMIN role only)
- Dashboard with stat cards, charts, recent activity
- Manage: Applications, Employers, Jobs, Job Seekers (paginated, filtered, detail views)
- Admin registration with secret key protection

### Authentication
- JWT-based auth with HTTP-only cookies (7-day expiry)
- Dual login flows (Professional and Employer)
- OTP email verification (10-minute expiry)
- Forgot/reset password (1-hour expiry)
- Change password, delete account
- Admin registration with secret key

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.0.10 (App Router + Turbopack) |
| Language | TypeScript 5 (strict mode) |
| UI | React 19.2.1, Tailwind CSS 4, shadcn/ui |
| Database | PostgreSQL + Prisma 7.1.0 |
| File Storage | Supabase Storage |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Validation | Zod 4.2.0 |
| Animation | Framer Motion 12.23.26 |
| Icons | Lucide React |
| Hosting | Vercel |
| Testing | Vitest (421 tests) + Playwright (9 E2E specs) |

---

## Fork & Clone

### Step 1: Fork the Repository

1. Go to **https://github.com/Shaidhms/Medjobs_v1**
2. Click the **"Fork"** button (top right)
3. Select your GitHub account as the destination
4. Wait for the fork to complete

### Step 2: Clone Your Fork

```bash
# Replace YOUR_USERNAME with your GitHub username
git clone https://github.com/YOUR_USERNAME/Medjobs_v1.git
cd Medjobs_v1
```

### Step 3: Install Dependencies

```bash
npm install
```

This will automatically run `prisma generate` via the `postinstall` script.

---

## Prerequisites

Before setting up, make sure you have:

| Requirement | Version | How to Get |
|------------|---------|------------|
| Node.js | 18+ | https://nodejs.org |
| npm | 9+ | Comes with Node.js |
| Git | Any | https://git-scm.com |
| GitHub Account | - | https://github.com |
| Supabase Account (free) | - | https://supabase.com |

**You do NOT need to install PostgreSQL locally** — the database is hosted on Supabase.

---

## Supabase Setup (Step-by-Step)

Supabase provides both the **PostgreSQL database** and **file storage** for this project.

### Step 1: Create a Supabase Account

1. Go to **https://supabase.com**
2. Click **"Start your project"** and sign up with GitHub
3. You'll land on the Supabase Dashboard

### Step 2: Create a New Project

1. Click **"New Project"**
2. Fill in:
   - **Name**: `medjobs` (or any name you prefer)
   - **Database Password**: Choose a strong password — **save this, you'll need it**
   - **Region**: Choose the closest to your users (e.g., `South Asia (Mumbai)` for India)
3. Click **"Create new project"**
4. Wait 1-2 minutes for the project to provision

### Step 3: Get Your Database URL

1. In your Supabase project dashboard, go to **Settings** (gear icon) → **Database**
2. Scroll to **"Connection string"** section
3. Select the **"URI"** tab
4. Copy the connection string. It looks like:
   ```
   postgresql://postgres.[project-ref]:[YOUR-PASSWORD]@aws-0-[region].pooler.supabase.com:6543/postgres
   ```
5. **Replace `[YOUR-PASSWORD]`** with the database password you set in Step 2
6. This is your `DATABASE_URL`

> **Important**: Use the **Transaction Mode** (port 6543) connection string for Next.js serverless functions. The session mode (port 5432) is for long-running connections.

### Step 4: Get Your Supabase API Keys

1. Go to **Settings** → **API**
2. Copy these two values:
   - **Project URL** → This is your `NEXT_PUBLIC_SUPABASE_URL`
     - Looks like: `https://abcdefghijk.supabase.co`
   - **anon / public key** → This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - Looks like: `eyJhbGciOiJIUzI1NiIs...` (a long JWT string)

### Step 5: Create Storage Buckets

The app needs 3 storage buckets for file uploads:

1. Go to **Storage** (in the left sidebar)
2. Click **"New bucket"** and create these 3 buckets:

| Bucket Name | Public | Purpose |
|------------|--------|---------|
| `resumes` | No (Private) | Job seeker resume uploads (PDF, DOC, DOCX) |
| `logos` | Yes (Public) | Employer logo uploads (JPEG, PNG, WebP, SVG) |
| `documents` | No (Private) | Employer verification documents (PDF, JPEG, PNG) |

3. For each bucket, set the allowed MIME types in bucket settings:
   - **resumes**: `application/pdf`, `application/msword`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
   - **logos**: `image/jpeg`, `image/png`, `image/webp`, `image/svg+xml`
   - **documents**: `application/pdf`, `image/jpeg`, `image/png`

### Step 6: Set Storage Policies (RLS)

For each bucket, you need storage policies to allow uploads:

1. Go to **Storage** → Click on a bucket → **Policies** tab
2. For the `logos` bucket (public read):
   - Add policy: **SELECT** → Allow for all users (`true`)
   - Add policy: **INSERT** → Allow for authenticated users
3. For `resumes` and `documents` (private):
   - Add policy: **INSERT** → Allow for authenticated users
   - Add policy: **SELECT** → Allow for authenticated users

Or use the SQL Editor to run:

```sql
-- Allow public read for logos
CREATE POLICY "Public read logos" ON storage.objects
FOR SELECT USING (bucket_id = 'logos');

-- Allow authenticated uploads for all buckets
CREATE POLICY "Authenticated upload" ON storage.objects
FOR INSERT WITH CHECK (true);

-- Allow authenticated read for resumes and documents
CREATE POLICY "Authenticated read" ON storage.objects
FOR SELECT USING (bucket_id IN ('resumes', 'documents'));
```

### Supabase Free Tier Note

> Supabase free tier projects **pause after 1 week of inactivity**. If you see a "Can't reach database server" error, go to your Supabase Dashboard and click **"Restore project"** to wake it up. This takes about 1-2 minutes.

---

## Environment Variables

Create a `.env` file in the project root:

```bash
# Copy this and fill in your values
cp /dev/null .env
```

Then add these variables:

```env
# ===========================================
# DATABASE (from Supabase → Settings → Database)
# ===========================================
DATABASE_URL="postgresql://postgres.[project-ref]:[YOUR-PASSWORD]@aws-0-[region].pooler.supabase.com:6543/postgres"

# ===========================================
# SUPABASE FILE STORAGE (from Supabase → Settings → API)
# ===========================================
NEXT_PUBLIC_SUPABASE_URL="https://your-project-ref.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIs..."

# ===========================================
# AUTHENTICATION
# ===========================================
# Generate a random secret: openssl rand -base64 32
JWT_SECRET="your-random-jwt-secret-at-least-32-chars"

# Secret key required for admin registration (choose any value)
ADMIN_SECRET="your-admin-registration-secret"

# ===========================================
# APP URL
# ===========================================
NEXT_PUBLIC_APP_URL="http://localhost:3000"

```

### Generate a JWT Secret

Run this in your terminal:

```bash
openssl rand -base64 32
```

Copy the output and use it as your `JWT_SECRET`.

---

## Database Setup

After setting up your `.env` with the `DATABASE_URL`:

```bash
# Generate the Prisma client
npx prisma generate

# Run database migrations (creates all tables)
npx prisma migrate dev --name init
```

If the migration asks for a name, type `init` and press Enter.

To verify your database is connected:

```bash
# Open Prisma Studio (visual database browser)
npx prisma studio
```

This opens a browser at `http://localhost:5555` where you can see all your tables.

---

## Run the Project

```bash
# Development mode (with hot reload)
npm run dev
```

The app will be available at **http://localhost:3000**.

### Other Commands

```bash
npm run build           # Production build (includes prisma generate)
npm run start           # Start production server
npm run lint            # Run ESLint
npm run test            # Run Vitest tests (421 tests)
npm run test:watch      # Run tests in watch mode
npm run e2e             # Run Playwright E2E tests
npm run e2e:headed      # Run E2E tests with browser visible
npm run test:all        # Run all tests (Vitest + Playwright)
```

---

## Seed Test Data

After starting the dev server, seed the database with sample data:

1. Open your browser
2. Go to **http://localhost:3000/api/seed**
3. You should see a JSON response with `"success": true`

This creates:
- 1 test employer (hospital) with 5 sample job listings
- 1 test job seeker (doctor) with full profile

---

## Test Credentials

After seeding, you can log in with:

| Role | Email | Password | Login URL |
|------|-------|----------|-----------|
| Professional (Job Seeker) | `testdoctor@medjobs.com` | `Test@1234` | `/login/professional` |
| Employer | `dummy@hospital.com` | `password123` | `/login/employer` |
| Admin | (register manually) | (your choice) | `/register/admin` (requires `ADMIN_SECRET`) |

### Creating an Admin Account

1. Go to **http://localhost:3000/register/admin**
2. Fill in the form
3. Enter the `ADMIN_SECRET` you set in your `.env`
4. After registration, verify email via OTP
5. Access the admin panel at **http://localhost:3000/admin**

---

## API Endpoints

### Authentication (12 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login (role-based response) |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/session` | Get current session |
| POST | `/api/auth/register/professional` | Professional registration |
| POST | `/api/auth/register/employer` | Employer registration |
| POST | `/api/auth/register/admin` | Admin registration (secret key) |
| POST | `/api/auth/verify-otp` | OTP verification |
| POST | `/api/auth/resend-otp` | Resend OTP |
| POST | `/api/auth/forgot-password` | Send reset email |
| POST | `/api/auth/reset-password` | Reset with token |
| POST | `/api/auth/change-password` | Change password |
| POST | `/api/auth/delete-account` | Delete account |

### Jobs (4 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobs` | List/search jobs |
| GET | `/api/jobs/[id]` | Job details |
| POST | `/api/jobs/[id]/apply` | Apply for job |
| POST | `/api/jobs/[id]/save` | Save/bookmark job |

### Employer (3 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/employer/jobs` | Create job listing |
| GET | `/api/employer/jobs` | Get employer's jobs |
| GET | `/api/employer/jobs/[jobId]/applicants` | Get applicants |

### Profile (4 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profile` | Get profile |
| PUT | `/api/profile` | Update profile |
| GET | `/api/profile/applications` | Get applications |
| GET | `/api/profile/saved-jobs` | Get saved jobs |

### Admin (8 endpoints, ADMIN role required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Platform statistics |
| GET | `/api/admin/applications` | Paginated applications |
| GET | `/api/admin/employers` | Paginated employers |
| GET | `/api/admin/employers/[id]` | Employer detail |
| GET | `/api/admin/jobs` | Paginated jobs |
| GET | `/api/admin/jobs/[id]` | Job detail with applicants |
| GET | `/api/admin/job-seekers` | Paginated job seekers |
| GET | `/api/admin/job-seekers/[id]` | Job seeker detail |

### Community (4 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/api/community/posts` | List/create posts |
| DELETE | `/api/community/posts/[id]` | Delete post |
| POST | `/api/community/posts/[id]/like` | Toggle like |
| GET/POST | `/api/community/posts/[id]/comments` | List/create comments |

### File Uploads (2 endpoints)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload/resume` | Upload resumes (batch, up to 5) |
| POST | `/api/upload/employer` | Upload logo/documents |

### Other (1 endpoint)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/seed` | Seed database |

---

## Project Structure

```
src/
├── app/                          # Next.js App Router (pages + API)
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   ├── about/                    # About page
│   ├── contact/                  # Contact page
│   ├── community/                # Community feed
│   ├── jobs/                     # Job search + detail
│   ├── job-seekers/              # Job seekers landing
│   ├── employers/                # Employers landing
│   ├── login/                    # Professional + Employer login
│   ├── register/                 # Professional + Employer + Admin registration
│   ├── verify-email/             # OTP verification
│   ├── forgot-password/          # Forgot password
│   ├── reset-password/           # Reset password
│   ├── dashboard/
│   │   ├── jobseeker/            # Job seeker dashboard
│   │   └── employer/             # Employer dashboard + profile + settings
│   ├── admin/                    # Admin panel (RBAC protected)
│   └── api/                      # 37 API routes
├── components/
│   ├── home/                     # 11 home page sections
│   ├── layout/                   # Header, Footer, LayoutContent
│   ├── admin/                    # Admin sidebar, data table, stat card, filter bar
│   ├── community/                # Post card, create post, comments, profile
│   └── ui/                       # shadcn/ui components
├── contexts/
│   └── AuthContext.tsx            # JWT auth state management
├── lib/
│   ├── auth.ts                   # JWT, bcrypt, OTP utilities
│   ├── prisma.ts                 # Prisma client singleton
│   ├── db.ts                     # Database connection (PrismaPg adapter)
│   ├── supabase.ts               # Supabase client
│   ├── constants.ts              # Categories, states, skills
│   ├── qualifications_data.ts    # Medical qualifications dataset
│   └── utils.ts                  # cn() utility
tests/                            # Vitest test files (42 files, 421 tests)
e2e/                              # Playwright E2E specs (9 files)
prisma/
└── schema.prisma                 # Database schema (11 models)
```

---

## Database Schema

11 models with these relationships:

```
User (1:1) → JobSeekerProfile OR EmployerProfile
User (1:N) → CommunityPost, PostLike, PostComment
EmployerProfile (1:N) → Job
Job (N:M) → JobSeekerProfile (via Application, SavedJob)
CommunityPost (1:N) → PostLike, PostComment
State (1:N) → District
```

### Key Enums
- **Role**: JOB_SEEKER, EMPLOYER, ADMIN
- **Category**: DOCTOR, NURSE, PARAMEDIC, SUPPORT, ADMIN, OTHER
- **EmployerCategory**: HOSPITAL, CLINIC, PHARMA, DIAGNOSTIC_LAB, HOME_CARE, RECRUITER_AGENCY, HEALTHTECH
- **VerificationStatus**: PENDING, SUBMITTED, UNDER_REVIEW, VERIFIED, REJECTED
- **EmploymentType**: FULL_TIME, PART_TIME, CONTRACT, LOCUM
- **ApplicationStatus**: PENDING, SHORTLISTED, SELECTED_FOR_INTERVIEW, OFFERED, REJECTED, POSITION_FILLED, WITHDRAWN

---

## Testing

### Automated Tests

```bash
# Unit + API tests (Vitest) — 421 tests across 42 files
npm run test

# E2E browser tests (Playwright) — 9 spec files
npm run e2e

# Run everything
npm run test:all
```

---

## Deployment (Vercel)

1. Push your code to GitHub
2. Go to **https://vercel.com** and import your repository
3. Set **all environment variables** from the `.env` section above
4. Set the build command: `npm run build` (this runs `prisma generate && next build`)
5. Deploy

Make sure to:
- Update `NEXT_PUBLIC_APP_URL` to your Vercel domain

---

## Troubleshooting

### "Can't reach database server"
Your Supabase free tier project is **paused**. Go to https://supabase.com/dashboard → find your project → click **"Restore project"**.

### "Login failed. Please try again."
Database hasn't been seeded. Visit `http://localhost:3000/api/seed` first.

### Prisma migration errors
```bash
# Reset and re-run migrations
npx prisma migrate reset
npx prisma migrate dev --name init
```

### "Module not found" errors
```bash
# Regenerate Prisma client
npx prisma generate
# Reinstall dependencies
rm -rf node_modules && npm install
```

### Supabase file upload errors
- Verify storage buckets (`resumes`, `logos`, `documents`) exist
- Check RLS policies are set correctly
- Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct

---

## License

Private - All rights reserved.
