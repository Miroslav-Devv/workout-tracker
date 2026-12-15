import SetItem from "./SetItem";

type Props = {
  sets: { id: string }[];
  exerciseIndex: number;
  remove: (setIndex: number) => void;
};

function SetList({ sets, exerciseIndex, remove }: Props) {
  return (
    <ul>
      {sets.map((set, setIndex) => {
        return (
          <SetItem
            exerciseIndex={exerciseIndex}
            setIndex={setIndex}
            remove={remove}
            key={set.id}
          />
        );
      })}
    </ul>
  );
}

export default SetList;
