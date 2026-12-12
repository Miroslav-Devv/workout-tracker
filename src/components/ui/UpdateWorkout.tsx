import { useUpdateWorkout } from "../../features/workouts/hooks";
import type { Workout } from "../../features/workouts/types";

type Props = {
  workout: Workout;
};

function UpdateWorkout({ workout }: Props) {
  const { mutate } = useUpdateWorkout();

  return (
    // <div>
    //   <button
    //     className="bg-green-500"
    //     onClick={() => {
    //       mutate(workout);
    //     }}
    //   >
    //     Update
    //   </button>
    // </div>
  );
}

export default UpdateWorkout;
