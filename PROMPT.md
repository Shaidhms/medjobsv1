# One-Shot Claude Code Prompt — MedJobs v1

> Copy everything below the line and paste it into Claude Code to regenerate the entire MedJobs project from scratch.

---

## THE PROMPT

```
Build a complete healthcare job marketplace platform called "MedJobs" from scratch. This is an India-focused platform connecting medical professionals (doctors, nurses, paramedics, support staff) with healthcare institutions (hospitals, clinics, pharma, diagnostic labs, home care, healthtech).

## Tech Stack (DO NOT deviate)

- Next.js 16 (App Router, NOT Pages Router, NOT Server Actions — use API routes)
- TypeScript 5 (strict mode)
- React 19
- Tailwind CSS 4 + shadcn/ui (button, card components)
- PostgreSQL + Prisma 7 ORM (use @prisma/adapter-pg with pg Pool for connection)
- Supabase Storage for file uploads (resumes, logos, documents)
- JWT (jsonwebtoken) + bcryptjs for authentication (HTTP-only cookies, 7-day expiry)
- Framer Motion for animations
- Lucide React for icons
- Zod for validation
- Path alias: @/* → ./src/*

## Database Schema (Prisma)

Create a `prisma/schema.prisma` with these exact models and enums:

### Enums:
- Role: JOB_SEEKER, EMPLOYER, ADMIN
- Gender: MALE, FEMALE, OTHER
- Category: DOCTOR, NURSE, PARAMEDIC, SUPPORT, ADMIN, OTHER
- Qualification: MBBS, MD, MS, DNB, DM, MCH, BDS, MDS, BAMS, BHMS, BPT, MPT, BSC_NURSING, MSC_NURSING, GNM, ANM, BPHARM, MPHARM, DMLT, BMLT, OTHER
- EmployerCategory: HOSPITAL, CLINIC, PHARMA, DIAGNOSTIC_LAB, HOME_CARE, RECRUITER_AGENCY, HEALTHTECH
- VerificationStatus: PENDING, SUBMITTED, UNDER_REVIEW, VERIFIED, REJECTED
- InstitutionType: PRIMARY_CARE, SECONDARY_CARE, TERTIARY_CARE
- EmploymentType: FULL_TIME, PART_TIME, CONTRACT, LOCUM
- JobStatus: DRAFT, ACTIVE, CLOSED, FILLED
- ApplicationStatus: PENDING, SHORTLISTED, SELECTED_FOR_INTERVIEW, OFFERED, REJECTED, POSITION_FILLED, WITHDRAWN

### Models (11 total):

1. **User** — id (uuid), email (unique, indexed), passwordHash, role (Role enum), emailVerified (DateTime?), otpCode?, otpExpiresAt?, resetToken?, resetTokenExp?, timestamps. Relations: jobSeekerProfile?, employerProfile?, communityPosts[], postLikes[], postComments[]

2. **JobSeekerProfile** — id (uuid), userId (unique, FK→User, cascade delete). Fields: fullName, gender?, age?, phone, photoUrl?, state, district, residenceAddress?, preferredDistricts String[], currentLocation, category (Category enum), qualification String, licenseNumber?, yearsExperience (default 0), skills String[], languagesKnown String[], degree?, collegeName?, yearOfPassing?, pastWorkDetails Json? (array of {organization, period, role}), resumeUrls String[], linkedinUrl?, openToFreelance (default false), openToWork (default true), jobAlertEnabled (default true), bio? (Text), availableFrom?, timestamps. Relations: applications[], savedJobs[], jobAlerts[]. Indexes on category, qualification, district, state.

3. **EmployerProfile** — id (uuid), userId (unique, FK→User, cascade delete). Fields: organizationName, logoUrl?, registrationNumber? (unique), category (EmployerCategory), institutionType? (InstitutionType), numberOfBeds?, address, district, state, mapLocationLink?, additionalLocations Json?, contactPerson, contactPhone, contactEmail?, website?, aboutInstitution? (Text), servicesProvided String[], departments String[], verified (default false), verificationStatus (VerificationStatus, default PENDING), mcaCertificateUrl?, utilityBillUrl?, ceaCertificateUrl?, timestamps. Relations: jobs[]. Indexes on [district, state], category.

4. **Job** — id (uuid), employerId (FK→EmployerProfile, cascade delete). Fields: title, category (Category), qualification String, description (Text), requirements? (Text), location, district, state, mapLocationLink?, employmentType (EmploymentType), isLocum (default false), numberOfVacancies (default 1), minExperience (default 0), maxExperience?, salaryMin? (Decimal 10,2), salaryMax? (Decimal 10,2), salaryNegotiable (default false), inTime?, outTime?, foodProvided (default false), accommodationProvided (default false), transportProvided (default false), otherBenefits String[], status (JobStatus, default DRAFT), expiresAt?, timestamps. Relations: applications[], savedBy[]. Indexes on [status, category], [district, state], qualification, employerId, createdAt, isLocum.

5. **Application** — id (uuid), jobId (FK→Job, cascade), jobSeekerId (FK→JobSeekerProfile, cascade), status (ApplicationStatus, default PENDING), coverLetter? (Text), appliedAt (default now), updatedAt. Unique constraint on [jobId, jobSeekerId]. Indexes on [jobId, status], jobSeekerId.

6. **SavedJob** — id, jobId, jobSeekerId, savedAt. Unique on [jobId, jobSeekerId].

7. **JobAlert** — id, jobSeekerId, categories Category[], qualifications String[], districts String[], isRead (default false), message?, jobId?, createdAt. Index on [jobSeekerId, isRead].

8. **CommunityPost** — id, authorId (FK→User, cascade), content (Text), imageUrls String[], category (Category), likesCount (default 0), timestamps. Relations: likes[], comments[]. Indexes on authorId, category, createdAt.

9. **PostLike** — id, postId (FK→CommunityPost, cascade), userId (FK→User, cascade), createdAt. Unique on [postId, userId]. Indexes on postId, userId.

10. **PostComment** — id, postId (FK→CommunityPost, cascade), userId (FK→User, cascade), content (Text), timestamps. Indexes on postId, userId.

11. **State** — id, name (unique), code (unique), districts[]. **District** — id, name, stateId (FK→State). Unique on [name, stateId], index on stateId.

## Authentication System

Build a custom JWT auth system (NOT NextAuth, NOT Supabase Auth):

### Library: src/lib/auth.ts
- hashPassword(password) → bcrypt hash with salt 12
- verifyPassword(password, hash) → bcrypt compare
- generateToken(payload: {userId, email, role}) → JWT sign with JWT_SECRET, 7-day expiry
- verifyToken(token) → JWT verify, return payload or null
- generateOTP() → 6-digit random number as string
- setAuthCookie(token) → HTTP-only cookie, secure in production, sameSite lax, 7 days, path /
- getAuthCookie() → read auth-token cookie
- removeAuthCookie() → delete auth-token cookie
- getCurrentUser() → verify cookie → fetch user with jobSeekerProfile and employerProfile
- requireAuth() → getCurrentUser or throw Unauthorized
- requireRole(roles[]) → requireAuth + role check or throw Forbidden
- isValidEmail(), isValidPhone() (Indian format: starts with 6-9, 10 digits), isValidPassword() (8+ chars, uppercase, lowercase, number)

### Auth Context: src/contexts/AuthContext.tsx
- Client-side React Context with: user, loading, login(), logout(), register()
- Fetches session from /api/auth/session on mount
- Provides user state across the app

## API Routes (35 total, all in src/app/api/)

Use Next.js API route handlers (route.ts with named exports GET, POST, PUT, DELETE). Every API that needs auth should read the JWT cookie, verify it, and check the role.

### Auth Routes (/api/auth/):
1. POST /login — Validate email+password, check emailVerified, generate JWT, set cookie, return user+profile based on role
2. POST /logout — Remove auth cookie
3. GET /session — Verify cookie, return user with role-based profile data
4. POST /register/professional — Create User (JOB_SEEKER) + JobSeekerProfile, hash password, generate OTP, send OTP email, set auth cookie
5. POST /register/employer — Create User (EMPLOYER) + EmployerProfile, same flow
6. POST /register/admin — Require ADMIN_SECRET in body, create User (ADMIN), OTP flow
7. POST /verify-otp — Verify OTP code, set emailVerified, send welcome email
8. POST /resend-otp — Generate new OTP, send email (prevent email enumeration — always return success)
9. POST /forgot-password — Find user by email, generate UUID resetToken with 1-hour expiry, send password reset email with link
10. POST /reset-password — Validate token + expiry, hash new password, clear token
11. POST /change-password — Authenticated, verify current password, hash new password
12. POST /delete-account — Authenticated, verify password, cascade delete user and all related data

### Job Routes (/api/jobs/):
13. GET / — List jobs with filters (search, category, district, state, qualification, employmentType, isLocum), include employer profile, sort by createdAt desc
14. GET /[id] — Single job with employer profile
15. POST /[id]/apply — Authenticated JOB_SEEKER, create Application with optional coverLetter
16. POST /[id]/save — Authenticated JOB_SEEKER, toggle save/unsave

### Employer Job Routes (/api/employer/jobs/):
17. POST / — Authenticated EMPLOYER, create job linked to employer profile
18. GET / — Authenticated EMPLOYER, get own jobs with application counts
19. GET /[jobId]/applicants — Authenticated EMPLOYER, get applicants for own job with seeker profiles

### Profile Routes (/api/profile/):
20. GET / — Authenticated, return profile based on role
21. PUT / — Authenticated, update profile based on role. For employers: if document URLs are uploaded, auto-set verificationStatus to SUBMITTED

### Admin Routes (/api/admin/, all require ADMIN role):
22. GET /stats — Counts of users, jobs, applications grouped by status, recent registrations
23. GET /applications — Paginated list with search, status, date range filters
24. GET /employers — Paginated list with search, state, district, category, date filters
25. GET /employers/[id] — Employer detail with all jobs
26. GET /jobs — Paginated list with search, state, district, category, status, date filters
27. GET /jobs/[id] — Job detail with applicants and their profiles
28. GET /job-seekers — Paginated list with search, state, district, category, qualification, date filters
29. GET /job-seekers/[id] — Job seeker detail with applications and jobs

### Community Routes (/api/community/posts/):
30. GET / — List posts with author info, likes count, comments count, user's like status. Optional category filter
31. POST / — Authenticated, create post with content, imageUrls (up to 4), category
32. DELETE /[id] — Authenticated, only author or ADMIN can delete
33. POST /[id]/like — Authenticated, toggle like/unlike using atomic transaction (create/delete PostLike + increment/decrement likesCount)
34. GET /[id]/comments — List comments with user info
35. POST /[id]/comments — Authenticated, add comment

### Upload Routes (/api/upload/):
36. POST /resume — Batch upload up to 5 files (PDF/DOC/DOCX, 5MB each) to Supabase Storage "resumes" bucket. Sanitize filenames, use userId in path
37. POST /employer — Authenticated EMPLOYER, upload logo or verification documents to Supabase Storage

### Other:
36. GET /seed — Seed database with test data: 1 employer (dummy@hospital.com / password123) with 5 sample healthcare jobs, 1 job seeker (testdoctor@medjobs.com / Test@1234) with full profile
37. GET /debug — Return DB connection status

## Frontend Pages

### Public Pages:
- **Home page** (/) — Hero section, job search bar, featured jobs, hospital carousel, stats counters, category cards, testimonials, CTA sections, how-it-works. Use Framer Motion for scroll animations. Teal/blue healthcare color scheme.
- **About** (/about) — Company info, mission, team
- **Contact** (/contact) — Contact form and info
- **Jobs** (/jobs) — Job search with filters sidebar (category, qualification, state, district, employment type, experience, salary range, locum toggle). Job cards with employer logo, title, location, salary, type. Click through to detail.
- **Job Detail** (/jobs/[id]) — Full job info, employer card, apply button, save button. Show similar jobs.
- **Job Seekers Landing** (/job-seekers) — Marketing page for professionals
- **Employers Landing** (/employers) — Marketing page for institutions
- **Community** (/community) — Feed with post cards, category filter tabs, create post button (opens modal), user profile sidebar. Posts show author info, content, images, like button with count, comments section (expandable).
- **Privacy** (/privacy), **Terms** (/terms) — Legal pages

### Auth Pages:
- **Login Professional** (/login/professional) — Email + password form, forgot password link, register link
- **Login Employer** (/login/employer) — Same layout, different register link
- **Register Professional** (/register/professional) — Multi-section form: personal details, professional details (category, qualification, experience, skills), education, location (state→district dynamic dropdown), resume upload (drag-and-drop, multi-file), past work experience (dynamic add/remove rows). On submit → create account → redirect to OTP verification.
- **Register Employer** (/register/employer) — Organization details, category selection (show institution type + beds only for Hospital/Clinic), location with map link, additional locations (dynamic add/remove), contact details, logo upload. On submit → create account → redirect to OTP.
- **Register Admin** (/register/admin) — Standard form + ADMIN_SECRET field
- **Verify Email** (/verify-email) — 6-digit OTP input, resend button with cooldown timer
- **Forgot Password** (/forgot-password) — Email input, sends reset link
- **Reset Password** (/reset-password) — New password + confirm, reads token from URL params

### Dashboard — Job Seeker (/dashboard/jobseeker):
- Overview with stats (applications, saved jobs, profile completeness)
- Applications list with status badges
- Saved jobs
- Profile management

### Dashboard — Employer (/dashboard/employer):
- **Dashboard** (/) — Quick stats (total jobs, active jobs, total applicants), verification status widget, tips
- **Post Job** (/post-job) — Full job creation form
- **Manage Jobs** (/jobs) — List of employer's jobs with status, click to view applicants
- **Applicants** (/jobs/[jobId]/applicants) — Table of applicants with profile details, status update dropdown, resume download
- **Profile** (/profile) — Organization details form, verification status display, document upload (MCA certificate, utility bill, CEA certificate) → auto-sets status to SUBMITTED
- **Settings** (/settings) — Change password form, delete account with confirmation modal

### Admin Panel (/admin, protected by ADMIN role):
- **Layout** — Sidebar with 5 items (Dashboard, Applications, Jobs, Employers, Job Seekers) + main content area. If user is not ADMIN, redirect to /login/professional.
- **Dashboard** (/) — 6 stat cards (total users, jobs, applications, employers, active jobs, pending applications), jobs by status chart, applications by status, recent registrations, recent jobs
- **Applications** (/applications) — Paginated data table with search, status filter, date range filter
- **Employers** (/employers) — Paginated list with search, state, district, category, date filters. Click row → /employers/[id] detail page showing full profile + their jobs
- **Jobs** (/jobs) — Paginated list with search, state, district, category, status, date filters. Click row → /jobs/[id] detail showing full job + applicants table
- **Job Seekers** (/job-seekers) — Paginated list with search, state, district, category, qualification, date filters. Click row → /job-seekers/[id] detail showing full profile + applications

### Reusable Admin Components:
- AdminSidebar — 5-item navigation with active state
- AdminDataTable — Generic paginated table component
- AdminStatCard — Stat card with icon, value, label, trend
- AdminFilterBar — Reusable filter bar with search input, state/district dropdowns (linked — selecting state filters districts), category dropdown, date range picker. Pass available filters as props.

## Layout & Navigation

### Header (src/components/layout/header.tsx):
- Logo "MedJobs" links to /
- Nav links: Home, Find Jobs, Community, For Employers, About
- Login button with dropdown: "Professional" → /login/professional, "Employer" → /login/employer
- When logged in: show user name + role badge, dashboard link, logout button

### Footer (src/components/layout/footer.tsx):
- Company info, quick links, contact info, social links

### Layout Content (src/components/layout/layout-content.tsx):
- If current path starts with /admin → render children WITHOUT header/footer (admin has its own sidebar layout)
- Otherwise → render Header + children + Footer

### Root Layout (src/app/layout.tsx):
- Wrap everything in: AuthProvider → LayoutContent

## Constants & Data Files

### src/lib/constants.ts:
- Job categories with labels and icons
- Medical qualifications list
- India states array (22+ states)
- State-to-districts mapping (300+ districts)
- Skills by category (Doctor skills, Nurse skills, etc.)
- Employment types
- Languages (English, Hindi, Tamil, Telugu, etc.)

### src/lib/qualifications_data.ts:
- Comprehensive medical qualifications with full names, categories, and descriptions

## Styling Guidelines

- Primary colors: Teal (teal-600, teal-700) and Blue (blue-600, blue-700)
- Background: White and gray-50
- Cards: White with subtle shadows and rounded-xl
- Buttons: Teal gradient for primary, gray for secondary
- Forms: Clean with labels, proper validation messages, loading states
- Tables: Striped rows, hover states, responsive
- Responsive: Mobile-first, works on all screen sizes
- Animations: Subtle Framer Motion fadeIn/slideUp on scroll for home page sections

## Database Connection

### src/lib/db.ts:
Use PrismaPg adapter with pg Pool:
```typescript
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })
```
Use global singleton pattern for dev hot reloading.

### src/lib/supabase.ts:
```typescript
import { createClient } from '@supabase/supabase-js'
export const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
```

## Environment Variables Needed:
- DATABASE_URL (PostgreSQL connection string)
- JWT_SECRET (random 32+ char string)
- ADMIN_SECRET (for admin registration)
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- NEXT_PUBLIC_APP_URL (default: http://localhost:3000)

## Testing Setup

Set up Vitest for unit/API tests and Playwright for E2E tests:

### Vitest (vitest.config.ts):
- Use jsdom environment
- Path alias matching Next.js config
- Setup file at tests/setup.ts
- Test files in tests/ directory

### Test Helpers (tests/helpers/):
- mock-prisma.ts — Mock Prisma client using vitest
- mock-auth.ts — Mock auth functions (getCurrentUser, requireAuth, etc.)
- mock-supabase.ts — Mock Supabase client
- mock-request.ts — Helper to create mock NextRequest objects
- fixtures.ts — Test data factories for users, profiles, jobs, applications

### Write tests for:
- All 12 auth API routes
- All job CRUD operations
- All admin API routes
- Community post/like/comment APIs
- File upload APIs
- Profile get/update APIs
- Auth helper functions
- Constants validation

### Playwright (playwright.config.ts):
- Base URL: localhost:3000
- E2E specs in e2e/ directory
- Auth fixture for logged-in state
- Test: home page, navigation, auth flows, job search, community, admin panel, responsive design, password reset

## Package.json Scripts:
```json
{
  "dev": "next dev",
  "build": "prisma generate && next build",
  "postinstall": "prisma generate",
  "start": "next start",
  "lint": "eslint",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:unit": "vitest run tests/unit",
  "test:api": "vitest run tests/api",
  "e2e": "playwright test",
  "e2e:headed": "playwright test --headed",
  "test:all": "vitest run && playwright test"
}
```

## IMPORTANT IMPLEMENTATION NOTES:

1. Use Next.js App Router ONLY — no pages directory
2. All API routes use route.ts with named exports (GET, POST, etc.), NOT Server Actions
3. Client components must have "use client" directive
4. Use Prisma with @prisma/adapter-pg (NOT direct Prisma connection)
5. All database operations through Prisma, never raw SQL
6. File uploads go to Supabase Storage, NOT local filesystem
7. Auth cookies are HTTP-only — frontend cannot read them directly, must call /api/auth/session
8. Admin routes check for ADMIN role in the JWT payload
9. Community likes use atomic transactions (create PostLike + increment likesCount in one transaction)
10. State/district dropdowns are linked — selecting a state filters the available districts
11. Employer verification: upload documents → auto-set verificationStatus to SUBMITTED
12. Prevent email enumeration in forgot-password and resend-otp (always return success)
13. Password validation: 8+ chars, 1 uppercase, 1 lowercase, 1 number
14. Phone validation: Indian format (starts with 6-9, 10 digits)
15. Resume upload is unauthenticated (by design, used during registration before account exists)

Build the ENTIRE application including all files, components, API routes, database schema, tests, and configurations. Do not skip any feature or create placeholder implementations.
```

---

## How to Use This Prompt

1. Open a terminal in an empty directory
2. Run `npx create-next-app@latest medjobs --typescript --tailwind --app --src-dir --import-alias "@/*"`
3. `cd medjobs`
4. Open Claude Code: `claude`
5. Paste the entire prompt above
6. Claude Code will build the full application
7. Follow the README.md instructions for environment setup

> **Note**: The prompt is comprehensive enough to regenerate approximately 95% of the codebase. Some visual polish, specific content text, and edge cases may need manual refinement after the initial generation.
