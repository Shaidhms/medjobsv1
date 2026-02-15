# 🏥 MedJobs Platform - Technical Architecture Document

> 💡 **Quick Info**
> Version: 1.0
> Date: December 1, 2025
> Status: Ready for Implementation

---

## 📋 Table of Contents

Use Notion's `/table` command to auto-generate this after pasting all content.

---

# 1. 🛠️ TECH STACK RECOMMENDATION

## 1.1 Evaluated Options

| Stack Option | Frontend | Backend | Database | Deployment | Use Case Fit |
| --- | --- | --- | --- | --- | --- |
| **Option A (MERN)** | React + Vite | Node.js + Express | MongoDB | Vercel/Railway | Rapid prototyping, flexible schema |
| **Option B (Modern)** ✅ | Next.js 14+ | Next.js API Routes | PostgreSQL + Prisma | Vercel | Full-stack framework, SEO-critical |
| **Option C (Enterprise)** | React/Next.js | NestJS | PostgreSQL + TypeORM | AWS ECS/Kubernetes | Large-scale, microservices-ready |

---

## 1.2 ⭐ Recommended Stack: Option B (Modern Next.js)

### Frontend
- **Next.js 14+** (App Router)
- React Server Components
- TailwindCSS + shadcn/ui
- Framer Motion (animations)

### Backend
- **Next.js API Routes** / Server Actions
- TypeScript strict mode
- Zod for validation

### Database
- **PostgreSQL 15+**
- Prisma ORM
- Row-level security policies

### Authentication
- **NextAuth.js v5** (Auth.js)
- JWT + secure HTTP-only cookies
- Role-based access control (RBAC)

### File Storage
- **Cloudinary / AWS S3**
- Profile photos, resumes, certificates

### Search
- **PostgreSQL Full-Text Search**
- Later: Elasticsearch/Algolia if needed

### Email
- **Resend / SendGrid**
- Transactional emails, notifications

### Deployment
- **Vercel** (Frontend + API)
- **Neon/Supabase** (PostgreSQL)
- **Redis Cloud** (caching, sessions)

### Monitoring
- **Sentry** (error tracking)
- **Vercel Analytics** (performance)

---

### 💡 Why This Stack?

> ✅ **SEO-Critical:** Healthcare job listings need Google discoverability → Next.js SSR/SSG
>
> ✅ **Mobile-First:** React Server Components reduce client JS → faster mobile load times
>
> ✅ **Type Safety:** TypeScript + Prisma + Zod = end-to-end type safety
>
> ✅ **Developer Velocity:** Integrated solution reduces integration complexity
>
> ✅ **Cost-Effective:** Vercel free tier for MVP, scales linearly
>
> ✅ **Healthcare Compliance:** PostgreSQL ACID transactions, audit logs ready

---

# 2. 🏗️ SYSTEM ARCHITECTURE

## 2.1 High-Level Architecture Diagram

```
┌───────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                               │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐              │
│  │   Mobile    │  │   Tablet    │  │   Desktop    │              │
│  │  (iOS/And)  │  │   Browser   │  │   Browser    │              │
│  └──────┬──────┘  └──────┬──────┘  └──────┬───────┘              │
│         └─────────────────┴────────────────┘                       │
│                           │                                        │
│                    HTTPS (TLS 1.3)                                │
│                           │                                        │
└───────────────────────────┼────────────────────────────────────────┘
                            │
                            ▼
┌───────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                             │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │                    NEXT.JS 14+ APP                          │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │   │
│  │  │   Pages/UI   │  │ Server Comp. │  │  API Routes     │  │   │
│  │  │  (RSC/Client)│  │  (Data Fetch)│  │  /api/*         │  │   │
│  │  └──────────────┘  └──────────────┘  └─────────────────┘  │   │
│  │         │                   │                  │           │   │
│  │         └───────────────────┴──────────────────┘           │   │
│  │                           │                                │   │
│  │                ┌──────────▼──────────┐                     │   │
│  │                │  Middleware Layer   │                     │   │
│  │                │  - Auth Check       │                     │   │
│  │                │  - Rate Limiting    │                     │   │
│  │                │  - CORS             │                     │   │
│  │                └──────────┬──────────┘                     │   │
│  └───────────────────────────┼────────────────────────────────┘   │
└────────────────────────────┼──────────────────────────────────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
          ▼                  ▼                  ▼
┌──────────────────┐ ┌──────────────┐ ┌─────────────────┐
│   PostgreSQL     │ │    Redis     │ │  File Storage   │
│                  │ │              │ │  (S3/Cloudinary)│
│  - User data     │ │  - Sessions  │ │                 │
│  - Jobs          │ │  - Cache     │ │  - Resumes      │
│  - Applications  │ │  - Rate lim. │ │  - Certificates │
│  - Hospitals     │ │              │ │  - Photos       │
└──────────────────┘ └──────────────┘ └─────────────────┘
```

