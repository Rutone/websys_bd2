export default function StatusBadge({ status }) {
  const graded = status === "graded";
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-black",
        graded ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700",
      ].join(" ")}
    >
      {graded ? "Шалгасан" : "Илгээсэн"}
    </span>
  );
}
