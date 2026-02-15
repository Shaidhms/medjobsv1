# CLAUDE.md - MedJobs v1 Project Context

> Last Updated: February 13, 2026 (Revision 3)
> Consolidated from all active development sessions (4+ sessions tracked)

---

## Project Overview

**MedJobs** is a healthcare job marketplace platform connecting medical professionals (doctors, nurses, paramedics, support staff) with healthcare institutions (hospitals, clinics, pharma, diagnostic labs, home care, healthtech) across India. Built with Next.js 16 App Router, PostgreSQL via Prisma ORM, Supabase for file storage, and deployed on Vercel.

---

## Tech Stack

| Layer            | Technology                                      |
|------------------|------------------------------------------------|
| Framework        | Next.js 16.0.10 (App Router)                   |
| Language         | TypeScript 5 (strict mode)                      |
| UI Library       | React 19.2.1                                    |
| Styling          | Tailwind CSS 4 + shadcn/ui                      |
| Database         | PostgreSQL + Prisma 7.1.0                       |
| File Storage     | Supabase Storage (resumes, logos, documents)     |
| Auth             | JWT (jsonwebtoken) + bcryptjs                   |
| Validation       | Zod 4.2.0                                       |
| Animation        | Framer Motion 12.23.26                          |
| Icons            | Lucide React                                    |

---

## Commands

```bash
npm run dev             # Start dev server (localhost:3000)
npm run build           # prisma generate + next build
npm run start           # Start production server
npm run lint            # ESLint
npx prisma migrate dev  # Run database migrations
npx prisma generate     # Regenerate Prisma client
```

---

## Project Structure

```
src/
├── app/                                # Next.js App Router
│   ├── layout.tsx                      # Root layout (AuthProvider > LayoutContent)
│   ├── page.tsx                        # Home page
│   ├── about/                          # About page
│   ├── contact/                        # Contact page
│   ├── community/page.tsx              # Community feed (posts, likes, comments)
│   ├── jobs/
│   │   ├── page.tsx                    # Browse/search jobs with filters
│   │   └── [id]/page.tsx               # Job detail
│   ├── job-seekers/                    # Job seekers landing page
│   ├── employers/                      # Employers landing page
│   ├── login/
│   │   ├── professional/               # Professional login
│   │   └── employer/                   # Employer login
│   ├── register/
│   │   ├── professional/               # Professional registration (resume upload, past work)
│   │   ├── employer/                   # Employer registration (logo upload, multi-location)
│   │   └── admin/                      # Admin registration (secret key required)
│   ├── verify-email/                   # OTP email verification
│   ├── forgot-password/                # Forgot password page (enter email)
│   ├── reset-password/                 # Reset password page (token from email)
│   ├── dashboard/
│   │   ├── jobseeker/                  # Dashboard, profile, applications, saved jobs
│   │   └── employer/
│   │       ├── page.tsx                # Dashboard with stats + verification status
│   │       ├── post-job/               # Post new job
│   │       ├── jobs/                   # Manage jobs + view applicants
│   │       ├── profile/                # Organization profile + document upload
│   │       └── settings/               # Change password + delete account
│   ├── admin/                          # Admin panel (RBAC protected)
│   │   ├── layout.tsx                  # Admin layout with sidebar, role check
│   │   ├── page.tsx                    # Admin dashboard (stats, charts, recent data)
│   │   ├── applications/               # All applications (paginated, filtered)
│   │   ├── employers/                  # Employers list + [id] detail view
│   │   ├── jobs/                       # Jobs list + [id] detail with applicants
│   │   └── job-seekers/                # Job seekers list + [id] detail
│   ├── privacy/                        # Privacy policy
│   ├── terms/                          # Terms of service
│   └── api/                            # API routes (37 endpoints)
│       ├── auth/
│       │   ├── login/                  # POST login with role-based response
│       │   ├── logout/                 # POST logout
│       │   ├── session/                # GET session with role-based profile
│       │   ├── register/professional/  # POST professional registration
│       │   ├── register/employer/      # POST employer registration
│       │   ├── register/admin/         # POST admin registration (secret key)
│       │   ├── verify-otp/             # POST OTP verification
│       │   ├── resend-otp/             # POST resend OTP
│       │   ├── forgot-password/        # POST send reset email
│       │   ├── reset-password/         # POST reset with token
│       │   ├── change-password/        # POST change password (authenticated)
│       │   └── delete-account/         # POST delete account (password confirm)
│       ├── jobs/                       # GET list, GET [id], POST apply, POST save
│       ├── employer/jobs/              # POST create, GET list, GET [id]/applicants
│       ├── profile/                    # GET + PUT profile (role-based)
│       ├── admin/
│       │   ├── stats/                  # GET platform statistics
│       │   ├── applications/           # GET paginated + filtered
│       │   ├── employers/              # GET list + GET [id] detail
│       │   ├── jobs/                   # GET list + GET [id] detail
│       │   └── job-seekers/            # GET list + GET [id] detail
│       ├── community/posts/            # GET list, POST create, DELETE [id], POST [id]/like, GET/POST [id]/comments
│       ├── upload/
│       │   ├── resume/                 # POST batch upload → Supabase
│       │   └── employer/               # POST logo/doc upload → Supabase
│       ├── seed/                       # GET database seeding
│       └── debug/                      # GET DB connection debug
├── components/
│   ├── home/                           # 11 home page section components
│   ├── layout/
│   │   ├── header.tsx                  # Nav with login dropdown (Professional/Employer)
│   │   ├── footer.tsx                  # Footer
│   │   └── layout-content.tsx          # Admin vs public layout switching
│   ├── admin/
│   │   ├── admin-sidebar.tsx           # 5-item nav (Dashboard, Applications, Jobs, Employers, Job Seekers)
│   │   ├── admin-data-table.tsx        # Generic data table with pagination
│   │   ├── admin-stat-card.tsx         # Stat card component
│   │   └── admin-filter-bar.tsx        # Reusable filter bar (search, state, district, category, date range)
│   ├── community/
│   │   ├── post-card.tsx               # Post with likes, comments, delete
│   │   ├── create-post-modal.tsx       # Create post with images
│   │   ├── comment-section.tsx         # Expandable comments
│   │   ├── community-profile.tsx       # User profile sidebar
│   │   └── category-filter.tsx         # Category filter buttons
│   └── ui/                             # button.tsx, card.tsx (shadcn/ui)
├── contexts/
│   └── AuthContext.tsx                  # JWT auth state, login/logout/register
├── lib/
│   ├── auth.ts                         # JWT verify/sign utilities
│   ├── prisma.ts                       # Prisma client singleton
│   ├── db.ts                           # Database connection helpers
│   ├── supabase.ts                     # Supabase client init
│   ├── constants.ts                    # Categories, qualifications, states/districts, skills
│   ├── qualifications_data.ts          # Full medical qualifications dataset
│   └── utils.ts                        # cn() utility
```