---

## 2.2 📂 Core Modules Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth routes group
│   │   ├── login/
│   │   ├── register/
│   │   └── verify-email/
│   ├── (public)/                 # Public routes
│   │   ├── page.tsx              # Home page
│   │   ├── about/
│   │   └── jobs/                 # Public job listings
│   ├── (job-seeker)/             # Protected: Job seekers
│   │   ├── dashboard/
│   │   ├── profile/
│   │   ├── applications/
│   │   └── saved-jobs/
│   ├── (employer)/               # Protected: Hospitals
│   │   ├── dashboard/
│   │   ├── post-job/
│   │   ├── applications/
│   │   └── candidates/
│   └── api/                      # API routes
│       ├── auth/
│       ├── jobs/
│       ├── applications/
│       └── users/
├── components/                   # Reusable components
│   ├── ui/                       # shadcn/ui primitives
│   ├── layout/                   # Header, Footer, Nav
│   ├── job/                      # Job cards, filters
│   └── forms/                    # Form components
├── lib/                          # Core utilities
│   ├── prisma.ts                 # Prisma client
│   ├── auth.ts                   # Auth config
│   ├── validations/              # Zod schemas
│   └── utils.ts
└── types/                        # TypeScript definitions
```

---

# 3. 🗄️ DATABASE SCHEMA

## 3.1 Entity Relationship Diagram

```
┌─────────────────────────┐
│        User              │
├─────────────────────────┤
│ id: UUID (PK)           │
│ email: String (UNIQUE)  │
│ passwordHash: String    │
│ role: Enum              │──┐
│   - JOB_SEEKER          │  │
│   - EMPLOYER            │  │
│   - ADMIN               │  │
│ emailVerified: DateTime │  │
│ createdAt: DateTime     │  │
│ updatedAt: DateTime     │  │
└────────┬────────────────┘  │
         │                   │
         │ 1:1               │ 1:1
         ▼                   ▼
┌─────────────────────────┐ ┌──────────────────────────┐
│   JobSeekerProfile      │ │   EmployerProfile        │
├─────────────────────────┤ ├──────────────────────────┤
│ id: UUID (PK)           │ │ id: UUID (PK)            │
│ userId: UUID (FK)       │ │ userId: UUID (FK)        │
│ fullName: String        │ │ hospitalName: String     │
│ specialization: Enum    │ │ registrationNumber: Str  │
│ licenseNumber: String   │ │ address: String          │
│ yearsExperience: Int    │ │ city: String             │
│ phone: String           │ │ state: String            │
│ resumeUrl: String       │ │ contactPerson: String    │
│ photoUrl: String        │ │ contactPhone: String     │
│ availableFrom: DateTime │ │ logoUrl: String          │
│ currentLocation: String │ │ verified: Boolean        │
│ preferredLocations: []  │ │ createdAt: DateTime      │
│ bio: Text               │ └──────────┬───────────────┘
│ skills: String[]        │            │
│ createdAt: DateTime     │            │ 1:N
└────────┬────────────────┘            │
         │                             │
         │ 1:N                         ▼
         │                  ┌──────────────────────────┐
         │                  │      Job                 │
         │                  ├──────────────────────────┤
         │                  │ id: UUID (PK)            │
         │                  │ employerId: UUID (FK)    │
         │                  │ title: String            │
         │                  │ specialization: Enum     │
         │                  │ description: Text        │
         │                  │ requirements: Text       │
         │                  │ location: String         │
         │                  │ city: String             │
         │                  │ state: String            │
         │                  │ employmentType: Enum     │
         │                  │   - FULL_TIME            │
         │                  │   - PART_TIME            │
         │                  │   - CONTRACT             │
         │                  │   - LOCUM                │
         │                  │ salaryMin: Decimal       │
         │                  │ salaryMax: Decimal       │
         │                  │ benefits: String[]       │
         │                  │ status: Enum             │
         │                  │   - DRAFT                │
         │                  │   - ACTIVE               │
         │                  │   - CLOSED               │
         │                  │ expiresAt: DateTime      │
         │                  │ createdAt: DateTime      │
         │                  │ updatedAt: DateTime      │
         │                  └────────┬─────────────────┘
         │                           │
         │                           │ N:M
         │                           │
         └───────────┐               │
                     │               │
                     ▼               ▼
              ┌──────────────────────────────┐
              │      Application             │
              ├──────────────────────────────┤
              │ id: UUID (PK)                │
              │ jobId: UUID (FK)             │
              │ jobSeekerId: UUID (FK)       │
              │ status: Enum                 │
              │   - PENDING                  │
              │   - SHORTLISTED              │
              │   - INTERVIEWING             │
              │   - OFFERED                  │
              │   - REJECTED                 │
              │   - WITHDRAWN                │
              │ coverLetter: Text            │
              │ appliedAt: DateTime          │
              │ updatedAt: DateTime          │
              └──────────────────────────────┘
