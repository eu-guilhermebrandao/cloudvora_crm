# Cloudvora CRM — Execution Roadmap

> **Estratégia:** Interface primeiro (mock data), backend depois (persistência real).  
> Cada milestone é um incremento entregável e testável antes de avançar.

---

## FASE 1 — Fundação

### M1 · Bootstrap do Projeto
**Branch:** `chore/bootstrap`

**Objetivo:** Criar a base técnica do projeto: Next.js 14, Tailwind, shadcn/ui, estrutura de pastas, variáveis de ambiente e configurações de lint/TS.

**Entregas:**
- [x] `npx create-next-app@latest` com TypeScript, Tailwind, App Router
- [x] Instalar e configurar shadcn/ui (`npx shadcn@latest init`)
- [x] Instalar dependências: `@dnd-kit/core`, `recharts`, `clsx`, `tailwind-merge`, `lucide-react`
- [x] Criar estrutura de pastas conforme CLAUDE.md (`app/`, `components/`, `lib/`, `types/`, `hooks/`)
- [x] Configurar `cn()` helper em `lib/utils.ts`
- [x] Criar `.env.local.example` com todas as vars necessárias
- [x] Configurar `tsconfig.json` com path aliases (`@/*`)
- [x] `eslint` + `prettier` configurados
- [x] `next.config.ts` com configurações base

**Commit final:**
```
chore: bootstrap Next.js 14 project with Tailwind, shadcn/ui and folder structure
```

---

### M2 · Design System & App Shell
**Branch:** `feat/design-system`

**Objetivo:** Definir tokens visuais (cores, tipografia, espaçamento) e construir o shell autenticado — sidebar, topbar e layout base — com dados mockados.

**Entregas:**
- [x] Definir CSS variables em `app/globals.css`: primary (slate-blue), neutral, success, danger, warning
- [x] Instalar componentes shadcn necessários: `Button`, `Card`, `Badge`, `Avatar`, `Separator`, `Tooltip`, `DropdownMenu`, `Sheet`, `Dialog`, `Input`, `Select`, `Textarea`
- [x] `components/shared/Sidebar.tsx` — nav links, workspace switcher (mock), user avatar
- [x] `components/shared/Topbar.tsx` — breadcrumb + ações contextuais
- [x] `app/(dashboard)/layout.tsx` — shell com sidebar + topbar
- [x] Página `/dashboard` com layout correto (dados mockados)
- [x] Responsividade: sidebar colapsável em mobile via Sheet
- [x] Favicon e metadados base em `app/layout.tsx`

**Commit final:**
```
feat: add design system tokens and authenticated app shell with sidebar
```

---

## FASE 2 — Interface (Mock Data)

### M3 · Auth UI
**Branch:** `feat/auth-ui`

**Objetivo:** Construir todas as telas de autenticação com layout, formulários e feedback visual. Sem backend ainda — apenas estrutura e UX.

**Entregas:**
- [ ] `app/(auth)/layout.tsx` — layout centralizado com branding
- [ ] `app/(auth)/login/page.tsx` — form: e-mail + senha, link para register
- [ ] `app/(auth)/register/page.tsx` — form: nome, e-mail, senha
- [ ] `app/(auth)/forgot-password/page.tsx` — form: e-mail
- [ ] `app/(auth)/reset-password/page.tsx` — form: nova senha
- [ ] Componente `AuthCard` reutilizável com logo + título
- [ ] Estados de loading e erro nos formulários (mock)
- [ ] Redirecionamento mock: submit → `/dashboard`

**Commit final:**
```
feat: add auth UI pages (login, register, forgot/reset password)
```

---

### M4 · Onboarding & Workspace UI
**Branch:** `feat/onboarding-ui`

**Objetivo:** Fluxo de criação de workspace após registro e workspace switcher na sidebar.

