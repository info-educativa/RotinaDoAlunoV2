
export type MealStatus = 'não_comeu' | 'parcial' | 'tudo' | 'não_se_aplica';
export type ParticipationLevel = 'excelente' | 'ativo' | 'observador' | 'recusou';
export type EmotionalState = 'alegre' | 'tranquilo' | 'agitado' | 'choroso' | 'cansado';
export type HealthStatus = 'saudável' | 'medicado' | 'indisposto' | 'febre';

export interface Meal {
  id: string;
  name: string;
  status: MealStatus;
}

export interface RoutineData {
  studentName: string;
  className: string;
  date: string;
  sleep: {
    didSleep: boolean;
    startTime: string;
    endTime: string;
  };
  meals: Meal[];
  hygiene: {
    hasPee: boolean;
    peeCount: number;
    hasPoo: boolean;
    pooCount: number;
  };
  supplies: {
    needsDiapers: boolean;
    needsOintment: boolean;
    needsWipes: boolean;
  };
  participation: ParticipationLevel;
  emotionalState: EmotionalState;
  health: HealthStatus;
  observations: string;
}

export const INITIAL_ROUTINE: RoutineData = {
  studentName: '',
  className: '',
  date: new Date().toISOString().split('T')[0],
  sleep: {
    didSleep: false,
    startTime: '',
    endTime: '',
  },
  meals: [
    { id: '1', name: 'Café da Manhã', status: 'tudo' },
    { id: '2', name: 'Almoço', status: 'tudo' },
    { id: '3', name: 'Lanche da Tarde', status: 'tudo' },
  ],
  hygiene: {
    hasPee: false,
    peeCount: 0,
    hasPoo: false,
    pooCount: 0,
  },
  supplies: {
    needsDiapers: false,
    needsOintment: false,
    needsWipes: false,
  },
  participation: 'ativo',
  emotionalState: 'tranquilo',
  health: 'saudável',
  observations: '',
};
