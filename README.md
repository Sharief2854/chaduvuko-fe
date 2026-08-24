# ⚡ Chaduvuko LMS - Frontend Web Application

A modern, high-performance, and feature-modularized single-page application (SPA) built for the **Chaduvuko Learning Management System**. Engineered with **React 19**, **Vite**, **Material UI (MUI v6)**, and **Google Gemini AI**, offering sequential course progression, interactive sandboxes, public capstone showcase, and a real-time AI ATS Resume Studio.

---

## 🛠️ Tech Stack & Key Libraries

- **Framework:** React (v19) + Vite (v8)
- **UI & Component System:** Material UI (MUI v6) + Emotion (`@emotion/react`, `@emotion/styled`)
- **Icons:** Material UI Icons (`@mui/icons-material`) & Lucide React (`lucide-react`)
- **Animation & Transitions:** Framer Motion (v12) & Canvas Confetti
- **Document & PDF Generation:** `html2pdf.js` & Native Blob PDF Previewer
- **Data Visualization & Analytics:** Recharts (v3)
- **Notifications & Toasts:** Sonner (`sonner`)
- **Spreadsheet Processing:** SheetJS (`xlsx`)
- **Routing:** React Router DOM (v7)
- **HTTP Client:** Axios with unified interceptors and credential management

---

## 📁 Feature-Based Folder Architecture

The application follows a clean, decoupled **Feature-Driven Structure**:

```
chaduvuko-fe/
├── src/
│   ├── api/
│   │   ├── API.js                      # Axios instance with credentials & base URL
│   │   ├── authApi.js                  # Authentication endpoints
│   │   ├── courseApi.js                # Course & topic endpoints
│   │   ├── quizApi.js                  # Quiz submission & evaluation
│   │   ├── resumeApi.js                # Gemini AI ATS scan & JD tailoring endpoints
│   │   └── taskApi.js                  # Task creation, Excel upload & grading
│   ├── components/
│   │   ├── common/                     # Reusable global UI widgets (Loaders, Empty States)
│   │   └── SidebarLayout.jsx           # Responsive portal sidebar wrapper
│   ├── context/
│   │   └── AuthContext.jsx             # User authentication state & role verification
│   ├── features/
│   │   ├── landing/                    # 🌟 Self-Contained Landing Page Feature
│   │   │   ├── components/
│   │   │   │   ├── FeaturesSection.jsx           # 6 Core LMS capability cards
│   │   │   │   ├── HeroInteractiveMockup.jsx     # 3-Tab interactive sandbox mockup
│   │   │   │   ├── HeroSection.jsx               # Gradient hero banner & metrics
│   │   │   │   ├── LandingFooter.jsx             # Multi-column footer & quick links
│   │   │   │   ├── LandingNavbar/                # Glassmorphic header & mobile drawer
│   │   │   │   │   ├── LandingNavbar.jsx
│   │   │   │   │   ├── MobileNavDrawer.jsx
│   │   │   │   │   ├── NavLinks.jsx
│   │   │   │   │   └── NavLogo.jsx
│   │   │   │   ├── ResumeStudioFeatureSection.jsx# AI Resume & JD Tailor highlight
│   │   │   │   ├── RoleExperienceSection.jsx     # Student, Trainer, Admin workflows
│   │   │   │   └── ShowcaseCtaBanner.jsx         # Public capstone showcase CTA
│   │   │   ├── data/
│   │   │   │   └── landingData.jsx               # Decoupled content, stats, & links
│   │   │   ├── pages/
│   │   │   │   ├── HomePage.jsx                  # Composed home page
│   │   │   │   └── LandingLayout.jsx             # Public layout wrapper with Navbar
│   │   │   └── index.js                          # Clean barrel export
│   │   └── student/
│   │       └── resume/                 # 📄 AI ATS Resume Studio Feature
│   │           ├── components/
│   │           │   ├── AtsScoreModal.jsx         # Gemini AI ATS compatibility scan modal
│   │           │   ├── JdTailorModal.jsx         # Job Description tailoring engine modal
│   │           │   ├── ResumeActionsBar.jsx      # Top toolbar with ATS audit & PDF triggers
│   │           │   ├── StepperBar.jsx            # 7-step builder progression bar
│   │           │   ├── TemplateSelectionView.jsx # Live A4 card previews for 5 templates
│   │           │   ├── ResumeFormSteps/          # Contact, Skills, Education, Projects, Exp, Summary
│   │           │   └── ResumePreview/            # Live embedded PDF previewer
│   │           ├── data/
│   │           │   ├── resumeInitialState.js     # Default resume schema
│   │           │   └── resumeTemplatesData.js    # 5 Template definitions & style schemas
│   │           ├── hooks/
│   │           │   └── useResumeState.js         # Centralized resume draft state & actions
│   │           └── pages/
│   │               ├── ResumeBuilderPage.jsx     # Real-time split-screen builder
│   │               └── ResumeTemplatesPage.jsx   # Standalone template gallery showcase
│   ├── pages/
│   │   ├── admin/                      # Admin portal pages
│   │   ├── common/                     # Public Showcase, Login, Register, Forgot Password
│   │   ├── student/                    # Student dashboard, courses, quizzes, tasks, compiler
│   │   └── trainer/                    # Trainer dashboard, course builder, grading, reports
│   ├── routes/
│   │   ├── adminRoutes.jsx             # Admin protected routes
│   │   ├── AppRoutes.jsx               # Master route aggregator
│   │   ├── commonRoutes.jsx            # Public routes (Landing, Showcase, Public AI Resume Studio)
│   │   ├── studentRoutes.jsx           # Student portal routes
│   │   └── trainerRoutes.jsx           # Trainer portal routes
│   ├── theme/
│   │   ├── ThemeProvider.jsx           # Dark / Light theme provider with persistence
│   │   └── theme.js                    # Custom palette, typography, & MUI overrides
│   ├── App.jsx                         # App entry root
│   └── main.jsx                        # React 19 DOM mount
├── package.json
└── vite.config.js
```

