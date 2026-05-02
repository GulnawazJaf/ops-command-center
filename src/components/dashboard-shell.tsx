import { can } from "@/features/permissions/permissions";
import type { Ticket } from "@/features/tickets/ticket-status";
import { isEscalated } from "@/features/tickets/ticket-status";
import { MetricCard, type MetricCardData } from "./metric-card";

interface DashboardShellProps {
  metrics: MetricCardData[];
  tickets: Ticket[];
}

export function DashboardShell({ metrics, tickets }: DashboardShellProps) {
  const currentRole = "manager";
  const canViewBilling = can(currentRole, "billing.view");
  const canAssignTickets = can(currentRole, "ticket.assign");

  return (
    <main className="shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand">Ops Command</div>
        <nav>
          <a href="#">Dashboard</a>
          <a href="#">Tickets</a>
          <a href="#">Teams</a>
          {canViewBilling ? <a href="#">Billing</a> : null}
          <a href="#">Audit Logs</a>
        </nav>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Enterprise operations</p>
            <h1>Command center</h1>
          </div>
          <button type="button">Invite teammate</button>
        </header>

        <section className="metrics" aria-label="Operational metrics">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </section>

        <section className="panel" aria-labelledby="tickets-title">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Support operations</p>
              <h2 id="tickets-title">Priority queue</h2>
            </div>
            {canAssignTickets ? <button type="button">Bulk assign</button> : null}
          </div>

          <div className="table" role="table" aria-label="Priority tickets">
            <div className="row head" role="row">
              <span role="columnheader">Ticket</span>
              <span role="columnheader">Customer</span>
              <span role="columnheader">Status</span>
              <span role="columnheader">Priority</span>
            </div>
            {tickets.map((ticket) => (
              <div className="row" role="row" key={ticket.id}>
                <span role="cell">
                  {ticket.title}
                  {isEscalated(ticket) ? <strong>Escalated</strong> : null}
                </span>
                <span role="cell">{ticket.customer}</span>
                <span role="cell">{ticket.status.replace("_", " ")}</span>
                <span role="cell">{ticket.priority}</span>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

