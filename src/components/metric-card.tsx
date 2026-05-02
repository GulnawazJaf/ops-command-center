export interface MetricCardData {
  label: string;
  value: string;
  change: string;
  tone: "neutral" | "positive" | "warning";
}

interface MetricCardProps {
  metric: MetricCardData;
}

export function MetricCard({ metric }: MetricCardProps) {
  return (
    <article className={`metric ${metric.tone}`}>
      <p>{metric.label}</p>
      <strong>{metric.value}</strong>
      <span>{metric.change}</span>
    </article>
  );
}