```

---

## 3.2 Prisma Schema (Core Entities)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  JOB_SEEKER
  EMPLOYER
  ADMIN
}

enum Specialization {
  GENERAL_MEDICINE
  SURGERY
  PEDIATRICS
  CARDIOLOGY
  ORTHOPEDICS
  NEUROLOGY
  ANESTHESIOLOGY
  RADIOLOGY
  NURSING_ICU
  NURSING_ER
  NURSING_GENERAL
  PHARMACY
  LAB_TECHNICIAN
  OTHER
}

enum EmploymentType {
  FULL_TIME
  PART_TIME
  CONTRACT
  LOCUM
}

enum JobStatus {
  DRAFT
  ACTIVE
  CLOSED
}

enum ApplicationStatus {
  PENDING
  SHORTLISTED
  INTERVIEWING
  OFFERED
  REJECTED
  WITHDRAWN
}

model User {
  id            String    @id @default(uuid())
  email         String    @unique
  passwordHash  String
  role          Role
  emailVerified DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  jobSeekerProfile JobSeekerProfile?
  employerProfile  EmployerProfile?

  @@index([email])
}

model JobSeekerProfile {
  id                  String         @id @default(uuid())
  userId              String         @unique
  user                User           @relation(fields: [userId], references: [id], onDelete: Cascade)

  fullName            String
  specialization      Specialization
  licenseNumber       String?
  yearsExperience     Int            @default(0)
  phone               String
  resumeUrl           String?
  photoUrl            String?
  availableFrom       DateTime?
  currentLocation     String
  preferredLocations  String[]
  bio                 String?        @db.Text
  skills              String[]

  createdAt           DateTime       @default(now())
  updatedAt           DateTime       @updatedAt

  applications        Application[]
  savedJobs           SavedJob[]

  @@index([specialization])
  @@index([currentLocation])
}

model EmployerProfile {
  id                   String    @id @default(uuid())
  userId               String    @unique
  user                 User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  hospitalName         String
  registrationNumber   String    @unique
  address              String
  city                 String
  state                String
  contactPerson        String
  contactPhone         String
  logoUrl              String?
  verified             Boolean   @default(false)

  createdAt            DateTime  @default(now())
  updatedAt            DateTime  @updatedAt

  jobs                 Job[]

  @@index([city, state])
}

model Job {
  id              String         @id @default(uuid())
  employerId      String
  employer        EmployerProfile @relation(fields: [employerId], references: [id], onDelete: Cascade)

  title           String
  specialization  Specialization
  description     String         @db.Text
  requirements    String         @db.Text
  location        String
  city            String
  state           String
  employmentType  EmploymentType
  salaryMin       Decimal?       @db.Decimal(10, 2)
  salaryMax       Decimal?       @db.Decimal(10, 2)
  benefits        String[]
  status          JobStatus      @default(DRAFT)
  expiresAt       DateTime

  createdAt       DateTime       @default(now())
  updatedAt       DateTime       @updatedAt

  applications    Application[]
  savedBy         SavedJob[]

  @@index([status, specialization])
  @@index([city, state])
  @@index([employerId])
  @@index([createdAt])
}

model Application {
  id           String            @id @default(uuid())
  jobId        String
  job          Job               @relation(fields: [jobId], references: [id], onDelete: Cascade)
  jobSeekerId  String
  jobSeeker    JobSeekerProfile  @relation(fields: [jobSeekerId], references: [id], onDelete: Cascade)

  status       ApplicationStatus @default(PENDING)
  coverLetter  String?           @db.Text

  appliedAt    DateTime          @default(now())
  updatedAt    DateTime          @updatedAt

  @@unique([jobId, jobSeekerId])
  @@index([jobId, status])
  @@index([jobSeekerId])
}

model SavedJob {
  id          String           @id @default(uuid())
  jobId       String
  job         Job              @relation(fields: [jobId], references: [id], onDelete: Cascade)
  userId      String
  user        JobSeekerProfile @relation(fields: [userId], references: [id], onDelete: Cascade)

  savedAt     DateTime         @default(now())

  @@unique([jobId, userId])
}
```