**Entregas:**
- [ ] `app/(onboarding)/create-workspace/page.tsx` — form: nome do workspace, logo (upload futuro)
- [ ] Passo a passo visual (stepper) de onboarding: Criar workspace → Convidar time → Pronto
- [ ] `components/shared/WorkspaceSwitcher.tsx` — dropdown com lista de workspaces mock + "Criar novo"
- [ ] Integrado na Sidebar (substitui placeholder do M2)
- [ ] Tela "workspace vazio" com CTA para adicionar primeiro lead

**Commit final:**
```
feat: add workspace creation flow and workspace switcher UI
```

---

### M5 · Leads UI
**Branch:** `feat/leads-ui`

**Objetivo:** Tela de listagem de leads com busca/filtros, formulário de criação/edição e página de detalhe com timeline de atividades — todos com dados mockados.

**Entregas:**
- [ ] `app/(dashboard)/leads/page.tsx` — tabela de leads com colunas: nome, empresa, status, responsável, data
- [ ] Busca por nome/empresa e filtros por status e responsável (mock client-side)
- [ ] `components/leads/LeadTable.tsx` — tabela com paginação mock
- [ ] `components/leads/LeadCard.tsx` — card compacto para uso futuro no Kanban
- [ ] `components/leads/LeadForm.tsx` — dialog/sheet com campos: nome, e-mail, telefone, empresa, cargo, status, responsável
- [ ] Botão "Novo Lead" abre LeadForm em Dialog
- [ ] `app/(dashboard)/leads/[id]/page.tsx` — página de detalhe do lead
- [ ] `components/leads/LeadDetail.tsx` — perfil completo: avatar, campos, status badge
- [ ] `components/leads/ActivityTimeline.tsx` — timeline mock com tipos: ligação, e-mail, reunião, nota
- [ ] `components/leads/ActivityForm.tsx` — form para adicionar atividade
- [ ] Tipos TypeScript em `types/leads.ts`: `Lead`, `Activity`, `LeadStatus`

**Commit final:**
```
feat: add leads list, detail page and activity timeline UI with mock data
```

---

### M6 · Pipeline Kanban UI
**Branch:** `feat/pipeline-ui`

**Objetivo:** Board Kanban com drag-and-drop funcional entre colunas, cards de negócios e painel lateral de detalhe — dados mockados.

**Entregas:**
- [ ] `app/(dashboard)/pipeline/page.tsx` — board Kanban
- [ ] `components/kanban/KanbanBoard.tsx` — orquestrador com `@dnd-kit` (`DndContext`, `SortableContext`)
- [ ] `components/kanban/KanbanColumn.tsx` — coluna com título, contador e valor total
- [ ] `components/kanban/DealCard.tsx` — card: título, valor (R$), lead vinculado, responsável, prazo, badge de stage
- [ ] 6 colunas fixas: Novo Lead · Contato Realizado · Proposta Enviada · Negociação · Fechado Ganho · Fechado Perdido
- [ ] Drag-and-drop entre colunas com animação suave
- [ ] `components/kanban/DealForm.tsx` — sheet lateral: criar/editar negócio (título, valor, lead, responsável, prazo)
- [ ] `components/kanban/DealDetailSheet.tsx` — painel lateral de detalhe ao clicar no card
- [ ] Tipos TypeScript em `types/deals.ts`: `Deal`, `DealStage`

**Commit final:**
```
feat: add Kanban pipeline with drag-and-drop, deal cards and deal form UI
```

---

### M7 · Dashboard UI
**Branch:** `feat/dashboard-ui`

**Objetivo:** Página de métricas com KPI cards, gráfico de funil e lista de negócios com prazo próximo — dados mockados hardcoded.

