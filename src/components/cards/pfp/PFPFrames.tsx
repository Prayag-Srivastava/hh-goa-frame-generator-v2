import type { PointerEvent as ReactPointerEvent } from "react";
import type { CardData } from "../../../types";
import { filterCss } from "../../../lib/imageProcess";

type Box = {
  x: number;
  y: number;
  w: number;
  h: number;
};

type Template = {
  src: string;
  ratio: string;
  photo: Box;
  label: string;
  glow: string;
};

const templates: Record<string, Template> = {
  "pfp-natural":{
    src: "/templates/pfpNatural2.png",
    ratio: "620/666",
    photo: {
      x: 13.3 ,
      y: 13.9,
      w: 74.,
      h: 56.7,
    },
    label: "NATURAL COAST",
    glow: "",
  },
  "pfp-classic": {
    src: "/templates/pfp-classic.png",
    ratio: "620/666",
    photo: {
      x: 13.3 ,
      y: 13.6,
      w: 73.4,
      h: 56.7,
    },
    label: "CLASSIC COAST",
    glow: "",
  },

  "pfp-neon": {
    src: "/templates/pfp-neon.png",
    ratio: "578/661",
    photo: {
      x: 12.5,
      y: 15.8,
      w: 75.0,
      h: 57.5,
    },
    label: "NEON BEACH",
    glow: "",
  },

  "pfp-village": {
    src: "/templates/pfp-village.png",
    ratio: "555/657",
    photo: {
      x: 13.3,
      y: 18.8,
      w: 73.5,
      h: 57.5,
    },
    label: "VILLAGE SUNSET",
    glow: "",
  },

  "pfp-jungle": {
    src: "/templates/pfp-jungle.png",
    ratio: "578/660",
    photo: {
      x: 15.2,
      y: 19.89,
      w: 70.5,
      h: 57.5,
    },
    label: "JUNGLE PORTAL",
    glow: "#",
  },
};