---

# 4. 📡 API ENDPOINTS OVERVIEW

## 4.1 Authentication Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register new user (job seeker or employer) |
| POST | `/api/auth/login` | Login with email/password |
| POST | `/api/auth/logout` | Logout current user |
| GET | `/api/auth/me` | Get current user profile |
| POST | `/api/auth/verify-email` | Verify email with token |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password with token |

### Example: Register

```typescript
POST /api/auth/register

Body:
{
  "email": "doctor@example.com",
  "password": "SecurePass123!",
  "role": "JOB_SEEKER",
  "profileData": {
    "fullName": "Dr. John Smith",
    "specialization": "CARDIOLOGY",
    "phone": "+91 98765 43210"
  }
}

Response:
{
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 4.2 Job Seeker Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/jobs` | Search and filter jobs (public) |
| GET | `/api/jobs/:id` | Get job details |
| POST | `/api/applications` | Apply to a job |
| GET | `/api/applications/my` | Get my applications |
| DELETE | `/api/applications/:id` | Withdraw application |
| POST | `/api/saved-jobs` | Save a job |
| GET | `/api/saved-jobs` | Get saved jobs |
| PUT | `/api/profile/job-seeker` | Update profile |

---

## 4.3 Employer Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/jobs` | Create new job posting |
| PUT | `/api/jobs/:id` | Update job posting |
| DELETE | `/api/jobs/:id` | Delete job posting |
| GET | `/api/jobs/my` | Get my job postings |
| GET | `/api/applications/job/:jobId` | Get applications for a job |
| PUT | `/api/applications/:id/status` | Update application status |
| PUT | `/api/profile/employer` | Update hospital profile |

---

## 4.4 File Upload Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/upload/resume` | Upload resume (PDF, max 5MB) |
| POST | `/api/upload/photo` | Upload profile photo (JPG/PNG, max 2MB) |
| POST | `/api/upload/logo` | Upload hospital logo (JPG/PNG, max 2MB) |

---

# 5. 🎨 HOME PAGE UI/UX WIREFRAME

## 5.1 Mobile-First Layout (320px+)

### Header (Sticky)
- **Logo:** MedJobs
- **Menu:** Hamburger icon (☰)
- **Actions:** Login/Sign Up (collapsed in menu)

### Hero Section
- **Background:** Medical staff image with overlay
- **Headline:** "Find Your Dream Medical Career"
- **Subheadline:** "Connecting Healthcare Professionals with India's Leading Hospitals"
- **CTA Buttons:**
  - 🔵 "Looking for a Job?" (Primary)
  - 🟢 "Looking for Candidates?" (Secondary)

### About MedJobs Section
- **Heading:** "Who We Are"
- **Content:**
  - Mission statement (2-3 lines)
  - Core value proposition
  - Trust indicators

### Core Values Grid (2×2)
1. 🔒 **Trust** - Secure platform for healthcare professionals
2. ✓ **Verified Profiles** - All credentials verified
3. 🚀 **Speed** - Quick matching and hiring
4. 📊 **Transparency** - Clear salary and job details

### Statistics Section
- 10,000+ Job Seekers
- 500+ Hospitals
- 5,000+ Active Jobs
- 95% Success Rate

### Team Section
- **Heading:** "Meet Our Team"
- **Intro:** Brief team description
- **Cards:** Photo, Name, Title, Short Bio (repeat)

### Footer
- About Us
- Contact
- Terms & Conditions
- Privacy Policy
- Social Media Icons
- Copyright

---

## 5.2 Desktop Layout (1024px+)

### Header (Transparent → Solid on Scroll)
- Left: MedJobs Logo
- Center: Home | Jobs | About | Contact
- Right: [Login] [Sign Up]

### Hero Section (Full Width, Full Height)
- **Background:** Hero image with gradient overlay
- **Center Content:**
  - H1: "Find Your Dream Medical Career"
  - Subheadline
  - Two CTA cards side-by-side:
    - "Looking for a Job?" → /register/job-seeker
    - "Looking for Suitable Candidates?" → /register/employer

### About Section (Two Columns)
- Left: Illustration/Image
- Right: Text content

### Core Values (4 Columns)
- Equal width cards with icons, titles, descriptions

### Statistics (Horizontal Bar)
- 4 columns with big numbers + labels

### Team Section (4 Columns)
- Profile cards in grid layout

