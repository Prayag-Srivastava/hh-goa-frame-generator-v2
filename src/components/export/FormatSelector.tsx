import type { ExportFormat } from "../../lib/exportCard";

export const formats: { id: ExportFormat; label: string }[] = [
  { id: "png", label: "PNG Image (High Res)" },
  { id: "jpg", label: "JPG / JPEG Image" },
];

export default function FormatSelector({
  value,
  onChange,
}: {
  value: ExportFormat;
  onChange: (v: ExportFormat) => void;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as ExportFormat)}
      className="w-full rounded-xl border border-yellow-sun/30 bg-ink/70 p-3 text-xs font-bold text-yellow-sun shadow transition hover:border-pink-hot"
    >
      {formats.map((f) => (
        <option key={f.id} value={f.id}>
          {f.label}
        </option>
      ))}
    </select>
  );
}