---

## Database Schema (Prisma)

### Models (11 total)
- **User** - Auth (email, passwordHash, role, OTP, resetToken/Exp, community relations)
- **JobSeekerProfile** - Professional profile (qualifications, experience, skills, `resumeUrls[]`, pastWorkDetails JSON, location preferences)
- **EmployerProfile** - Institution (category, institutionType, beds, departments, `verificationStatus`, document URLs: mca/utility/cea)
- **Job** - Job posting (title, category, qualification, employment type, salary, location, amenities, status)
- **Application** - Application with status tracking
- **SavedJob** - Bookmarked jobs
- **JobAlert** - Alert preferences
- **CommunityPost** - Posts (content, imageUrls[], category, likesCount)
- **PostLike** - Likes (unique per user per post, atomic transactions)
- **PostComment** - Comments (content, timestamps)
- **State/District** - India location data

### Key Enums
- Role: JOB_SEEKER, EMPLOYER, ADMIN
- Category: DOCTOR, NURSE, PARAMEDIC, SUPPORT, ADMIN, OTHER
- EmployerCategory: HOSPITAL, CLINIC, PHARMA, DIAGNOSTIC_LAB, HOME_CARE, RECRUITER_AGENCY, HEALTHTECH
- VerificationStatus: PENDING, SUBMITTED, UNDER_REVIEW, VERIFIED, REJECTED
- EmploymentType: FULL_TIME, PART_TIME, CONTRACT, LOCUM
- ApplicationStatus: PENDING, SHORTLISTED, SELECTED_FOR_INTERVIEW, OFFERED, REJECTED, POSITION_FILLED, WITHDRAWN

---

## Session Change Log

### Session 1 (Dec 22, 2025) - Initial Launch [PUSHED]
- Full platform launch: 84 files, 20,609 lines
- Auth system (JWT + OTP email verification)
- Job search, listing, detail, apply, save
- Dual dashboards (jobseeker + employer)
- Home page with all sections
- Prisma schema + PostgreSQL
- Vercel deployment fixes

### Session 2 (Feb 3, 2026) - Feature Expansion [COMMITTED, NOT PUSHED]
- Job seekers landing page
- Database seeding (`/api/seed`)
- Qualifications dataset
- Content overhaul (jobs, terms, privacy, footer)
- Constants expansion (states/districts, skills)

### Session 3 (Feb 2026) - Current Uncommitted Changes [46 new + 22 modified files]

**Authentication Expansion:**
- Forgot password flow: `/forgot-password` page → `/api/auth/forgot-password` → email with reset link
- Reset password flow: `/reset-password` page → `/api/auth/reset-password` → validates token
- Change password API: `/api/auth/change-password` (authenticated, validates current password)
- Delete account API: `/api/auth/delete-account` (password confirmation, cascading delete)
- Admin registration: `/register/admin` page + `/api/auth/register/admin` (secret key required)
- Password reset flow with 1-hour expiry token
- Login/session APIs: now return role-based profile data (different response for JS/Employer/Admin)