---

## 🎨 Key Features & User Capabilities

### 1. 🌟 High-Impact Modular Landing Page (`src/features/landing/`)
- **Executive Glassmorphism:** Fixed navbar with scroll threshold blur, dark/light toggle, and responsive mobile drawer.
- **Interactive 3-Tab Mockup:** Live preview cycling through Course Unlocking, Capstone Showcase, and AI Resume Studio.
- **Direct Public Access:** One-click instant access to the AI Resume Studio and Public Showcase without requiring login.

### 2. 📄 Real-Time AI ATS Resume Studio (`src/features/student/resume/`)
- **5 Recruiter-Approved Templates:** Classic single-column, Modern 2-column sidebar, Minimalist monospace tech stack, Executive corporate serif, and Creative gradient.
- **🤖 AI Job Description (JD) Tailor:** Paste any target Job Description (e.g. Python, React, AWS) and let Google Gemini AI extract tech frameworks, generate custom summaries, and refine project bullet points.
- **✨ Gemini AI ATS Audit (0–100):** Deep ATS compatibility scan with strength reports, missing keywords, and section-by-section optimization instructions.
- **🖨️ Live Embedded PDF Viewer:** Real-time binary PDF rendering with instant download and browser print preview.

### 3. 🎯 Sequential Course Unlocking (70%+ Benchmark)
- Course topics unlock sequentially. Students must score **70% or higher** on the topic quiz before the subsequent topic video is unlocked.

### 4. 🌟 Public Student Capstone Showcase
- Approved student capstone projects are featured live on the public showcase with verified GitHub repositories and live deployment URLs.

### 5. 💻 Online Code Sandbox & Compiler
- Integrated student code editor supporting multiple programming languages with syntax highlighting and instant compilation.

---

## ⚙️ Environment Configuration

Create a `.env` file in the `chaduvuko-fe` root directory:

```env
# Backend API Base URL
VITE_API_BASE_URL=http://localhost:5000/api

# Optional Public Base URL for Production
# VITE_API_BASE_URL=https://your-backend-domain.com/api
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated inside the `dist/` directory.

### 4. Preview Production Build Locally
```bash
npm run preview
```

---

## 🧭 Routing Reference

| Route Path | View / Feature | Access Type | Description |
| :--- | :--- | :---: | :--- |
| `/` | `LandingLayout` -> `HomePage` | Public | Modular landing page with Hero, AI Resume highlight, and Features |
| `/showcase` | `PublicShowcase` | Public | Live portfolio of top-rated student capstone projects |
| `/resume-templates` | `ResumeTemplatesPage` | Public | 5 Resume templates showcase gallery with live A4 previews |
| `/resume-builder` | `ResumeBuilderPage` | Public | Real-time split-screen builder, AI JD Tailor & ATS Audit |
| `/login` | `Login` | Public | Multi-role authentication (Student, Trainer, Admin) |
| `/register` | `Register` | Public | Student/Trainer registration with email OTP verification |
| `/student/dashboard` | `StudentDashboard` | Student | Enrolled courses, topic progress, upcoming tasks & quizzes |
| `/student/courses` | `StudentCourses` | Student | Course video lectures & sequential quiz unlocking |
| `/student/tasks` | `StudentTasks` | Student | Trainer practical task submissions (GitHub/Vercel) |
| `/student/coding-practice`| `OnlineCompiler` | Student | Browser coding playground & compiler |
| `/trainer/dashboard` | `TrainerDashboard` | Trainer | Course creator, batch tracking, Excel task importer, grading |
| `/admin/*` | `AdminLayout` | Admin | Institutional administration, users, & system metrics |

---

## 📄 License
MIT License. Developed for **Chaduvuko LMS Platform**.