### Footer (Multi-column)
- Column 1: About
- Column 2: Resources
- Column 3: Legal
- Bottom: Copyright + Social icons

---

## 5.3 🎨 Design System

### Color Palette

**Primary Colors:**
- Primary Blue: `#0066CC` (Trust, Healthcare)
- Primary Dark: `#004A99`
- Primary Light: `#3385D6`

**Secondary Colors:**
- Accent Green: `#00C48C` (Success, Verification)
- Accent Orange: `#FF6B35` (Urgency, CTAs)

**Neutral Colors:**
- Dark Gray: `#1A1A1A` (Text)
- Medium Gray: `#666666` (Secondary text)
- Light Gray: `#F5F5F5` (Backgrounds)
- White: `#FFFFFF`

**Status Colors:**
- Success: `#00C48C`
- Warning: `#FFA500`
- Error: `#FF4444`
- Info: `#0066CC`

---

### Typography

**Font Family:**
- Headings: 'Inter', sans-serif (700, 600)
- Body: 'Inter', sans-serif (400, 500)

**Mobile Scale:**
- H1: 32px / 1.2 / 700
- H2: 24px / 1.3 / 600
- H3: 20px / 1.4 / 600
- Body: 16px / 1.6 / 400
- Small: 14px / 1.5 / 400

**Desktop Scale:**
- H1: 56px / 1.1 / 700
- H2: 40px / 1.2 / 600
- H3: 28px / 1.3 / 600
- Body: 18px / 1.6 / 400
- Small: 16px / 1.5 / 400

---

### Spacing System

**Base Unit:** 4px

**Mobile:**
- Section padding: 16px
- Component gap: 12px
- Element gap: 8px

**Desktop:**
- Section padding: 80px vertical, 120px horizontal
- Component gap: 24px
- Element gap: 16px

**Container:** max-width 1280px

---

### Component Specifications

#### Primary Button

```css
.btn-primary {
  background: linear-gradient(135deg, #0066CC 0%, #004A99 100%);
  color: #FFFFFF;
  padding: 16px 32px; /* mobile */
  padding: 20px 48px; /* desktop */
  border-radius: 8px;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0, 102, 204, 0.3);
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 102, 204, 0.4);
}
```

#### Card Component

```css
.card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transform: translateY(-4px);
}
```

---

### Responsive Breakpoints

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    screens: {
      'xs': '375px',   // Small mobile
      'sm': '640px',   // Mobile landscape
      'md': '768px',   // Tablet
      'lg': '1024px',  // Desktop
      'xl': '1280px',  // Large desktop
      '2xl': '1536px', // Extra large
    }
  }
}
```

---

# 6. 🔒 SECURITY & COMPLIANCE

## 6.1 Authentication Flow

```
1. User submits credentials
   ↓
2. Server validates (bcrypt hash compare)
   ↓
3. Generate JWT (15min access + 7day refresh)
   ↓
4. Store refresh token in HTTP-only cookie
   ↓
5. Return access token in response body
   ↓
6. Client stores access token in memory (React state)
   ↓
7. Each API call includes access token in header
   ↓
8. On 401: Use refresh token to get new access token
   ↓
