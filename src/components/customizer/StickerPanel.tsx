import { useState } from "react";
import { stickers } from "../../data/stickers";
import type { PlacedSticker } from "../../types";
import { Trash2, Sparkles } from "lucide-react";

const categories = [
  { id: "all", label: "All ✨" },
  { id: "goa", label: "Goa 🌴", emojis: ["🌴", "🥥", "🛵", "🍾", "🍹", "🏛️", "🌺"] },
  { id: "tech", label: "Hacker ⚡", emojis: ["💻", "⚡", "🔥", "💾", "🚀", "🎟️", "📍"] },
  { id: "beach", label: "Beach 🌊", emojis: ["☀️", "🌊", "🎧", "🐚", "⛵", "🏄", "🦀", "🎭", "🌙"] },
];

export default function StickerPanel({
  onAdd,
  placedStickers = [],
  onRemove,
  onClearAll,
}: {
  onAdd: (s: PlacedSticker) => void;
  placedStickers?: PlacedSticker[];
  onRemove?: (index: number) => void;
  onClearAll?: () => void;
}) {
  const [activeTab, setActiveTab] = useState("all");

  const filteredStickers = stickers.filter((s) => {
    if (activeTab === "all") return true;
    const cat = categories.find((c) => c.id === activeTab);
    return cat?.emojis?.includes(s.emoji);
  });

  return (
    <div className="grid gap-3">
      <div>
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveTab(c.id)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                activeTab === c.id
                  ? "bg-pink-hot text-cream shadow-sm"
                  : "bg-ink/50 text-cream/70 hover:bg-ink/80 hover:text-cream border border-yellow-sun/10"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-6 gap-2">
          {filteredStickers.map((s) => (
            <button
              key={s.id}
              type="button"
              title={s.label}
              onClick={() =>
                onAdd({
                  ...s,
                  x: 25 + Math.random() * 50,
                  y: 25 + Math.random() * 50,
                  r: Math.random() * 30 - 15,
                  s: 1 + Math.random() * 0.2,
                })
              }
              className="group relative flex aspect-square items-center justify-center rounded-xl border border-yellow-sun/15 bg-ink/50 text-2xl transition hover:scale-115 hover:border-pink-hot hover:bg-pink-hot/20 hover:shadow-lg active:scale-95"
            >
              <span>{s.emoji}</span>
              <span className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition whitespace-nowrap rounded bg-ink/90 px-1.5 py-0.5 text-[9px] font-bold text-yellow-sun z-20 border border-yellow-sun/30">
                {s.label}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-cream/55 flex items-center gap-1">
          <Sparkles size={12} className="text-yellow-sun shrink-0" />
          <span>Click sticker to drop on card, then drag directly on live preview.</span>
        </p>
      </div>

      {placedStickers.length > 0 && (
        <div className="border-t border-yellow-sun/15 pt-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-yellow-sun">
              Active Stickers ({placedStickers.length})
            </span>
            {onClearAll && (
              <button
                type="button"
                onClick={onClearAll}
                className="flex items-center gap-1 text-[11px] font-bold text-pink-hot hover:underline"
              >
                <Trash2 size={12} /> Clear all
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {placedStickers.map((st, idx) => (
              <div
                key={st.id + idx}
                className="flex items-center gap-1.5 rounded-full border border-yellow-sun/25 bg-ink/70 px-2.5 py-1 text-xs text-cream shadow-sm"
              >
                <span>{st.emoji}</span>
                <span className="text-[10px] font-medium text-cream/80">{st.label}</span>
                {onRemove && (
                  <button
                    type="button"
                    onClick={() => onRemove(idx)}
                    className="ml-0.5 rounded-full p-0.5 text-cream/50 transition hover:bg-pink-hot hover:text-white"
                    title={`Remove ${st.label}`}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

