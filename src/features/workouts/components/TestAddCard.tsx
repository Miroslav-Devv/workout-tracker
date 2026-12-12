import { useCreateWorkout } from "../hooks";

function TestAddCard() {
  const { mutate: create } = useCreateWorkout();

  if (!import.meta.env.DEV) return null;

  return (
    <button
      className="mt-4 rounded-md bg-stone-400 p-2 text-white"
      onClick={() =>
        create({
          id: crypto.randomUUID(),
          name: "Грудь и трицепс",
          date: new Date().toISOString(),
          exercises: [
            {
              exerciseId: "bench-press",
              name: "Жим лёжа",
              sets: [
                { weight: 80, reps: 10 },
                { weight: 80, reps: 8 },
                { weight: 70, reps: 10 },
              ],
            },
            {
              exerciseId: "dips",
              name: "Отжимания на брусьях",
              sets: [
                { weight: 0, reps: 12 },
                { weight: 0, reps: 10 },
              ],
            },
          ],
        })
      }
    >
      Add test workout
    </button>
  );
}

export default TestAddCard;
