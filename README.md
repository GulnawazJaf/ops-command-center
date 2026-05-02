# Ops Command Center

Enterprise operations dashboard for managing teams, billing, support tickets, permissions, audit logs, and operational analytics.

This project demonstrates senior React frontend skills: scalable architecture, role-aware UI, data-heavy workflows, form validation, optimistic updates, dashboard performance, accessibility, and test coverage.

## Highlights

- Role-based access control for Admin, Manager, Support, and Viewer roles
- Data grid patterns for users, tickets, billing events, and audit logs
- Server-rendered dashboard shell with client-side interactive islands
- Advanced filtering, sorting, pagination, and saved views
- Optimistic mutations for ticket assignment and status changes
- Form validation for user invites, billing updates, and role changes
- Audit trail for sensitive actions
- Test strategy covering components, API mocks, and end-to-end flows

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Prisma
- PostgreSQL
- TanStack Query
- Zustand
- React Hook Form
- Zod
- Tailwind CSS
- Vitest
- React Testing Library
- MSW
- Playwright

## Product Areas

### Dashboard

Shows operational metrics such as open tickets, billing failures, active users, SLA breaches, and recent incidents.

### Team Management

Admins can invite users, assign roles, deactivate accounts, and inspect activity history.

### Ticket Operations

Support teams can triage tickets, change priority, assign owners, and add internal notes.

### Billing Review

Managers can review failed payments, invoice status, customer plans, and escalation history.

### Audit Logs

Sensitive changes are captured with actor, action, target, timestamp, and metadata.

## Architecture

```txt
src/
  app/
    page.tsx
    layout.tsx
    globals.css
  components/
    dashboard-shell.tsx
    metric-card.tsx
  features/
    permissions/
    tickets/
  lib/
    demo-data.ts
```

## Senior-Level Decisions

- Server Components are used for route-level data and stable layout rendering.
- Client Components are kept near interactive UI: tables, filters, forms, command menus, and charts.
- Permission logic is centralized so business rules do not leak across components.
- Server state and client UI state are kept separate.
- Mutations use optimistic UI only where rollback behavior is clear.
- Complex tables are treated as product surfaces, not generic demos.

## Testing Strategy

- Unit tests for permission rules, validation schemas, and formatting helpers
- Component tests for filters, form validation, empty states, and table interactions
- MSW-backed integration tests for API-driven views
- Playwright tests for invite user, assign ticket, and change role workflows

## Roadmap

- Multi-tenant account switching
- Saved table views
- Notification center
- CSV export with permission checks
- Keyboard command palette
- Activity timeline per customer

## Local Development

```bash
npm install
npm run dev
```

## Why This Project Exists

Most React portfolio projects are visually nice but operationally shallow. This project focuses on the kind of frontend work teams actually pay senior developers to solve: messy workflows, permission boundaries, data density, reliability, and long-term maintainability.

