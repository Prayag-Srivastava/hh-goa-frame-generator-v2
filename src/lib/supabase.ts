import { createClient } from "@supabase/supabase-js";
import type { CardData } from "../types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
);

export async function saveCardToSupabase(card: CardData, imageUrl?: string) {
  try {
    const row = {
      id: card.id,
      created_at: card.createdAt,
      mode: card.mode,
      name: card.name,
      role: card.role,
      crew: card.crew,
      shipping: card.shipping,
      stack: card.stack,
      callsign: card.callsign,
      github: card.github,
      pass_code: card.passCode,
      serial: card.serial,
      archetype_id: card.archetypeId,
      rarity: card.rarity,
      variant: card.variant,
      photo: card.photo,
      filter: card.filter,
      color: card.color,
      border: card.border,
      font: card.font,
      text_color: card.textColor,
      glow: card.glow,
      pattern: card.pattern,
      stickers: card.stickers,
      photo_zoom: card.photoZoom,
      photo_rotate: card.photoRotate,
      photo_x: card.photoX,
      photo_y: card.photoY,
      goa_hq: card.goaHq,
      weather: card.weather,
      moon: card.moon,
      image_url: imageUrl,
    };

    const { error } = await supabase.from("cards").upsert(row, { onConflict: "id" });
    if (error) {
      console.error("Supabase DB save error:", error);
    }
  } catch (err) {
    console.error("Error saving card to Supabase:", err);
  }
}

export async function getCardFromSupabase(id: string): Promise<CardData | null> {
  try {
    const { data, error } = await supabase
      .from("cards")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error || !data) {
      return null;
    }

    const card: CardData = {
      id: data.id,
      createdAt: Number(data.created_at || data.createdAt || Date.now()),
      mode: data.mode || "pfp",
      name: data.name || "",
      role: data.role || "",
      crew: data.crew || "",
      shipping: data.shipping || "",
      stack: Array.isArray(data.stack) ? data.stack : [],
      callsign: data.callsign || "",
      github: data.github || "",
      passCode: data.pass_code || data.passCode || "",
      serial: data.serial || "",
      archetypeId: data.archetype_id || data.archetypeId || "susegad",
      rarity: data.rarity || "COMMON",
      variant: data.variant || "pfp-classic",
      photo: data.photo,
      filter: data.filter || "original",
      color: data.color || "#FF3D8B",
      border: data.border ?? 12,
      font: data.font || "JetBrains Mono",
      textColor: data.text_color || data.textColor || "#FBF5E4",
      glow: data.glow ?? true,
      pattern: data.pattern || "azulejo",
      stickers: Array.isArray(data.stickers) ? data.stickers : [],
      photoZoom: Number(data.photo_zoom ?? data.photoZoom ?? 1),
      photoRotate: Number(data.photo_rotate ?? data.photoRotate ?? 0),
      photoX: Number(data.photo_x ?? data.photoX ?? 0),
      photoY: Number(data.photo_y ?? data.photoY ?? 0),
      goaHq: data.goa_hq || data.goaHq || "",
      weather: data.weather || "",
      moon: data.moon || "",
    };

    return card;
  } catch (err) {
    console.error("Error fetching card from Supabase:", err);
    return null;
  }
}