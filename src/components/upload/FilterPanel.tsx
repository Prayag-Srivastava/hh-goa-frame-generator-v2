const filters = [
  { id: "original", label: "Original", dot: "bg-white/80" },
  { id: "golden", label: "Goa Golden", dot: "bg-amber-400" },
  { id: "bw", label: "B&W", dot: "bg-zinc-400" },
  { id: "vintage", label: "Vintage", dot: "bg-orange-300" },
  { id: "trance", label: "Trance", dot: "bg-pink-500" },
];

export default function FilterPanel({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((f) => (
        <button
          key={f.id}
          type="button"
          onClick={() => onChange(f.id)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-200 ${
            value === f.id
              ? "bg-yellow-sun text-ink shadow-md scale-105 ring-2 ring-yellow-sun/50"
              : "bg-ink/60 text-cream/90 hover:bg-ink/90 border border-yellow-sun/15"
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${f.dot}`} />
          <span>{f.label}</span>
        </button>
      ))}
    </div>
  );
}