9. On refresh token expiry: Force re-login
```

---

## 6.2 Security Checklist

- ✅ Password hashing: bcrypt (cost factor: 12)
- ✅ HTTPS only (HSTS headers)
- ✅ CSRF protection (token-based)
- ✅ XSS prevention (Content Security Policy)
- ✅ SQL injection prevention (Prisma parameterized queries)
- ✅ Rate limiting: 100 req/15min per IP
- ✅ Email verification required
- ✅ Employer verification (manual review)
- ✅ File upload validation (type, size, malware scan)
- ✅ CORS whitelist (no wildcard in production)
- ✅ Audit logs (user actions, data access)
- ✅ GDPR compliance (data export, deletion)
- ✅ Session management (max 5 concurrent sessions)

---

## 6.3 Role-Based Access Control (RBAC)

```typescript
const permissions = {
  JOB_SEEKER: [
    'jobs:read',
    'jobs:apply',
    'jobs:save',
    'profile:update:own',
    'applications:read:own',
  ],
  EMPLOYER: [
    'jobs:create',
    'jobs:update:own',
    'jobs:delete:own',
    'jobs:read',
    'applications:read:own',
    'applications:update:own',
    'profile:update:own',
  ],
  ADMIN: ['*'], // All permissions
};
```

---

# 7. ⚡ PERFORMANCE OPTIMIZATION

## 7.1 Performance Targets

| Metric | Mobile (3G) | Desktop (WiFi) |
| --- | --- | --- |
| FCP (First Contentful Paint) | < 2.0s | < 1.0s |
| LCP (Largest Contentful Paint) | < 3.0s | < 1.5s |
| TTI (Time to Interactive) | < 4.0s | < 2.0s |
| CLS (Cumulative Layout Shift) | < 0.1 | < 0.05 |
| Bundle Size (Initial) | < 150KB | < 200KB |

---

## 7.2 Optimization Techniques

### Frontend
- ✅ React Server Components (RSC) for static content
- ✅ Dynamic imports for routes (code splitting)
- ✅ Image optimization: Next.js Image component (WebP, AVIF)
- ✅ Font optimization: next/font with font subsetting
- ✅ CSS: TailwindCSS with PurgeCSS (production)
- ✅ Lazy loading: Intersection Observer for below-fold content

### Backend
- ✅ Database connection pooling (Prisma)
- ✅ Query optimization: Proper indexing, select specific fields
- ✅ Redis caching: Job listings (5min TTL), user sessions
- ✅ CDN: Static assets (Vercel Edge Network)
- ✅ API response compression (gzip/brotli)

---

## 7.3 Caching Strategy

**L1: Browser Cache** - Static assets (1 year)
**L2: CDN Cache** - Pages (5 minutes)
**L3: Redis Cache** - API responses (5-60 minutes)
**L4: Database Query Cache** - Prisma (session)

---

# 8. 📈 SCALABILITY ROADMAP

## Phase 1: MVP (0-1K users)

**Infrastructure:**
- Vercel (Next.js app)
- Neon PostgreSQL (Serverless)
- Redis Cloud (Free tier)

**💰 Estimated Cost:** $0-50/month

---

## Phase 2: Growth (1K-10K users)

**Infrastructure:**
- Vercel Pro (Auto-scaling)
- Neon PostgreSQL (Scale tier)
- Redis Cloud (Production tier)
- Cloudinary (Image CDN)
- Sentry (Error tracking)

**💰 Estimated Cost:** $200-500/month

---

## Phase 3: Scale (10K-100K users)

**Infrastructure:**
- Next.js (Frontend)
- NestJS (API Gateway)
  - Auth Service
  - Job Service
  - Application Service
  - Notification Service
- PostgreSQL (Primary)
- PostgreSQL (Read Replicas ×2)
- Elasticsearch (Search)
- Redis Cluster
- AWS S3 (File storage)

**💰 Estimated Cost:** $1,000-3,000/month

---

# 9. 🚀 DEPLOYMENT & DEVOPS

## 9.1 CI/CD Pipeline

```
1. Developer pushes to GitHub
   ↓
2. GitHub Actions triggered
   ├─ Run TypeScript type checking
   ├─ Run ESLint
   ├─ Run Prettier
   ├─ Run unit tests (Jest)
   ├─ Run integration tests (Playwright)
   └─ Build production bundle
   ↓
3. If main branch: Deploy to Vercel
   ├─ Run database migrations (Prisma)
   ├─ Deploy to preview URL
   └─ Promote to production after tests pass
   ↓
4. Post-deployment
   ├─ Run smoke tests
   ├─ Monitor Sentry for errors
   └─ Send Slack notification
