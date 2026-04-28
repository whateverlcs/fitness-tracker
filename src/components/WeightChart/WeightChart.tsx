import { WeightAllTime } from '@/types/index';
import { Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import styles from './WeightChart.module.css';

interface WeightChartProps {
  weight: WeightAllTime[];
}

export function WeightChart({ weight }: WeightChartProps) {
  return (
    <div className={styles.container}>
      <LineChart width={700} height={300} data={weight}>
        <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
        <YAxis stroke="hsl(var(--muted-foreground))" />
        <Tooltip />
        <Line type="monotone" dataKey="weight" stroke="hsl(var(--primary))" strokeWidth={2} />
      </LineChart>
    </div>
  );
}
