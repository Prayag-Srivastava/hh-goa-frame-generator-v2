import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import PageTransition from "../components/layout/PageTransition";
import CardFlip from "../components/cards/CardFlip";
import DownloadPanel from "../components/export/DownloadPanel";
import ShareButtons from "../components/export/ShareButtons";
import { Panel } from "../components/ui/Card";
import { getCard, makeCard, saveCard } from "../lib/cardGenerator";
import type { CardData } from "../types";
import { useCallback } from "react";
import { getNodeFile } from "../lib/exportCard";
import { supabase } from "../lib/supabase";
export default function CardView() {
  const { id } = useParams();
  const [card, setCard] = useState<CardData | null>(null);
  useEffect(() => {
    let c = id ? getCard(id) : null;
    if (!c) {
      c = makeCard({ name: "DEMO HACKER", rarity: "EPIC", variant: "trance" });
      saveCard(c);
    }
    setCard(c);
    document.title = c.name + " · GOA//FRAME";
  }, [id]);
  const prepareShare = useCallback(async () => {
  const element = document.getElementById("pfp-template-card");

  if (!element) {
    throw new Error("Card element not found");
  }

  const file = await getNodeFile(
    element,
    `${card?.id || "goa-frame"}.png`,
  );

  if (!file) {
    throw new Error("Could not generate card image");
  }

  const filePath = `cards/${card?.id || Date.now()}.png`;

  const { error: uploadError } = await supabase.storage
    .from("HHGoa")
    .upload(filePath, file, {
      contentType: "image/png",
      upsert: true,
    });

  if (uploadError) {
    throw uploadError;
  }

  const { data } = supabase.storage
    .from("HHGoa")
    .getPublicUrl(filePath);

  if (!data.publicUrl) {
    throw new Error("Could not get public image URL");
  }

  return data.publicUrl;
}, [card]);
  if (!card) return null;
  return (
    <PageTransition>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,#0F4C3A,#0a1810_65%)] px-4 pt-28">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_340px]">
          <div className="grid place-items-center">
            <CardFlip card={card} />
          </div>
          <Panel className="h-fit">
            <p className="font-hand text-3xl text-pink-hot">public artifact</p>
            <h1 className="font-display text-5xl text-yellow-sun">
              {card.name}
            </h1>
            <p className="mt-3 text-cream/70">
              {card.rarity} · {card.passCode} · {card.goaHq} HQ
            </p>
            <p className="mt-2 text-sm">{card.shipping}</p>
            <div className="mt-6">
             <ShareButtons
  id={card.id}
  onPrepareShare={prepareShare}
/>
            </div>
            <div className="mt-6">
              <DownloadPanel name={card.name.replace(/\s+/g, "-")} />
            </div>
            <Link
              to="/create"
              className="btn mt-6 w-full bg-pink-hot text-cream"
            >
              Build yours
            </Link>
          </Panel>
        </div>
      </div>
    </PageTransition>
  );
}
