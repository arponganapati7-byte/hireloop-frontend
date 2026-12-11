# HireLoop — Frontend

\<p align="center">   \<strong>A Modern Job Portal & Recruitment Platform\</strong> \</p>

\<p align="center">   A premium, responsive platform designed to connect talented job seekers with employers and simplify the recruitment experience. \</p>

\<p align="center">   \<a href="[https://github.com/arponganapati7-byte/hireloop-frontend](https://github.com/arponganapati7-byte/hireloop-frontend)">GitHub Repository\</a>   ·   \<a href="[https://github.com/arponganapati7-byte/hireloop-backend](https://github.com/arponganapati7-byte/hireloop-backend)">Backend Repository\</a> \</p>

---

## 📌 Overview

**HireLoop** is a modern job portal and recruitment platform designed to bring job seekers and employers together in one place.

The frontend provides a polished, responsive user interface with dedicated experiences for job seekers, employers, and administrators.

Built with Next.js, React, TypeScript, and Tailwind CSS, the project focuses on clean component architecture, responsive layouts, maintainability, and a premium user experience.

This repository contains the **frontend application**. Backend development and API integration are planned as the next development phase.

## ✨ Features

### 🏠 Homepage

- Premium landing page design.
- Responsive navigation with mobile hamburger menu.
- Modern hero section.
- Featured job opportunities.
- Dedicated sections for job seekers and employers.
- Responsive footer and navigation.

### 💼 Job Discovery

- Dedicated job listing page.
- Job discovery interface.
- Structured job listing experience.
- Designed for future search, filtering, and backend integration.

### 👤 Authentication Interfaces

- Job Seeker registration interface.
- Employer registration interface.
- Login interface.
- Dedicated Admin login page.
- Role-oriented authentication experience.

*Authentication interfaces are currently frontend implementations. Functional authentication will be connected during backend development.*

### 📖 Informational Pages

- About Us page.
- How It Works page.
- Dedicated navigation for major website sections.

### 📱 Responsive Design

- Desktop, tablet, and mobile layouts.
- Responsive navigation menu.
- Consistent spacing and typography.
- Smooth transitions and interactive hover effects.

## 🛠️ Technology Stack

| Category        | Technology         |
| --------------- | ------------------ |
| Framework       | Next.js 16         |
| UI Library      | React 19           |
| Language        | TypeScript         |
| Styling         | Tailwind CSS v4    |
| Icons           | Lucide React       |
| Routing         | Next.js App Router |
| Package Manager | npm                |
| Version Control | Git & GitHub       |

## 🎨 Design System

HireLoop uses a premium dark-purple visual identity with subtle gradients, glass-inspired surfaces, and modern typography.

| Color      | Hex       |
| ---------- | --------- |
| Background | `#0E0B1D` |
| Surface    | `#2A1E4D` |
| Primary    | `#5A3B8C` |
| Accent     | `#8B7CC7` |
| Lavender   | `#C9C2E3` |
| Muted      | `#3A3A52` |

Design principles:

- Minimal and modern interfaces.
- Consistent reusable components.
- Accessible and readable contrast.
- Responsive-first development.
- Subtle animations and transitions.

## 📂 Project Structure

```text
frontend/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── admin/
│   │   │   └── login/
│   │   ├── how-it-works/
│   │   ├── jobs/
│   │   ├── login/
│   │   ├── register/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   └── components/
│       ├── auth/
│       ├── home/
│       ├── layout/
│       └── ui/
│
├── .gitignore
├── next.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the frontend locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/arponganapati7-byte/hireloop-frontend.git
```

### 2. Navigate into the project

```bash
cd hireloop-frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

```text
http://localhost:3000
```

## 🧪 Available Scripts

| Command            | Description              |
| ------------------ | ------------------------ |
| `npm run dev`      | Start development server |
| `npm run build`    | Create production build  |
| `npm run start`    | Start production server  |
| `npm run lint`     | Run ESLint               |
| `npx tsc --noEmit` | Check TypeScript types   |

## ✅ Project Status

**Frontend Development: Completed**

The main frontend pages, responsive navigation, landing page sections, authentication interfaces, and informational pages have been implemented.

The following checks have successfully passed:

- TypeScript validation.
- ESLint.
- Next.js production build.

These checks confirm successful compilation and static analysis; functional authentication and backend-dependent features remain future work.

## 🔮 Upcoming Development

The next phase is backend development and full-stack integration.

Planned technologies:

- Node.js
- Fastify
- TypeScript
- Zod
- Prisma ORM
- Neon PostgreSQL
- Better Auth

Planned functionality:

- Functional user registration and login.
- Role-based access control.
- Job Seeker and Employer profiles.
- Company management.
- Job creation and management.
- Job applications and tracking.
- Admin dashboard and platform management.
- Secure resume and company-logo uploads.

See the [Backend Repository](https://github.com/arponganapati7-byte/hireloop-backend).

## 🗺️ Development Roadmap

- [x] Frontend project setup.
- [x] Homepage and landing page.
- [x] Responsive navigation.
- [x] Mobile menu.
- [x] About Us page.
- [x] How It Works page.
- [x] Job listing interface.
- [x] Job Seeker authentication interfaces.
- [x] Employer authentication interfaces.
- [x] Admin login interface.
- [x] TypeScript migration.
- [x] Responsive UI improvements.
- [x] Production build validation.
- [ ] Backend development.
- [ ] Database integration.
- [ ] Functional authentication.
- [ ] Full-stack integration.
- [ ] Production deployment.

## 👨‍💻 Developer

**Arpon Ganapati**

Full-Stack Developer in Progress | Building modern web applications.

- GitHub: [@arponganapati7-byte](https://github.com/arponganapati7-byte)
- LinkedIn: [Arpon Ganapati](https://linkedin.com/in/arpon-ganapati)

## 📄 License

This project is developed as a personal portfolio project.

---

\<p align="center">
&#x20; \<strong>HireLoop — Find Your Next Great Opportunity.\</strong>
\</p>

\<p align="center">
&#x20; Built with ❤️ using Next.js, React, and TypeScript.
\</p>
