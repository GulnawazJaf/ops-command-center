import { DashboardShell } from "@/components/dashboard-shell";
import { metricCards, tickets } from "@/lib/demo-data";

export default function Home() {
  return <DashboardShell metrics={metricCards} tickets={tickets} />;
}

