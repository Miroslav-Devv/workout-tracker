import { useParams } from "react-router";

function WorkoutPage() {
  const { id } = useParams<{ id: string }>();
  return <h1>Workout {id}</h1>;
}

export default WorkoutPage;