**Entregas:**
- [ ] `app/(dashboard)/dashboard/page.tsx` — página principal pós-login
- [ ] `components/dashboard/KpiCard.tsx` — card reutilizável: ícone, título, valor, variação %
- [ ] 4 KPI cards: Total de Leads · Negócios Abertos · Valor do Pipeline (R$) · Taxa de Conversão (%)
- [ ] `components/dashboard/FunnelChart.tsx` — gráfico de funil com Recharts (`FunnelChart`)
- [ ] `components/dashboard/UpcomingDeals.tsx` — tabela: negócios com prazo nos próximos 7 dias
- [ ] Layout responsivo em grid 2 colunas (cards) + linha cheia (gráfico + tabela)

**Commit final:**
```
feat: add dashboard UI with KPI cards, funnel chart and upcoming deals
```

---

### M8 · Settings UI
**Branch:** `feat/settings-ui`

**Objetivo:** Páginas de configurações — workspace, membros e billing — com mock data.

**Entregas:**
- [ ] `app/(dashboard)/settings/layout.tsx` — sub-nav lateral de settings
- [ ] `app/(dashboard)/settings/workspace/page.tsx` — nome, logo, excluir workspace
- [ ] `app/(dashboard)/settings/members/page.tsx` — tabela de membros: avatar, nome, e-mail, role, ações
- [ ] `components/settings/InviteMemberForm.tsx` — form: e-mail + role (Admin / Membro)
- [ ] `app/(dashboard)/settings/billing/page.tsx` — plano atual, limites usados (leads/membros), botão upgrade/portal
- [ ] `components/settings/PlanCard.tsx` — card: Free vs Pro com features e CTA

**Commit final:**
```
feat: add settings UI for workspace, members management and billing page
```

---

### M9 · Landing Page
**Branch:** `feat/landing-page`

**Objetivo:** Página pública de marketing com todas as seções necessárias para conversão.

**Entregas:**
- [ ] `app/(marketing)/layout.tsx` — nav pública + footer
- [ ] `app/(marketing)/page.tsx` — landing page
- [ ] `components/marketing/Hero.tsx` — headline, subheadline, CTA "Comece grátis" + "Ver demo"
- [ ] `components/marketing/Features.tsx` — grid de 6 funcionalidades com ícones
- [ ] `components/marketing/PipelinePreview.tsx` — screenshot/mock visual do Kanban
- [ ] `components/marketing/Pricing.tsx` — 2 cards: Free e Pro com feature list e CTA
- [ ] `components/marketing/Faq.tsx` — accordion com perguntas frequentes
- [ ] `components/marketing/Footer.tsx` — links + copyright
- [ ] Rota `/login` e `/register` linkados no header público
- [ ] SEO: metadata completo em `app/(marketing)/layout.tsx`

**Commit final:**
```
feat: add public landing page with hero, features, pricing and FAQ sections
```

---

## FASE 3 — Backend (Persistência Real)

### M10 · Supabase Schema & Types
**Branch:** `feat/supabase-schema`

**Objetivo:** Criar todas as tabelas, RLS policies e gerar os tipos TypeScript a partir do schema.

**Entregas:**
- [ ] Instalar Supabase CLI e inicializar projeto (`supabase init`)
- [ ] Migration `001_create_workspaces.sql` — `workspaces`, `workspace_members`
- [ ] Migration `002_create_leads.sql` — `leads`, `activities`
- [ ] Migration `003_create_deals.sql` — `deals` (com `stage`, `value`, `due_date`)
- [ ] Migration `004_rls_policies.sql` — RLS em todas as tabelas scoped a `workspace_id`
- [ ] Migration `005_subscriptions.sql` — `subscriptions` (para Stripe)
- [ ] Rodar `supabase gen types typescript > types/database.ts`
- [ ] Criar clientes Supabase em `lib/supabase/server.ts` e `lib/supabase/browser.ts`
- [ ] Documentar schema em `supabase/README.md`

**Commit final:**
```
feat: add Supabase schema with migrations, RLS policies and generated TS types
```

---

### M11 · Auth Backend
**Branch:** `feat/auth-backend`

**Objetivo:** Conectar as telas de auth ao Supabase Auth e proteger rotas com middleware.

