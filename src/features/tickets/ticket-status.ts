export type TicketStatus = "new" | "triaged" | "in_progress" | "blocked" | "resolved";

export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface Ticket {
  id: string;
  title: string;
  customer: string;
  status: TicketStatus;
  priority: TicketPriority;
  assigneeId: string | null;
  createdAt: string;
  updatedAt: string;
}

export function isEscalated(ticket: Ticket) {
  return ticket.priority === "urgent" || ticket.status === "blocked";
}