export default function PFPFrame({
  card,
  onStickerMove,
  onStickerRemove,
  onPhotoChange,
}: {
  card: CardData;
  exporting?: boolean;
  onStickerMove?: (
    i: number,
    x: number,
    y: number,
  ) => void;
  onStickerRemove?: (i: number) => void;
  onPhotoChange?: (changes: Partial<CardData>) => void;
}) {
  const t =
    templates[card.variant] ||
    templates["pfp-classic"];

  const handlePhotoPointerDown = (e: ReactPointerEvent) => {
    if (!onPhotoChange || !card.photo) return;
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const startPhotoX = card.photoX || 0;
    const startPhotoY = card.photoY || 0;

    const onPointerMove = (ev: PointerEvent) => {
      const deltaX = (ev.clientX - startX) * -0.5;
      const deltaY = (ev.clientY - startY) * -0.5;
      const newX = Math.round(startPhotoX + deltaX);
      const newY = Math.round(startPhotoY + deltaY);
      onPhotoChange({ photoX: newX, photoY: newY });
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  return (
    <div
      id="pfp-template-card"
      className="relative overflow-hidden rounded-[2rem] bg-black"
      style={{
        aspectRatio: t.ratio,
        width: "min(88vw, 520px)",
      }}
    >
      {/* =====================================================
          USER PHOTO
          ===================================================== */}

      <div
        className="group absolute z-20 overflow-hidden rounded-full select-none cursor-move"
        onPointerDown={handlePhotoPointerDown}
        style={{
          left: `${t.photo.x}%`,
          top: `${t.photo.y}%`,
          width: `${t.photo.w}%`,
          aspectRatio: "1 / 1",
        }}
      >
        {card.photo ? (
          <>
            <img
              src={card.photo}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
              style={{
                filter: filterCss(card.filter),
                objectPosition: `${50 + (card.photoX || 0)}% ${50 + (card.photoY || 0)}%`,
                transform: `
                  scale(${card.photoZoom || 1})
                  rotate(${card.photoRotate || 0}deg)
                `,
                transformOrigin: "center center",
              }}
            />
            <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-black/40 flex items-center justify-center text-yellow-sun text-[10px] font-black tracking-widest uppercase gap-1 backdrop-blur-[1px] rounded-full">
              <span>🖐️</span> DRAG PHOTO
            </div>
          </>
        ) : (
          <div className="grid h-full w-full place-items-center bg-black/20 text-6xl">
            👤
          </div>
        )}
      </div>

      {/* =====================================================
          TEMPLATE ART
          ===================================================== */}

      <img
  src={t.src}
  alt=""
  className="pointer-events-none absolute inset-0 z-10 h-full w-full select-none"
  draggable={false}
/>

      {/* =====================================================
          GLOW
          
          IMPORTANT:
          Do NOT use the old huge box-shadow here.
          html2canvas was spreading that translucent shadow
          over the entire exported image.
          ===================================================== */}

      {t.glow && (
        <div
          className="pointer-events-none absolute inset-0 z-30 rounded-[2rem]"
          style={{
            border: `2px solid ${t.glow}`,
            boxShadow: `inset 0 0 12px ${t.glow}55`,
          }}
        />
      )}

      {/* =====================================================
          RARITY
          ===================================================== */}

      <div className="pointer-events-none absolute left-[4%] top-[4%] z-40 flex items-center gap-1.5 rounded-full border border-yellow-sun/40 bg-black/75 px-3.5 py-1 text-xs font-bold tracking-widest text-yellow-sun backdrop-blur-md shadow-xl font-mono">
        <span className="text-pink-hot">✦</span>
        <span className="gradient-gold-text font-black">{card.rarity || "COMMON"}</span>
      </div>

      {/* =====================================================
          TEMPLATE LABEL
          ===================================================== */}
  {t.label !== "NATURAL COAST" && (
      <div className="pointer-events-none absolute bottom-[3%] left-1/2 z-40 -translate-x-1/2 flex items-center gap-2 rounded-full border border-yellow-sun/30 bg-black/85 px-5 py-1.5 text-xs font-black tracking-[0.25em] text-cream shadow-2xl backdrop-blur-md font-syne">
        
          <>
            <span className="text-pink-hot text-xs">🌴</span>
            <span className="text-yellow-sun font-extrabold uppercase">{t.label}</span>
            <span className="text-pink-hot text-xs">🌊</span>
          </>
          
      </div>
        
  )
}

      {/* =====================================================
          STICKERS
          ===================================================== */}

      {card.stickers.map((st, i) => (
        <div
          key={st.id + i}
          onClick={(e) =>
            e.stopPropagation()
          }
          onPointerDown={(e) =>
            startDrag(
              e,
              i,
              onStickerMove,
            )
          }
          className={`group absolute z-50 select-none ${
            onStickerMove
              ? "cursor-grab active:cursor-grabbing"
              : ""
          }`}
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            fontSize: 28 * st.s,
            transform: `translate(-50%,-50%) rotate(${st.r}deg)`,
            touchAction: "none",
          }}
        >
          {st.emoji}
          {onStickerRemove && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStickerRemove(i);
              }}
              className="absolute -right-2 -top-2 hidden h-4 w-4 place-items-center rounded-full bg-pink-hot text-[10px] font-bold text-cream shadow hover:scale-110 group-hover:grid"
              title="Remove sticker"
            >
              ✕
            </button>
          )}
        </div>
      ))}

      {/* =====================================================
          OUTER BORDER
          ===================================================== */}

      <div className="pointer-events-none absolute inset-0 z-[60] rounded-[2rem] ring-1 ring-white/10" />
    </div>
  );
}

function box(b: Box) {
  return {
    left: `${b.x}%`,
    top: `${b.y}%`,
    width: `${b.w}%`,
    height: `${b.h}%`,
  } as const;
}

function startDrag(
  e: ReactPointerEvent,
  i: number,
  move?: (
    i: number,
    x: number,
    y: number,
  ) => void,
) {
  if (!move) return;

  e.stopPropagation();

  const el =
    e.currentTarget
      .parentElement as HTMLElement;

  const upd = (
    ev: globalThis.PointerEvent,
  ) => {
    const r =
      el.getBoundingClientRect();

    move(
      i,
      Math.max(
        2,
        Math.min(
          98,
          ((ev.clientX - r.left) /
            r.width) *
            100,
        ),
      ),
      Math.max(
        2,
        Math.min(
          98,
          ((ev.clientY - r.top) /
            r.height) *
            100,
        ),
      ),
    );
  };

  upd(e.nativeEvent);

  window.addEventListener(
    "pointermove",
    upd,
  );

  window.addEventListener(
    "pointerup",
    () =>
      window.removeEventListener(
        "pointermove",
        upd,
      ),
    { once: true },
  );
}