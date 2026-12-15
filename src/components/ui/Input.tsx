import type { ComponentProps } from "react";

function Input(props: ComponentProps<"input">) {
  return <input className="border border-stone-500" {...props}></input>;
}

export default Input;
