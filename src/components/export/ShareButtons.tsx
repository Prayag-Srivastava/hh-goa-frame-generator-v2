import toast from "react-hot-toast";
import { Share2, MessageCircle, Link as LinkIcon } from "lucide-react";
import { getNodeFile, copyNodeToClipboard } from "../../lib/exportCard";

interface ShareButtonsProps {
  id: string;
  onPrepareShare: () => Promise<string>;
}

export default function ShareButtons({
  id,
  onPrepareShare,
}: ShareButtonsProps) {
  const tweetText = `Just claimed my official 1-of-1 Hacker House Goa 2026 builder identity pass! 🌴💳

Shipping live code on the Goa coast. Get framed for the beach residency! 🌊✨

#FrameInGoa #HackerHouseGoa #HHGoa2026`;

  const handleXShare = async () => {
    try {
      toast.loading("Preparing your card graphic...", { id: "x-share" });

      const imageUrl = await onPrepareShare();

      const element =
        document.getElementById("shareable-card") ||
        document.getElementById("pfp-template-card") ||
        document.getElementById("id-template-card") ||
        document.getElementById("goa-export-card");

      // Copy image to clipboard so user can press Ctrl+V to attach if desired
      if (element) {
        await copyNodeToClipboard(element);
      }

      toast.success("Card ready! Opening Twitter/X composer...", {
        id: "x-share",
      });

      const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        tweetText
      )}&url=${encodeURIComponent(imageUrl)}`;

      window.open(tweetUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      console.error("X share failed:", error);

      toast.error("Could not prepare your card for sharing.", {
        id: "x-share",
      });
    }
  };

  const handleWhatsApp = async () => {
    try {
      toast.loading("Preparing your card...", {
        id: "wa-share",
      });

      const imageUrl = await onPrepareShare();

      toast.success("Card ready!", {
        id: "wa-share",
      });

      const waUrl =
        `https://wa.me/?text=${encodeURIComponent(
          `Check out my official Hacker House Goa 2026 builder pass! 🌴💳 ${imageUrl}`,
        )}`;

      window.open(
        waUrl,
        "_blank",
        "noopener,noreferrer",
      );
    } catch (error) {
      console.error("WhatsApp share failed:", error);

      toast.error("Could not prepare your card.", {
        id: "wa-share",
      });
    }
  };

  const handleCopy = async () => {
    try {
      const imageUrl = await onPrepareShare();

      await navigator.clipboard.writeText(imageUrl);

      toast.success("Card link copied! 📋");
    } catch (error) {
      console.error("Copy failed:", error);

      toast.error("Could not prepare your card.");
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={handleXShare}
        className="btn bg-sky-500 hover:bg-sky-600 text-white font-bold shadow-md transition hover:scale-105"
      >
        <Share2 size={16} />
        Share to X
      </button>

      <button
        type="button"
        onClick={handleWhatsApp}
        className="btn bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md transition hover:scale-105"
      >
        <MessageCircle size={16} />
        WhatsApp
      </button>

      <button
        type="button"
        className="btn bg-cream/90 hover:bg-cream text-ink font-bold shadow-md transition hover:scale-105"
        onClick={handleCopy}
      >
        <LinkIcon size={16} />
        Copy Link
      </button>
    </div>
  );
}