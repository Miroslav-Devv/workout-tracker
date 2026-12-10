export type MuscleGroup = "chest" | "back" | "legs" | "arms";

export type Exercise = {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
};
