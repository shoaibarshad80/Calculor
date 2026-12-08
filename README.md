# Calculor

![Language](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Platform](https://img.shields.io/badge/platform-Web-24292F?logo=project&logoColor=white) [![Live Demo](https://img.shields.io/badge/Live_Demo-visit-2EA44F?logo=vercel&logoColor=white)](https://calculor-xi.vercel.app) ![Stars](https://img.shields.io/github/stars/shoaibarshad80/Calculor?style=social) ![Last%20Commit](https://img.shields.io/github/last-commit/shoaibarshad80/Calculor/main?label=last%20commit)

A calculator web application built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## Tech Stack

- **Framework:** Next.js 16 (React 19)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4, shadcn/ui (Radix UI)
- **Database/ORM:** Prisma
- **State management:** Zustand, TanStack Query
- **Package manager:** Bun / npm

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set up the database:

   ```bash
   npm run db:generate
   npm run db:push
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push the Prisma schema to the database |
| `npm run db:generate` | Generate the Prisma client |
| `npm run db:migrate` | Run Prisma migrations in development |

## Environment Variables

Copy `.env.example` (or create a `.env` file) with the required `DATABASE_URL` and other secrets before running the app.

---

⭐ **Found this project useful? Give it a star — it really helps!**

Connect: [GitHub](https://github.com/shoaibarshad80) · [Portfolio](https://shoaibarshad-seven.vercel.app) · [LinkedIn](https://linkedin.com/in/shoaib-arshad-24200339b)