**Admin Dashboard (FULL BUILD):**
- Dashboard page with 6 stat cards, jobs/applications by status, recent registrations/jobs
- Applications list: paginated, filterable by search/status/date
- Employers list: paginated, filterable by search/state/district/category/date + [id] detail with jobs
- Jobs list: paginated, filterable by search/state/district/category/status/date + [id] detail with applicants
- Job Seekers list: paginated, filterable by search/state/district/category/qualification/date + [id] detail with applications
- 8 admin API routes (all ADMIN-role protected): stats, applications, employers/[id], jobs/[id], job-seekers/[id]
- AdminFilterBar: reusable filter component with dynamic state/district linking
- All pages: loading skeletons, error handling, click-through navigation

**Community Feature (FULL BUILD):**
- Community page with feed, category filter, profile sidebar, guidelines
- Create post modal: category selection, content, image URLs (up to 4), preview
- Post card: author info, category badge, images, like/unlike (optimistic updates), comments count, delete (owner/admin)
- Comment section: expandable, add comment, time formatting
- Community profile: shows user info based on role (JS vs Employer)
- 4 API routes: GET/POST posts, DELETE posts/[id], POST toggle like (atomic), GET/POST comments

**Employer Dashboard Expansion:**
- Profile page: organization details, verification status, document upload (MCA, utility bill, CEA)
- Settings page: change password, delete account with confirmation modal
- Dashboard: quick stats, verification status widget, tips
- Profile API (PUT): role-based updates, auto-sets verificationStatus to SUBMITTED on doc upload

**File Upload System:**
- `/api/upload/resume` - Batch upload (up to 5 files, PDF/DOC/DOCX, 5MB each) → Supabase
- `/api/upload/employer` - Logo + document upload (auth-protected, EMPLOYER role) → Supabase
- Professional registration: drag-and-drop multi-resume upload with previews
- Employer registration: logo upload + additional locations dynamic form

**Schema Changes:**
- `resumeUrl String?` → `resumeUrls String[]`
- New VerificationStatus enum, DIAGNOSTIC_LAB in EmployerCategory
- EmployerProfile: verificationStatus, mcaCertificateUrl, utilityBillUrl, ceaCertificateUrl
- Community models: CommunityPost, PostLike, PostComment with indexes
- User: community relations
- Seed data extended: 5 sample jobs, test job seeker with work history

**Header:** Login dropdown (Professional/Employer), Community nav link

---

## Warnings & Action Items

1. **Unpushed commit** (`82bae9e`): Feb 3 commit not pushed to origin/main
2. **Uncommitted changes**: 46 new + 22 modified files across multiple features
3. **Breaking migration**: `resumeUrl` → `resumeUrls`, VerificationStatus enum, Community models, DIAGNOSTIC_LAB → run `npx prisma migrate dev`
4. **Environment vars needed**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `ADMIN_SECRET` (for admin registration)
5. **Supabase Storage buckets**: Create `resumes`, `logos`, `documents` in Supabase dashboard
6. **Test data in code**: `src/app/register/professional/page.tsx` has hardcoded test credentials - REMOVE before production
7. **Resume upload unauthenticated**: `/api/upload/resume` has no auth check (by design for registration)
8. **Admin panel read-only**: No edit/delete/suspend functionality yet (view-only)

---

## Architecture Decisions

- **Auth**: Custom JWT with HTTP-only cookies, role-based API responses
- **API Pattern**: Next.js API routes (not Server Actions)
- **State Management**: React Context (AuthContext)
- **File Storage**: Supabase Storage (resumes, logos, documents buckets)
- **Community**: Database-backed posts with optimistic UI for likes
- **Admin**: RBAC via AuthContext, separate layout, comprehensive filter system
- **Employer Verification**: Document upload → auto SUBMITTED → admin review → VERIFIED/REJECTED
- **Password Reset**: UUID token with 1-hour expiry, styled email template
- **Search**: Client-side filtering (no full-text search yet)
- **India-Focused**: State/district data, medical qualifications, Indian languages

---

## Coding Conventions

- Path alias: `@/*` → `./src/*`
- Components: PascalCase, one component per file
- API routes: `route.ts` with named exports (GET, POST, PUT, DELETE)
- Styling: Tailwind utility classes, `cn()` from `@/lib/utils`
- Database: Prisma client from `@/lib/prisma` (singleton)
- File uploads: Supabase from `@/lib/supabase`, sanitized filenames, userId in path
- Admin components: Prefixed with `Admin` (AdminSidebar, AdminDataTable, AdminStatCard, AdminFilterBar)
- Community components: Separate folder, self-contained with API hooks
- Auth APIs: Always verify token, role-based guards, prevent email enumeration

---

## Key Integrations

| Service    | Purpose                              | Status     |
|------------|-------------------------------------|------------|
| PostgreSQL | Primary database                     | Active     |
| Prisma     | ORM + migrations                     | Active     |
| Supabase   | File storage (resumes, logos, docs)   | Active     |
| Vercel     | Hosting + deployment                 | Active     |
| JWT        | Authentication tokens                | Active     |
