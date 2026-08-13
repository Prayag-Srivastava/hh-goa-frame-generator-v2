import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import PageTransition from "../components/layout/PageTransition";
import CardFlip from "../components/cards/CardFlip";
import DownloadPanel from "../components/export/DownloadPanel";
import ShareButtons from "../components/export/ShareButtons";
import { Panel } from "../components/ui/Card";
import { getCard, saveCard } from "../lib/cardGenerator";
import type { CardData } from "../types";
import { getNodeFile } from "../lib/exportCard";
import { supabase, getCardFromSupabase, saveCardToSupabase } from "../lib/supabase";

export default function CardView() {
  const { id } = useParams();
  const [card, setCard] = useState<CardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadCardData() {
      if (!id) {
        if (isMounted) {
          setNotFound(true);
          setLoading(false);
        }
        return;
      }

      // First check local storage
      let c = getCard(id);
      if (c) {
        if (isMounted) {
          setCard(c);
          document.title = c.name + " · GOA//FRAME";
          setLoading(false);
        }
        return;
      }

      // If not in local storage, fetch from Supabase DB
      const remoteCard = await getCardFromSupabase(id);
      if (remoteCard) {
        saveCard(remoteCard);
        if (isMounted) {
          setCard(remoteCard);
          document.title = remoteCard.name + " · GOA//FRAME";
          setLoading(false);
        }
      } else {
        if (isMounted) {
          setNotFound(true);
          setLoading(false);
        }
      }
    }

    loadCardData();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const prepareShare = useCallback(async () => {
    const element =
      document.getElementById("shareable-card") ||
      document.getElementById("pfp-template-card") ||
      document.getElementById("id-template-card") ||
      document.getElementById("goa-export-card");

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

    if (card) {
      await saveCardToSupabase(card, data.publicUrl);
    }

    return `${window.location.origin}/api/card/${encodeURIComponent(card?.id || "")}`;
  }, [card]);

  if (loading) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,#0F4C3A,#0a1810_65%)] flex items-center justify-center text-cream">
          <p className="font-mono text-lg animate-pulse">Loading card...</p>
        </div>
      </PageTransition>
    );
  }

  if (notFound || !card) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,#0F4C3A,#0a1810_65%)] px-4 pt-28 flex flex-col items-center justify-center text-center">
          <h1 className="font-display text-4xl text-yellow-sun mb-4">404 - Card Not Found</h1>
          <p className="text-cream/70 mb-6">The requested Hacker House Goa card could not be found.</p>
          <Link to="/create" className="btn bg-pink-hot text-cream">
            Build Your Card
          </Link>
        </div>
      </PageTransition>
    );
  }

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
