import { CaloriesPerDay } from '@/types/index';
import { Bar, BarChart, XAxis, YAxis, Tooltip } from 'recharts';
import styles from './CaloriesChart.module.css';

interface CaloriesChartProps {
  calories: CaloriesPerDay[];
}

export function CaloriesChart({ calories }: CaloriesChartProps) {
  return (
    <div className={styles.container}>
      <BarChart width={700} height={300} data={calories}>
        <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
        <YAxis stroke="hsl(var(--muted-foreground))" />
        <Tooltip />
        <Bar dataKey="calories" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
      </BarChart>
    </div>
  );
}
