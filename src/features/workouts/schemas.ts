import { z } from "zod";

const setSchema = z.object({
  weight: z.number("Enter a number").min(0, "Weight can't be negative"),
  reps: z
    .number("Enter a number")
    .int("Reps must be a whole number")
    .min(1, "Reps must be at least 1"),
});

const exerciseSchema = z.object({
  exerciseId: z.string().min(1, "Choose an exercise"),
  sets: z.array(setSchema).min(1, "Add at least one set"),
});

export const workoutSchema = z.object({
  name: z.string().min(1, "Name is required"),
  date: z.iso.date("Choose a date"),
  exercises: z.array(exerciseSchema).min(1, "Add at least one exercise"),
});

export type WorkoutFormSchema = z.infer<typeof workoutSchema>;