**Entregas:**
- [ ] Server Actions em `app/(auth)/actions.ts`: `signIn`, `signUp`, `signOut`, `resetPassword`
- [ ] Substituir submits mock nos forms por Server Actions reais
- [ ] `middleware.ts` — proteger `/dashboard/*` e `/settings/*`, redirecionar `/` se logado
- [ ] Callback de confirmação de e-mail: `app/auth/callback/route.ts`
- [ ] Hook `hooks/useUser.ts` para acesso ao usuário no client
- [ ] Perfil de usuário: salvar `display_name` na tabela `profiles` via trigger Supabase
- [ ] Testar fluxo completo: register → confirmar e-mail → login → logout

**Commit final:**
```
feat: wire Supabase Auth to login/register forms and add route middleware
```

---

### M12 · Workspace & Collaboration Backend
**Branch:** `feat/workspace-backend`

**Objetivo:** Persistir criação de workspaces, lógica de membership e convites por e-mail via Resend.

**Entregas:**
- [ ] Server Actions: `createWorkspace`, `updateWorkspace`, `deleteWorkspace`
- [ ] Server Action: `inviteMember(email, role)` — gera token, envia e-mail via Resend
- [ ] Template de e-mail de convite em `lib/resend/invite-email.tsx`
- [ ] Rota de aceite de convite: `app/invite/[token]/page.tsx`
- [ ] Server Action: `removeMember`, `updateMemberRole`
- [ ] WorkspaceSwitcher conectado ao banco — lista workspaces reais do usuário
- [ ] Checagem de limite Free: máximo 2 membros por workspace
- [ ] Configurar Resend: `lib/resend/client.ts`

**Commit final:**
```
feat: add workspace CRUD, member invites via Resend and Free plan limits
```

---

### M13 · Leads & Activities Backend
**Branch:** `feat/leads-backend`

**Objetivo:** Conectar CRUD de leads e atividades ao banco, com busca e filtros server-side.

**Entregas:**
- [ ] Server Actions: `createLead`, `updateLead`, `deleteLead`
- [ ] Server Action: `createActivity`
- [ ] `app/(dashboard)/leads/page.tsx` — busca e filtros via `searchParams` (server-side)
- [ ] `app/(dashboard)/leads/[id]/page.tsx` — dados reais do lead + timeline real
- [ ] Checagem de limite Free: máximo 50 leads por workspace
- [ ] Otimistic UI no LeadForm com `useOptimistic`
- [ ] Paginação real na tabela de leads

**Commit final:**
```
feat: connect leads and activities CRUD to Supabase with server-side filtering
```

---

### M14 · Pipeline Backend
**Branch:** `feat/pipeline-backend`

**Objetivo:** Persistir criação/edição de negócios e atualização de stage via drag-and-drop.

**Entregas:**
- [ ] Server Actions: `createDeal`, `updateDeal`, `deleteDeal`
- [ ] Server Action: `updateDealStage(dealId, newStage)` — chamado no `onDragEnd`
- [ ] `app/(dashboard)/pipeline/page.tsx` — carregar deals do banco agrupados por stage
- [ ] Otimistic UI no drag-and-drop: mover card visualmente antes da resposta do servidor
- [ ] Carregar leads reais no DealForm (select vinculado)

**Commit final:**
```
feat: connect pipeline deals to Supabase with persistent drag-and-drop stage updates
```

---

### M15 · Dashboard Backend
**Branch:** `feat/dashboard-backend`

**Objetivo:** Substituir dados mock do Dashboard por queries reais ao Supabase.

**Entregas:**
- [ ] Query agregada para KPIs: total leads, deals abertos, valor pipeline, taxa conversão
- [ ] Query para FunnelChart: contagem de leads/deals por stage
- [ ] Query para UpcomingDeals: deals com `due_date` nos próximos 7 dias
- [ ] Todos os dados carregados em Server Component (sem loading states extras)
- [ ] Filtro por workspace ativo via cookie/session

