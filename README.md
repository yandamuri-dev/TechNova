# TechNova Connect

Professional community & partner management platform.

## Quick Start in VS Code

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open in Browser
```
http://localhost:5173
```

## Project Structure

```
technova-connect-main/
├── src/
│   ├── routes/              # All pages
│   │   ├── index.tsx        # Home / Feed
│   │   ├── profile.tsx      # Profile page
│   │   ├── groups.tsx       # Groups & Discussions
│   │   ├── knowledge.tsx    # Knowledge Hub
│   │   ├── networking.tsx   # Networking
│   │   ├── events.tsx       # Events & Webinars
│   │   ├── messages.tsx     # Messaging
│   │   ├── partner-program.tsx   # Partner Tiers
│   │   ├── certifications.tsx    # Certifications
│   │   ├── partner-dashboard.tsx # Partner Dashboard
│   │   ├── partner-comms.tsx     # Partner Comms
│   │   ├── admin.tsx        # Admin Dashboard
│   │   ├── login.tsx        # Login page
│   │   ├── signup.tsx       # Sign up page
│   │   └── forgot-password.tsx   # Forgot password
│   ├── components/
│   │   ├── AppLayout.tsx    # Main layout + sidebar
│   │   ├── AuthBranding.tsx # Auth page branding
│   │   └── ui/              # shadcn/ui components
│   ├── lib/
│   │   ├── auth-context.tsx # Auth state
│   │   ├── role-context.tsx # Role switcher (Member/Partner/Admin)
│   │   ├── mock-data.ts     # All dummy data
│   │   └── utils.ts         # Utilities
│   └── styles.css           # Global styles + Tailwind
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Tech Stack
- React + TypeScript
- Tailwind CSS
- shadcn/ui components
- TanStack Router
- Vite

## VS Code Extensions (Recommended)
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript
