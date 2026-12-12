// import {
//   getWorkouts,
//   getWorkout,
//   setNewWorkout,
//   updateWorkout,
//   deleteWorkout,
// } from "./features/workouts/api";
// import type { Workout } from "./features/workouts/types";

// const check = (name: string, ok: boolean) =>
//   console.log(`${ok ? "PASS" : "FAIL"}: ${name}`);

// export function runDevCheck() {
//   localStorage.removeItem("workouts");

//   const w: Workout = {
//     id: "test-1",
//     name: "Test",
//     date: "2026-12-10",
//     exercises: [],
//   };

//   check("пустое хранилище даёт []", getWorkouts().length === 0);

//   setNewWorkout(w);
//   check("после создания 1 тренировка", getWorkouts().length === 1);
//   check("getWorkout находит по id", getWorkout("test-1")?.name === "Test");
//   check(
//     "getWorkout для чужого id даёт undefined",
//     getWorkout("nope") === undefined,
//   );

//   updateWorkout({ ...w, name: "Changed" });
//   check("update меняет название", getWorkout("test-1")?.name === "Changed");

//   let threw = false;
//   try {
//     updateWorkout({ ...w, id: "nope" });
//   } catch {
//     threw = true;
//   }
//   check("update несуществующей бросает ошибку", threw);
// }
