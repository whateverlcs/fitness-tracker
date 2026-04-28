import { CaloriesPerDay, WeightAllTime, WorkoutType, CardData } from '@/types/index';

export const caloriesData: CaloriesPerDay[] = [
  { date: 'Seg', calories: 320 },
  { date: 'Ter', calories: 450 },
  { date: 'Qua', calories: 180 },
  { date: 'Qui', calories: 390 },
  { date: 'Sex', calories: 520 },
  { date: 'Sab', calories: 210 },
  { date: 'Dom', calories: 0 },
];

export const weightData: WeightAllTime[] = [
  { date: 'Jan', weight: 85 },
  { date: 'Fev', weight: 84 },
  { date: 'Mar', weight: 83.2 },
  { date: 'Abr', weight: 82.5 },
  { date: 'Mai', weight: 81.8 },
  { date: 'Jun', weight: 80.9 },
];

export const workoutTypeData: WorkoutType[] = [
  { date: '2024-01', title: 'Musculação', description: 'Treino de força', count: 12 },
  { date: '2024-01', title: 'Cardio', description: 'Corrida e bike', count: 8 },
  { date: '2024-01', title: 'Flexibilidade', description: 'Yoga e alongamento', count: 4 },
  { date: '2024-01', title: 'HIIT', description: 'Treino intervalado', count: 6 },
];

export const cardData: CardData[] = [
  { title: 'Treinos na semana', value: 5, icon: '🏋️' },
  { title: 'Calorias hoje', value: 520, icon: '🔥' },
  { title: 'Peso atual (kg)', value: 80.9, icon: '⚖️' },
  { title: 'Meta atingida (%)', value: 83, icon: '🎯' },
];
