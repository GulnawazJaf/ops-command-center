# Ops Command Center Architecture

## Goals

The application should feel like a real internal SaaS tool:

- Fast to scan
- Easy to operate repeatedly
- Safe around sensitive actions
- Clear about permissions and auditability
- Structured for long-term feature growth

## Rendering Model

Route shells and summary data are server-rendered. Interactive regions are isolated into client components.

Examples:

- Dashboard metric cards can be server-rendered.
- Ticket filters, editable tables, and optimistic actions are client components.
- Audit log pages are mostly server-rendered with client-side filtering controls.

## State Boundaries

Server state:

- Users
- Tickets
- Billing records
- Audit logs
- Permission assignments

Client state:

- Sidebar collapsed state
- Table column visibility
- Active filters before submission
- Selected rows
- Command palette state

## Permission Model

Permissions are role-derived and action-based.

Components do not check raw roles directly. They ask whether the current user can perform an action.

## Data Table Rules

Data tables are treated as first-class product components:

- Empty states explain what happened
- Loading states preserve layout
- Filters are shareable through URL search params
- Dangerous bulk actions require confirmation
- Column choices are persisted per user

## Testing Priorities

Highest value tests:

- Permission rules
- Critical form validation
- Ticket assignment flow
- Role update flow
- Audit log visibility

