import { useDeleteWorkout } from "../../features/workouts/hooks";

type Props = {
  id: string;
};

function DeleteWorkout({ id }: Props) {
  const { mutate } = useDeleteWorkout();

  return (
    // <div>
    //   <button
    //     className="bg-amber-400"
    //     onClick={() => {
    //       mutate(id);
    //     }}
    //   >
    //     Delete
    //   </button>
    // </div>
  );
}

export default DeleteWorkout;