**Commit final:**
```
feat: replace dashboard mock data with real Supabase aggregate queries
```

---

### M16 · Stripe Billing
**Branch:** `feat/stripe-billing`

**Objetivo:** Integrar Stripe Checkout, webhook de ativação de plano e Customer Portal.

**Entregas:**
- [ ] Configurar `lib/stripe/client.ts`
- [ ] Server Action: `createCheckoutSession()` — Stripe Checkout para plano Pro (R$49/mês)
- [ ] Server Action: `createPortalSession()` — Customer Portal para gerenciar assinatura
- [ ] `app/api/stripe/webhook/route.ts` — processar eventos: `checkout.session.completed`, `customer.subscription.deleted`
- [ ] Edge Function Supabase (opcional): `supabase/functions/stripe-webhook/index.ts`
- [ ] Atualizar tabela `subscriptions` via webhook (plan: free/pro, status, stripe_customer_id)
- [ ] Guards nas Server Actions de invite e lead baseados no plano ativo
- [ ] Billing page conectada: plano real, limites reais, botões funcionais
- [ ] Testar com Stripe CLI (`stripe listen --forward-to localhost:3000/api/stripe/webhook`)

**Commit final:**
```
feat: add Stripe Checkout, webhook handler and Customer Portal for Pro plan
```

---

## FASE 4 — Deploy

### M17 · Deploy Produção
**Branch:** `chore/deploy`

**Objetivo:** Colocar o Cloudvora CRM no ar: Supabase produção + Vercel, com todas as variáveis configuradas.

**Entregas:**
- [ ] Criar projeto Supabase produção e rodar todas as migrations
- [ ] Configurar variáveis de ambiente na Vercel (todas as vars do `.env.local.example`)
- [ ] Configurar domínio custom na Vercel (se houver)
- [ ] Configurar Stripe em modo produção (trocar chaves test → live)
- [ ] Configurar webhook URL de produção no Stripe Dashboard
- [ ] Configurar domínio de envio no Resend + DNS
- [ ] Testar fluxo completo em produção: register → create workspace → add lead → move deal → upgrade plan
- [ ] Ativar Supabase Auth email confirmations (SMTP produção)
- [ ] Configurar variáveis de ambiente do Supabase Edge Function
- [ ] Atualizar `README.md` com instruções de setup local

**Commit final:**
```
chore: configure production deploy on Vercel and Supabase with all env vars
```

---

## Resumo dos Milestones

| # | Branch | Fase | Foco |
|---|---|---|---|
| M1 | `chore/bootstrap` | Fundação | Setup do projeto |
| M2 | `feat/design-system` | Fundação | Shell + tokens visuais |
| M3 | `feat/auth-ui` | Interface | Telas de autenticação |
| M4 | `feat/onboarding-ui` | Interface | Workspace + switcher |
| M5 | `feat/leads-ui` | Interface | Leads + timeline |
| M6 | `feat/pipeline-ui` | Interface | Kanban + drag-and-drop |
| M7 | `feat/dashboard-ui` | Interface | KPIs + gráfico de funil |
| M8 | `feat/settings-ui` | Interface | Workspace, membros, billing |
| M9 | `feat/landing-page` | Interface | Página de marketing |
| M10 | `feat/supabase-schema` | Backend | Schema + RLS + tipos |
| M11 | `feat/auth-backend` | Backend | Auth real + middleware |
| M12 | `feat/workspace-backend` | Backend | Workspaces + convites |
| M13 | `feat/leads-backend` | Backend | Leads + atividades reais |
| M14 | `feat/pipeline-backend` | Backend | Deals + drag persistente |
| M15 | `feat/dashboard-backend` | Backend | Métricas reais |
| M16 | `feat/stripe-billing` | Backend | Pagamento + planos |
| M17 | `chore/deploy` | Deploy | Vercel + Supabase produção |