```

---

## 9.2 Environment Variables

### Development (.env.local)

```bash
DATABASE_URL="postgresql://user:pass@localhost:5432/medjobs_dev"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="dev-secret-change-in-production"
CLOUDINARY_URL="cloudinary://api_key:api_secret@cloud_name"
REDIS_URL="redis://localhost:6379"
```

### Production (Vercel)

```bash
DATABASE_URL="postgresql://..."  # Neon connection string
NEXTAUTH_URL="https://medjobs.com"
NEXTAUTH_SECRET="<generated-secure-secret>"
CLOUDINARY_URL="cloudinary://..."
REDIS_URL="rediss://..."  # TLS connection
SENTRY_DSN="https://..."
```

---

## 9.3 Monitoring & Alerting

### Monitoring Stack
- 📊 **Vercel Analytics:** Performance metrics
- 🐛 **Sentry:** Error tracking, user feedback
- ⏱️ **Uptime Robot:** Endpoint availability (5min intervals)
- 🗄️ **PostgreSQL:** Query performance (Neon dashboard)
- 🔴 **Redis:** Memory usage, hit rate

### Alerts
- 🚨 Error rate > 1% → Slack + Email
- ⚠️ Response time > 3s → Slack
- 📈 Database CPU > 80% → Email
- 💾 Disk usage > 85% → Email

---

# 10. 📋 IMPLEMENTATION ROADMAP

## Phase 1: Foundation (Weeks 1-2)

### Week 1: Setup & Core Infrastructure

**Days 1-2: Project Initialization**
- [ ] Next.js 14 setup with TypeScript
- [ ] TailwindCSS + shadcn/ui installation
- [ ] Prisma setup with PostgreSQL
- [ ] Git repository + GitHub Actions

**Days 3-4: Database & Authentication**
- [ ] Prisma schema implementation
- [ ] Database migrations
- [ ] NextAuth.js configuration
- [ ] JWT token management

**Days 5-7: Home Page Implementation**
- [ ] Header component (responsive)
- [ ] Hero section with CTAs
- [ ] About section
- [ ] Values section
- [ ] Footer component

---

### Week 2: User Management

- [ ] Registration flow (job seeker + employer)
- [ ] Email verification system
- [ ] Login/logout functionality
- [ ] Profile pages (both roles)
- [ ] File upload (resume, photo, logo)

---

## Phase 2: Core Features (Weeks 3-4)

### Week 3: Job Management

- [ ] Job posting form (employer)
- [ ] Job listing page (public)
- [ ] Job detail page
- [ ] Search & filters
- [ ] Saved jobs functionality

---

### Week 4: Applications

- [ ] Application submission
- [ ] Application management (employer)
- [ ] Status updates
- [ ] Email notifications
- [ ] Application tracking (job seeker)

---

## Phase 3: Polish & Launch (Weeks 5-6)

### Week 5: Optimization

- [ ] SEO optimization (meta tags, sitemap, robots.txt)
- [ ] Performance tuning (bundle size, images)
- [ ] Mobile responsiveness testing
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Security audit

---

### Week 6: Pre-Launch

- [ ] User acceptance testing (UAT)
- [ ] Load testing (k6 or Artillery)
- [ ] Production deployment
- [ ] Monitoring setup
- [ ] Documentation (user guides, API docs)

---

## Phase 4: Post-Launch Enhancements (Weeks 7+)

### Priority 1
- [ ] Advanced search (Elasticsearch)
- [ ] Resume parser (AI-powered)
- [ ] Application analytics dashboard
- [ ] Bulk job posting
- [ ] Interview scheduling

### Priority 2
- [ ] Video profile introductions
- [ ] Skills assessment tests
- [ ] Salary insights/benchmarking
- [ ] Mobile app (React Native)
- [ ] WhatsApp/SMS notifications

---

# 11. 💰 COST ESTIMATION

## MVP Budget (6 months)

| Service | Plan | Monthly Cost | Notes |
| --- | --- | --- | --- |
| Vercel | Pro | $20 | Auto-scaling, edge functions |
| Neon PostgreSQL | Scale | $19 | 0.25 vCPU, 1GB RAM |
| Redis Cloud | Production | $0 | 30MB free tier sufficient |
| Cloudinary | Free | $0 | 25GB storage, 25GB bandwidth |
| Domain + SSL | Annual | $2 | .com domain via Cloudflare |
| Resend (Email) | Free | $0 | 100 emails/day |
| Sentry | Developer | $0 | 5K errors/month |
| **TOTAL** | | **$41/month** | |

---

## Growth Budget (10K users)

| Service | Plan | Monthly Cost |
| --- | --- | --- |
| Vercel | Pro | $50 |
| Neon PostgreSQL | Scale | $69 |
| Redis Cloud | Production | $47 |
| Cloudinary | Plus | $89 |
| Domain + SSL | Annual | $2 |
| Resend (Email) | Pro | $20 |
| Sentry | Team | $26 |
| **TOTAL** | | **$303/month** |

---

# 12. ⚠️ RISK MITIGATION

| Risk | Impact | Mitigation Strategy |
| --- | --- | --- |
| **Data breach** | Critical | Encryption at rest/transit, regular security audits, penetration testing |
| **Fake job postings** | High | Employer verification (manual review), require business registration docs |
| **Resume fraud** | High | License number verification, certificates upload + validation |
| **DDoS attacks** | Medium | Cloudflare proxy, rate limiting, DDoS protection (Vercel built-in) |
| **Database failure** | Critical | Automated backups (Neon), point-in-time recovery, failover replica |
| **Email deliverability** | Medium | SPF/DKIM/DMARC setup, warm-up email domain, monitor bounce rates |
| **Compliance (GDPR)** | High | Data processing agreement, right to erasure, data export, consent management |
| **Scalability bottlenecks** | Medium | Horizontal scaling (serverless), caching strategy, load testing |

---

# 13. 📚 TECHNICAL RESOURCES

## Recommended Reading for Dev Team

1. **Next.js 14 Documentation**
   https://nextjs.org/docs

2. **Prisma Best Practices**
   https://www.prisma.io/docs/guides/performance-and-optimization

3. **NextAuth.js v5 (Auth.js)**
   https://authjs.dev/getting-started

4. **TailwindCSS + shadcn/ui**
   https://ui.shadcn.com/

5. **Web Accessibility (WCAG 2.1)**
   https://www.w3.org/WAI/WCAG21/quickref/

6. **Mobile-First Design Principles**
   https://web.dev/mobile-first/

7. **PostgreSQL Indexing Strategies**
   https://www.postgresql.org/docs/current/indexes.html

8. **OWASP Top 10 (Security)**
   https://owasp.org/www-project-top-ten/

---

# APPENDIX A: Sample Code Snippets

## Middleware (Authentication + Rate Limiting)

```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, '15 m'),
});

