"use client";

type ErrorProps = {
  error: Error;
  reset: () => void;
};

export default function TodoError({ reset }: ErrorProps) {
  return (
    <div>
      <h2>TODOを取得できなかった</h2>
      <p>時間をおいて再試行する。</p>
      <button onClick={() => reset()}>再試行</button>
    </div>
  );
}