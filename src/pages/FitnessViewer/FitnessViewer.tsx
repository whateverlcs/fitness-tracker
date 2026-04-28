import { CaloriesChart } from '@/components/CaloriesChart/CaloriesChart';
import { StatCard } from '@/components/StatCard/StatCard';
import { WeightChart } from '@/components/WeightChart/WeightChart';
import { WorkoutTypeChart } from '@/components/WorkoutTypeChart/WorkoutTypeChart';
import { cardData, caloriesData, weightData, workoutTypeData } from '@/data/fitnessData';
import styles from './FitnessViewer.module.css';

export function FitnessViewer() {
  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard de Fitness</h1>
        <p className={styles.subtitle}>Acompanhe seu progresso e métricas</p>
      </div>

      <div className={styles['stats-grid']}>
        {cardData.map((card, index) => (
          <StatCard key={index} title={card.title} value={card.value} icon={card.icon} />
        ))}
      </div>

      <section className={styles['charts-section']}>
        <div className={styles['chart-container']}>
          <h2 className={styles['chart-title']}>Calorias por Dia</h2>
          <CaloriesChart calories={caloriesData} />
        </div>
        <div className={styles['chart-container']}>
          <h2 className={styles['chart-title']}>Evolução de Peso</h2>
          <WeightChart weight={weightData} />
        </div>
        <div className={styles['chart-container']}>
          <h2 className={styles['chart-title']}>Distribuição de Exercícios</h2>
          <WorkoutTypeChart workoutTypes={workoutTypeData} />
        </div>
      </section>
    </main>
  );
}
