import { stickers } from "../../data/stickers";
import type { PlacedSticker } from "../../types";
import { Trash2 } from "lucide-react";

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
  return (
    <div className="grid gap-4">
      <div>
        <p className="mb-2 text-xs text-cream/60">
          Click an emoji to place a Goan sticker on your card. Drag or delete directly on preview.
        </p>
        <div className="grid grid-cols-6 gap-2">
          {stickers.map((s) => (
            <button
              key={s.id}
              title={s.label}
              onClick={() =>
                onAdd({
                  ...s,
                  x: 20 + Math.random() * 60,
                  y: 20 + Math.random() * 60,
                  r: Math.random() * 30 - 15,
                  s: 1 + Math.random() * 0.3,
                })
              }
              className="rounded-xl bg-ink/50 p-2 text-2xl transition hover:scale-110 hover:bg-pink-hot/30"
            >
              {s.emoji}
            </button>
          ))}
        </div>
      </div>

      {placedStickers.length > 0 && (
        <div className="border-t border-cream/10 pt-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-yellow-sun">
              Active Stickers ({placedStickers.length})
            </span>
            {onClearAll && (
              <button
                type="button"
                onClick={onClearAll}
                className="flex items-center gap-1 text-[11px] text-pink-hot hover:underline"
              >
                <Trash2 size={12} /> Clear all
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {placedStickers.map((st, idx) => (
              <div
                key={st.id + idx}
                className="flex items-center gap-1.5 rounded-full border border-yellow-sun/20 bg-ink/60 px-3 py-1 text-xs text-cream"
              >
                <span>{st.emoji}</span>
                <span className="text-[10px] text-cream/70">{st.label}</span>
                {onRemove && (
                  <button
                    type="button"
                    onClick={() => onRemove(idx)}
                    className="ml-1 rounded-full p-0.5 text-cream/50 transition hover:bg-pink-hot hover:text-white"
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