export async function middleware(request: NextRequest) {
  // Rate limiting
  const ip = request.ip ?? 'anonymous';
  const { success } = await ratelimit.limit(ip);
  if (!success) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429 }
    );
  }

  // Auth check for protected routes
  const token = await getToken({ req: request });
  const isAuthPage = request.nextUrl.pathname.startsWith('/login');
  const isProtectedRoute = request.nextUrl.pathname.startsWith('/dashboard');

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (isAuthPage && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/register', '/api/:path*'],
};
```

---

## Optimized Job Search Query

```typescript
// lib/queries/jobs.ts
import { prisma } from '@/lib/prisma';
import type { Specialization, EmploymentType } from '@prisma/client';

export async function searchJobs({
  specialization,
  city,
  employmentType,
  page = 1,
  limit = 20,
}: {
  specialization?: Specialization;
  city?: string;
  employmentType?: EmploymentType;
  page?: number;
  limit?: number;
}) {
  const where = {
    status: 'ACTIVE' as const,
    expiresAt: { gte: new Date() },
    ...(specialization && { specialization }),
    ...(city && { city: { contains: city, mode: 'insensitive' as const } }),
    ...(employmentType && { employmentType }),
  };

  const [jobs, totalCount] = await Promise.all([
    prisma.job.findMany({
      where,
      include: {
        employer: {
          select: {
            hospitalName: true,
            city: true,
            state: true,
            logoUrl: true,
          },
        },
        _count: {
          select: { applications: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.job.count({ where }),
  ]);

  return {
    jobs,
    totalCount,
    page,
    totalPages: Math.ceil(totalCount / limit),
  };
}
```

---

# APPENDIX B: UI Component Structure

```
components/
├── ui/                          # shadcn/ui primitives
│   ├── button.tsx
│   ├── input.tsx
│   ├── card.tsx
│   ├── dialog.tsx
│   └── ...
├── layout/
│   ├── header.tsx               # Responsive header
│   ├── footer.tsx               # Footer with links
│   ├── mobile-nav.tsx           # Mobile hamburger menu
│   └── container.tsx            # Max-width wrapper
├── home/
│   ├── hero-section.tsx         # Home page hero
│   ├── about-section.tsx        # About MedJobs
│   ├── values-section.tsx       # Core values grid
│   ├── team-section.tsx         # Team cards
│   └── stats-section.tsx        # Statistics counter
├── job/
│   ├── job-card.tsx             # Job listing card
│   ├── job-filters.tsx          # Search filters
│   ├── job-detail.tsx           # Job details view
│   └── application-form.tsx     # Apply modal
└── forms/
    ├── register-job-seeker.tsx  # Multi-step form
    ├── register-employer.tsx    # Employer registration
    ├── post-job-form.tsx        # Job posting
    └── profile-edit-form.tsx    # Profile editing
```

---

# 🎉 CONCLUSION

This architecture document provides a complete technical blueprint for building **MedJobs** as a production-ready, scalable healthcare job marketplace.

## ✅ Key Benefits

- **Mobile-first performance** - RSC, edge optimization
- **Type-safe development** - TypeScript end-to-end
- **Healthcare-grade security** - RBAC, encryption, audit logs
- **Cost-effective scaling** - $41/month MVP → $303/month at 10K users
- **SEO-optimized** - Server-side rendering, static generation

---

## 🚀 Ready to Start?

Begin with **Phase 1** foundation setup, following the implementation roadmap above. All architectural decisions have been made with mobile responsiveness, security, and scalability as non-negotiable requirements.

---

**Document Status:** ✅ Ready for Implementation
**Last Updated:** December 1, 2025
**Prepared By:** Full-Stack Solution Architect
