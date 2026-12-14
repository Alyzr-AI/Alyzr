# ALYZR — AI Automation Agency 🚀

ALYZR is a modern AI automation agency website built with Next.js.
It showcases services like WhatsApp automation, AI voice agents, and workflow automation designed to help businesses scale efficiently.

---

## 🌐 Live Preview

https://alyzr.vercel.app/
https://alyzr.tech

---

## ⚙️ Tech Stack

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS
* Vercel (Deployment)

---

## ✨ Features

* High-converting landing page
* AI-focused service sections
* Pricing plans (Starter / Growth / Custom)
* Portfolio / system previews
* Contact form with email integration
* WhatsApp direct integration
* Responsive design (mobile + desktop)
* Smooth animations & modern UI

---

## 🚀 Getting Started

This repo is a **Turborepo monorepo** managed with **pnpm** (version pinned in `package.json`, enabled through Corepack).

### 1. Install

```bash
corepack enable
pnpm install
```

### 2. Environment variables

Create `apps/web/.env.local`:

```
SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=
SMTP_USER=
SMTP_PASS=
CONTACT_EMAIL=
```

### 3. Run

```bash
pnpm dev          # all apps in dev mode (web on http://localhost:3000)
pnpm build        # build everything
pnpm lint         # lint everything
pnpm typecheck    # type-check everything
```

Run one app only: `pnpm --filter @alyzr/web dev`.

---

## 📁 Project Structure

```
apps/
  web/                    Next.js marketing site (@alyzr/web)
    src/app/              routes, layout, global styles, api/contact
    src/components/       page sections and layout pieces
    public/               static assets
packages/
  ui/                     shared React components (@alyzr/ui)
  config-typescript/      shared tsconfig presets (@alyzr/typescript-config)
  config-eslint/          shared ESLint configs (@alyzr/eslint-config)
turbo.json                task pipeline (build, dev, lint, typecheck)
pnpm-workspace.yaml       workspace packages
```

New apps (for example a backend in `apps/api`) and shared code (for example `packages/types`) slot in next to these.

---

## 🚀 Deployment (Vercel)

1. Import the repo in Vercel.
2. Set **Root Directory** to `apps/web` (Vercel detects pnpm and Turborepo).
3. Add the environment variables above.
4. Deploy.

---

## 🔐 Environment Variables (Important)
Use `apps/web/.env.local` locally and configure secrets in the Vercel dashboard.

---

## 🎯 Purpose

This project is designed to:

* Showcase AI automation services
* Generate client leads
* Serve as a production-ready agency website

---

## 📬 Contact

* WhatsApp: +91 9830957700
* Email: samreenmj@gmail.com

---

## 🧠 Future Improvements

* Add CMS (Sanity / Contentful)
* Blog section (SEO)
* Analytics integration
* Case studies with real data

---

## 📄 License
This project is for personal / commercial use.
