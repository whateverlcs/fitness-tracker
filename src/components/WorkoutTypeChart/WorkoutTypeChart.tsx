import { WorkoutType } from '@/types/index';
import { Pie, PieChart, Tooltip, Cell } from 'recharts';
import styles from './WorkoutTypeChart.module.css';

const COLORS = [
  'hsl(243 75% 59%)',
  'hsl(210 40% 96.1%)',
  'hsl(216 34% 17%)',
  'hsl(215.4 16.3% 46.9%)',
];

interface WorkoutTypeChartProps {
  workoutTypes: WorkoutType[];
}

export function WorkoutTypeChart({ workoutTypes }: WorkoutTypeChartProps) {
  return (
    <div className={styles.container}>
      <PieChart width={400} height={300}>
        <Pie
          data={workoutTypes}
          dataKey="count"
          nameKey="title"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {workoutTypes.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
