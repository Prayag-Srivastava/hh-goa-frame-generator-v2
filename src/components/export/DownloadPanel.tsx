import { useState } from "react";
import toast from "react-hot-toast";
import { Download, Copy, Check } from "lucide-react";
import { exportNode, copyNodeToClipboard, type ExportFormat } from "../../lib/exportCard";
import FormatSelector from "./FormatSelector";

export default function DownloadPanel({ name }: { name: string }) {
  const [fmt, setFmt] = useState<ExportFormat>("png");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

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

  async function handleCopy() {
    const el = document.getElementById("goa-export-card");
    if (!el) return toast.error("Card not ready");
    setBusy(true);
    try {
      const ok = await copyNodeToClipboard(el);
      if (ok) {
        setCopied(true);
        toast.success("Card copied to clipboard! Ready to paste into Slack/X/Discord 📋", { icon: "✨" });
        setTimeout(() => setCopied(false), 2500);
      } else {
        toast.error("Clipboard copy failed. Try downloading instead.");
      }
    } catch {
      toast.error("Clipboard permission denied.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-3">
      <FormatSelector value={fmt} onChange={setFmt} />
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <button
          onClick={dl}
          disabled={busy}
          className="btn bg-yellow-sun text-ink font-bold shadow-lg transition hover:scale-[1.02] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm"
        >
          <Download size={16} />
          {busy ? "Rendering…" : `Download ${fmt.toUpperCase()}`}
        </button>
        <button
          onClick={handleCopy}
          disabled={busy}
          type="button"
          title="Copy image to clipboard"
          className="btn bg-ink/80 text-yellow-sun hover:bg-ink hover:text-cream border border-yellow-sun/30 font-bold px-3 py-2.5 rounded-xl transition hover:scale-[1.02] active:scale-95 disabled:opacity-50"
        >
          {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
        </button>
      </div>
      <p className="text-[11px] text-cream/60 text-center">
        High-resolution 3000px render ready for print & social sharing.
      </p>
    </div>
  );
}

