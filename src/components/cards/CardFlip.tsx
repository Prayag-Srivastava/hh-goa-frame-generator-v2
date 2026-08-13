import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import QRCode from "qrcode";
import type { CardData } from "../../types";
import CardCanvas from "./CardCanvas";
import { useMouseTilt } from "../../hooks/useMouseTilt";

export default function CardFlip({
  card,
  onStickerMove,
  onStickerRemove,
  onPhotoChange,
}: {
  card: CardData;
  onStickerMove?: (i: number, x: number, y: number) => void;
  onStickerRemove?: (i: number) => void;
  onPhotoChange?: (changes: Partial<CardData>) => void;
}) {
  const [flip, setFlip] = useState(false);
  const [qr, setQr] = useState("");
  const tilt = useMouseTilt(15);

  useEffect(() => {
    QRCode.toDataURL(location.origin + "/card/" + card.id, {
      margin: 1,
      color: { dark: "#0a1810", light: "#FBF5E4" },
    }).then(setQr);
  }, [card.id]);

  return (
    <motion.div
      {...tilt}
      style={tilt.style as any}
      onClick={() => setFlip(!flip)}
      className="relative cursor-pointer [perspective:1200px]"
    >
      <motion.div
        animate={{ rotateY: flip ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        className="relative [transform-style:preserve-3d]"
      >
        <div className="[backface-visibility:hidden]">
          <CardCanvas
            card={card}
            onStickerMove={onStickerMove}
            onStickerRemove={onStickerRemove}
            onPhotoChange={onPhotoChange}
          />
        </div>
        <div className="absolute inset-0 grid place-items-center rounded-[2rem] bg-gradient-to-br from-forest-deep via-[#0a1f16] to-ink p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)] border border-yellow-sun/30 shadow-2xl">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-hot font-syne mb-1">
              Official Verification
            </span>
            <h2 className="font-bebas text-5xl text-yellow-sun tracking-widest gradient-gold-text">
              GOA // FRAME
            </h2>
            {qr && (
              <div className="my-5 rounded-2xl p-2.5 bg-yellow-sun/10 border border-yellow-sun/30 backdrop-blur shadow-inner">
                <img
                  src={qr}
                  className="h-40 w-40 rounded-xl"
                  alt="QR Code"
                />
              </div>
            )}
            <p className="font-code text-sm font-black text-pink-hot tracking-widest uppercase border border-pink-hot/30 bg-pink-hot/10 px-3 py-1 rounded-full">
              {card.serial || "GF-2026-001"}
            </p>
            <p className="mt-3 text-xs font-semibold text-cream/80 font-sans tracking-wide leading-relaxed">
              Signed by 2:47 PM Studio
              <br />
              <span className="text-yellow-sun font-bold">1 of 1 Pass</span> · Hacker House Goa 2026
            </p>
            <div className="mt-4 text-4xl tracking-widest">🌴🌊☀️</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
