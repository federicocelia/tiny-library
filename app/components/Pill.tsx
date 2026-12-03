import type { PillProps } from "../types";

export default function Pill({ category }: PillProps) {
  return (
    <span
      className="
        inline-block
        rounded-full
        border
        border-gray-400
        px-3
        py-1
        text-sm
      "
    >
      {category}
    </span>
  );
}
