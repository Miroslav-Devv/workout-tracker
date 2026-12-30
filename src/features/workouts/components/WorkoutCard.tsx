import { Link } from "react-router";
import { getSets, getTotalVolume } from "../utils";
import type { Workout } from "../types";

type Props = {
  workout: Workout;
};

function WorkoutCard({ workout }: Props) {
  const setsAmount = getSets(workout);
  const totalVolume = getTotalVolume(workout);
  console.log(workout.date);

  const date = Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(workout.date));

  return (
    <div className="rounded-md border border-stone-400 bg-gray-300 p-4">
      <h2 className="text-2xl">{workout.name}</h2>
      <p className="text-base">{date}</p>
      <p>exercises: {workout.exercises.length}</p>
      <p>sets: {setsAmount}</p>
      <p>total volume: {totalVolume} kg</p>
      <Link to={`/workouts/${workout.id}`}>Open</Link>
    </div>
  );
}

export default WorkoutCard;
