
export enum FitnessGoal {
  WEIGHT_LOSS = 'Weight Loss',
  MUSCLE_GAIN = 'Muscle Gain',
  GENERAL_FITNESS = 'General Fitness',
  STRENGTH_TRAINING = 'Strength Training',
  ENDURANCE = 'Endurance'
}

export enum FitnessLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export enum WorkoutPreference {
  HOME = 'Home',
  GYM = 'Gym',
  OUTDOOR = 'Outdoor',
  MIXED = 'Mixed'
}

export interface UserProfile {
  fullName: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  fitnessLevel: FitnessLevel;
  fitnessGoal: FitnessGoal;
  workoutPreference: WorkoutPreference;
  medicalHistory?: string;
  allergies?: string;
  medications?: string;
  badHabits?: string; // New field for habit tracking
  analyzedBiomarkers?: {
    label: string;
    value: string;
    status: 'Normal' | 'Critical' | 'Warning';
  }[];
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  instructions: string;
  videoUrl?: string;
}

export interface DailyWorkout {
  day: string;
  title: string;
  exercises: Exercise[];
  warmup: string;
}

export interface Meal {
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string[];
}

export interface DailyNutrition {
  day: string;
  meals: Meal[];
  totalCalories: number;
}

export interface HealthReport {
  id: string;
  date: string;
  type: string;
  summary: string;
  biomarkers: { label: string; value: string; status: 'Normal' | 'Critical' | 'Warning' }[];
}
