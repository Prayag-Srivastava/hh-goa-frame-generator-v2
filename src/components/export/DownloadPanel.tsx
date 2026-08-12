import { useState } from "react";
import toast from "react-hot-toast";
import { Download } from "lucide-react";
import { exportNode, type ExportFormat } from "../../lib/exportCard";
import FormatSelector from "./FormatSelector";

export default function DownloadPanel({ name }: { name: string }) {
  const [fmt, setFmt] = useState<ExportFormat>("png");
  const [busy, setBusy] = useState(false);

  async function dl() {
    const el = document.getElementById("goa-export-card");
    if (!el) return toast.error("Card not ready");
    setBusy(true);
    try {
      await exportNode(el, fmt, name);
      toast.success(`${fmt.toUpperCase()} artifact exported! 🌴`, { icon: "📥" });
    } catch {
      toast.error("Export failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-3">
      <FormatSelector value={fmt} onChange={setFmt} />
      <button
        onClick={dl}
        disabled={busy}
        className="btn bg-yellow-sun text-ink font-bold shadow-lg transition hover:scale-105 disabled:opacity-50"
      >
        <Download size={16} />
        {busy ? "Rendering Artifact…" : `Download ${fmt.toUpperCase()}`}
      </button>
      <p className="text-[11px] text-cream/60 text-center">
        High-resolution 3000px download ready for print & social sharing.
      </p>
    </div>
  );
}
