# Cloudvora CRM — Project Briefing

CRM SaaS multi-empresa para PMEs, freelancers e times de vendas. Pipeline Kanban visual, gestão de leads, colaboração multi-workspace, monetização via Stripe.

Full PRD: [docs/PRD.md](docs/PRD.md)

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| UI | React 18 + Tailwind CSS + shadcn/ui |
| Language | TypeScript 5 |
| Database + Auth | Supabase (PostgreSQL + RLS + Auth) |
| Payments | Stripe (Checkout + Webhooks + Customer Portal) |
| Email | Resend |
| Drag-and-drop | @dnd-kit |
| Charts | Recharts |
| Deploy | Vercel (frontend) + Supabase (backend) |

---

## Folder Structure

```
cloudvora-crm/
├── app/
│   ├── (auth)/             # login, register, forgot-password
│   ├── (dashboard)/        # authenticated app shell
│   │   ├── leads/          # lead list + detail
│   │   ├── pipeline/       # kanban board
│   │   ├── dashboard/      # metrics + charts
│   │   ├── settings/       # workspace & billing
│   │   └── layout.tsx      # sidebar + nav shell
│   ├── (marketing)/        # landing page (public)
│   └── api/                # API routes (stripe webhook, etc.)
├── components/
│   ├── ui/                 # shadcn/ui primitives
│   ├── kanban/             # pipeline board components
│   ├── leads/              # lead card, form, timeline
│   └── shared/             # layout, nav, modals
├── lib/
│   ├── supabase/           # supabase client (server + browser)
│   ├── stripe/             # stripe helpers
│   └── resend/             # email templates
├── types/                  # shared TypeScript types (DB types here)
├── hooks/                  # custom React hooks
├── docs/
│   └── PRD.md
├── supabase/
│   ├── migrations/         # SQL migration files
│   └── functions/          # edge functions (stripe webhook)
├── .env.local.example
└── middleware.ts            # auth guard
```

---

## Conventions

**Components:** PascalCase, co-located with their feature folder.

**Server vs Client:** Default to Server Components. Add `"use client"` only for interactivity or hooks.

**Data fetching:** Server Components call Supabase directly. Mutations via Server Actions.

**Auth guard:** `middleware.ts` redirects unauthenticated users from `/dashboard/*` → `/login`.

**RLS:** Every table has Row Level Security scoped to `workspace_id`. Never bypass RLS in application code.

**Env vars:** All secrets in `.env.local` (never committed). Document every var in `.env.local.example`.

**Types:** Shared DB types in `types/database.ts`, generated via `supabase gen types typescript`.

**Styling:** Tailwind utility-first. No inline styles. Use `cn()` (clsx + tailwind-merge) for conditional classes.

**Commits:** Conventional Commits — `feat:`, `fix:`, `chore:`, `refactor:`.

---

## Domain Concepts

| Concept | Description |
|---|---|
| **Workspace** | Isolated tenant (one company/team). All data scoped to `workspace_id`. |
| **Lead** | Contact/prospect with status, owner, and activity timeline. |
| **Deal** | Sales opportunity linked to a lead — has stage, value (R$), due date. Lives on the Kanban. |
| **Activity** | Interaction record: call, email, meeting, or note. Linked to a lead. |
| **Role** | `admin` (full access) or `member` (leads + deals only) per workspace. |

---

## Plans & Limits

| Plan | Collaborators | Leads | Price |
|---|---|---|---|
| Free | 2 | 50 | R$0 |
| Pro | Unlimited | Unlimited | R$49/mês |

---

## Visual Identity

- **References:** HubSpot CRM, Pipedrive
- **Tone:** Clean, professional, SaaS-grade. Not generic, not over-designed.
- **Colors:** Cool-blue/slate primary, neutral backgrounds. Defined via CSS variables in `globals.css`.
- **Components:** shadcn/ui base — customize via CSS variables, not class overrides.

---

## Development Milestones

1. Project bootstrap (Next.js + Supabase + Tailwind + shadcn)
2. Auth (login, register, session middleware)
3. Workspace creation & switching
4. Lead management (CRUD + list + detail)
5. Pipeline Kanban (drag-and-drop + persistence)
6. Activity timeline
7. Dashboard metrics + Recharts funnel
8. Invites & collaboration (Resend)
9. Stripe billing + webhooks
10. Landing page
11. Reporting & export
