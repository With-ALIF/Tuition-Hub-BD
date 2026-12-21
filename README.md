# Tuition BD (Tuition Hub BD)

Tuition BD is a smart tuition management web application built with **Next.js (App Router)**, **JavaScript (JSX)**, **Tailwind CSS**, and **Supabase**. It streamlines tracking students, daily attendance, class routines, tuition fees, and real-time Telegram notifications.

## UI Previews

### Dashboard Overview
![Dashboard UI](assets/dashboard.svg)

### Student Profile
![Student Profile UI](assets/student-profile.svg)

### Attendance Management
![Attendance UI](assets/attendance.svg)

### Telegram Notification System
![Telegram Notification System](assets/notifications.svg)

## Features

- **Dashboard Overview:** Live summary of total students, monthly income, due fees, today's/tomorrow's class routines, and recent attendance activity.
- **Student Management:** Add, edit, filter, and manage student profiles with detailed individual records (`/students/[id]`) and PDF report exports (`jspdf`).
- **Attendance Tracking:** Daily batch/session attendance marking, catch-up tracking, calendar/history views, and attendance reports.
- **Class Routine:** Weekly class schedule management and upcoming class tracking.
- **Fee Management:** Monitor monthly tuition fees, pending dues, payment history, and receipts.
- **Authentication & Profile:** Email/password and Google OAuth sign-in via Supabase, password management, and Telegram Bot (`@alifhub_bot`) notification integration.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** JavaScript (ES2022 / JSX)
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide React, Motion
- **Backend & Auth:** Supabase (`@supabase/supabase-js`)
- **PDF & Utilities:** `jspdf`, `jspdf-autotable`, `date-fns`, `clsx`, `tailwind-merge`

## Project Structure

```yaml
Tuition-Hub-BD/
├── assets/                 # UI preview SVG snapshots (dashboard, student-profile, attendance)
├── public/                 # Static icons, manifest.json, og-image, robots, sitemap
├── src/
│   ├── app/                # Next.js App Router pages, layouts, and metadata icons
│   │   ├── (app)/          # Authenticated app shell (dashboard, students, attendance, routine, fees, profile)
│   │   └── login/          # Login & Sign Up page (Email + Google OAuth)
│   ├── components/         # Shared UI components (Layout, Sidebar, Logo, AppProviders, SyncStatus)
│   ├── context/            # React contexts (ToastContext)
│   ├── features/           # Feature modules (auth, dashboard, students, studentprofile, attendance, routine, fees, profile)
│   ├── hooks/              # Shared custom hooks (useUser)
│   ├── lib/                # Supabase client & utility helpers
│   └── utils/              # Date helpers & Telegram notification services
├── jsconfig.json           # Path alias configuration (@/*)
├── next.config.mjs         # Next.js configuration
├── postcss.config.mjs      # Tailwind CSS v4 PostCSS plugin configuration
└── package.json            # Dependencies and scripts
```

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/With-ALIF/Tuition-Hub-BD.git
   cd Tuition-Hub-BD
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy `.env.example` to `.env` and fill in your credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_URL=your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   VITE_TELEGRAM_BOT_TOKEN=your_telegram_bot_token
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## License

This project is licensed under the MIT License.
