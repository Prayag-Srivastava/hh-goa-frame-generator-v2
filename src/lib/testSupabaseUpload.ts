import { supabase } from "./supabase";

export async function uploadCardImage(
  blob: Blob,
  cardId: string,
): Promise<string> {
  const filePath = `cards/${cardId}.png`;

  const { error } = await supabase.storage
    .from("HHGoa")
    .upload(filePath, blob, {
      contentType: "image/png",
      upsert: true,
    });

  if (error) {
    console.error("CARD UPLOAD ERROR:", error);
    throw error;
  }

  const { data } = supabase.storage
    .from("HHGoa")
    .getPublicUrl(filePath);

  console.log("CARD PUBLIC URL:", data.publicUrl);

  return data.publicUrl;
}