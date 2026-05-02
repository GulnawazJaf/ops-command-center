import type { MetricCardData } from "@/components/metric-card";
import type { Ticket } from "@/features/tickets/ticket-status";

export const metricCards: MetricCardData[] = [
  { label: "Open tickets", value: "128", change: "-14% from last week", tone: "positive" },
  { label: "SLA risk", value: "9", change: "3 urgent", tone: "warning" },
  { label: "Failed payments", value: "22", change: "+4 today", tone: "warning" },
  { label: "Active users", value: "18.4k", change: "+8.2% monthly", tone: "positive" }
];

export const tickets: Ticket[] = [
  {
    id: "TCK-1024",
    title: "Enterprise SSO login failure",
    customer: "Northstar Finance",
    status: "blocked",
    priority: "urgent",
    assigneeId: "usr_1",
    createdAt: "2026-04-29T10:00:00Z",
    updatedAt: "2026-05-02T08:30:00Z"
  },
  {
    id: "TCK-1025",
    title: "Billing webhook retry mismatch",
    customer: "Ledgerly",
    status: "triaged",
    priority: "high",
    assigneeId: "usr_2",
    createdAt: "2026-05-01T12:15:00Z",
    updatedAt: "2026-05-02T09:45:00Z"
  },
  {
    id: "TCK-1026",
    title: "Workspace invite email delayed",
    customer: "Orbit Labs",
    status: "in_progress",
    priority: "medium",
    assigneeId: null,
    createdAt: "2026-05-01T15:20:00Z",
    updatedAt: "2026-05-02T10:10:00Z"
  }
];

