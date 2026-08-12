import toast from "react-hot-toast";
import { Share2, MessageCircle, Link as LinkIcon } from "lucide-react";

export default function ShareButtons({ id }: { id: string }) {
  const url = `${window.location.origin}/card/${id}`;

  const tweetText = `Just claimed my official 1-of-1 Hacker House Goa 2026 builder identity pass! 🌴💳\n\nShipping live code on the Goa coast. Get framed for the beach residency! 🌊✨\n\n#FrameInGoa #HackerHouseGoa #HHGoa2026`;

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(url)}`;
  const waUrl = `https://wa.me/?text=${encodeURIComponent(`Check out my official Hacker House Goa 2026 builder pass! 🌴💳 ${url}`)}`;

  return (
    <div className="flex flex-wrap gap-2">
      <a
        className="btn bg-sky-500 hover:bg-sky-600 text-white font-bold shadow-md transition hover:scale-105"
        target="_blank"
        rel="noopener noreferrer"
        href={tweetUrl}
      >
        <Share2 size={16} /> Share to X
      </a>
      <a
        className="btn bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md transition hover:scale-105"
        target="_blank"
        rel="noopener noreferrer"
        href={waUrl}
      >
        <MessageCircle size={16} /> WhatsApp
      </a>
      <button
        type="button"
        className="btn bg-cream/90 hover:bg-cream text-ink font-bold shadow-md transition hover:scale-105"
        onClick={() =>
          navigator.clipboard
            .writeText(url)
            .then(() => toast.success("Link copied to clipboard! 📋"))
        }
      >
        <LinkIcon size={16} /> Copy Link
      </button>
    </div>
  );
}
