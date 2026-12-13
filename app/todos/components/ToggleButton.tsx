"use client";

type ToggleButtonProps = {
  id: number;
  completed: boolean;
};

export function ToggleButton({ id, completed }: ToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={() => console.log(id)}
    >
      {completed ? "完了" : "未完了"}
    </button>
  );
}