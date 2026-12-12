import DeleteWorkout from "../components/ui/DeleteWorkout";
import UpdateWorkout from "../components/ui/UpdateWorkout";
import { useWorkout, useWorkouts } from "../features/workouts/hooks";

function WorkoutsPage() {
  const workouts = useWorkouts();
  const workout = useWorkout("test-1");
  console.log(workouts.data);

  if (workouts.isLoading) {
    return <h1>Loading...</h1>;
  }

  if (!workouts.data?.length) {
    return <h1>No workouts yet</h1>;
  }

  return (
    <div>
      {workouts.data?.map((workout) => {
        console.log(workout.name);

        return (
          <div key={workout.id}>
            <h1>{workout.name}</h1>
            {/* <DeleteWorkout id={workout.id} />
            <UpdateWorkout workout={{ ...workout, name: "changed" }} /> */}
          </div>
        );
      })}
      {/* <h2>{workout.data.id}</h2> */}
    </div>
  );
}

export default WorkoutsPage;
