import type { CardData } from "../../types";
import PFPFrame from "./pfp/PFPFrames";
import IDLayout from "./id/IDLayouts";
import RarityOverlay from "./RarityOverlay";
export default function CardCanvas({
  card,
  exporting = false,
  onStickerMove,
  onStickerRemove,
  onPhotoChange,
}: {
  card: CardData;
  exporting?: boolean;
  onStickerMove?: (i: number, x: number, y: number) => void;
  onStickerRemove?: (i: number) => void;
  onPhotoChange?: (changes: Partial<CardData>) => void;
}) {
  const fx =
    card.mode === "pfp"
      ? `${card.rarity === "RARE" ? "shimmer" : ""} ${card.rarity === "LEGENDARY" ? "legendary-particles" : ""} ${card.rarity === "MYTHIC" ? "aurora" : ""}`
      : "";
  return (
    <div id="goa-export-card" className={`relative ${fx}`}>
      {card.mode === "pfp" ? (
        <PFPFrame
          card={card}
          exporting={exporting}
          onStickerMove={onStickerMove}
          onStickerRemove={onStickerRemove}
          onPhotoChange={onPhotoChange}
        />
      ) : (
        <IDLayout
          card={card}
          onStickerMove={onStickerMove}
          onStickerRemove={onStickerRemove}
          onPhotoChange={onPhotoChange}
        />
      )}{" "}
      {card.mode === "pfp" && <RarityOverlay rarity={card.rarity} />}
    </div>
  );
}
