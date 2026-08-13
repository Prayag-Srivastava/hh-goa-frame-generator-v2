import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
  Share2,
  MessageCircle,
  Link as LinkIcon,
  Eye,
  X as CloseIcon,
  Sparkles,
  Copy,
  Check,
  Download,
  ExternalLink,
} from "lucide-react";
import {
  getNodeFile,
  getNodeDataUrl,
  copyNodeToClipboard,
  exportNode,
} from "../../lib/exportCard";

export default function ShareButtons({ id }: { id: string }) {
  const url = `${window.location.origin}/card/${id}`;
  const [showPreview, setShowPreview] = useState(false);
  const [previewImg, setPreviewImg] = useState<string | null>(null);
  const [sharing, setSharing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const captionText = `Just claimed my official 1-of-1 Hacker House Goa 2026 builder graphic! 🌴💳 Shipping live code on the Goa coast. #FrameInGoa #HackerHouseGoa`;

  // Dynamically update page meta tags for OG / Twitter card preview
  useEffect(() => {
    const el = document.getElementById("goa-export-card");
    if (!el) return;
    getNodeDataUrl(el).then((dataUrl) => {
      setPreviewImg(dataUrl);

      // Update OG Meta Tags
      let ogImg = document.querySelector('meta[property="og:image"]');
      if (!ogImg) {
        ogImg = document.createElement("meta");
        ogImg.setAttribute("property", "og:image");
        document.head.appendChild(ogImg);
      }
      ogImg.setAttribute("content", dataUrl);

      let twImg = document.querySelector('meta[name="twitter:image"]');
      if (!twImg) {
        twImg = document.createElement("meta");
        twImg.setAttribute("name", "twitter:image");
        document.head.appendChild(twImg);
      }
      twImg.setAttribute("content", dataUrl);

      let twCard = document.querySelector('meta[name="twitter:card"]');
      if (!twCard) {
        twCard = document.createElement("meta");
        twCard.setAttribute("name", "twitter:card");
        document.head.appendChild(twCard);
      }
      twCard.setAttribute("content", "summary_large_image");
    });
  }, [id]);

  async function handleShareToX() {
    const el = document.getElementById("goa-export-card");
    if (!el) return toast.error("Card graphic not ready");
    setSharing(true);

    const isLocalhost =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    const tweetIntentUrl = `https://x.com/intent/post?text=${encodeURIComponent(captionText)}&url=${encodeURIComponent(url)}`;

    try {
      // Copy rendered graphic to clipboard so user can press Ctrl+V to attach directly
      await copyNodeToClipboard(el);

      if (isLocalhost) {
        toast.success(
          "Redirecting to X! Graphic copied to clipboard — press Ctrl+V in Twitter to attach 📸",
          {
            icon: "🚀",
            duration: 5000,
          }
        );
      } else {
        toast.success(
          "Redirecting to X! Caption & #FrameInGoa pre-filled 🚀",
          {
            icon: "✨",
            duration: 3500,
          }
        );
      }
    } catch (err) {
      // Ignore clipboard error and proceed to redirect
    } finally {
      setSharing(false);
      window.open(tweetIntentUrl, "_blank", "noopener,noreferrer");
    }
  }

  async function openSocialPreview() {
    const el = document.getElementById("goa-export-card");
    if (el) {
      const dataUrl = await getNodeDataUrl(el);
      setPreviewImg(dataUrl);
    }
    setShowPreview(true);
  }

  function copyLink() {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(true);
      toast.success("Link copied! Live preview ready 📋");
      setTimeout(() => setCopiedLink(false), 2500);
    });
  }

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center gap-2">
        {/* SHARE TO X MAIN BUTTON */}
        <button
          type="button"
          onClick={handleShareToX}
          disabled={sharing}
          className="btn bg-sky-500 hover:bg-sky-600 text-white font-extrabold shadow-lg transition hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs"
          title="Share direct graphic to X with caption and #FrameInGoa"
        >
          <Share2 size={15} />
          <span>{sharing ? "Rendering Share…" : "Share to X"}</span>
        </button>

        {/* LIVE LINK & OG PREVIEW MODAL TRIGGER */}
        <button
          type="button"
          onClick={openSocialPreview}
          className="btn bg-ink/80 hover:bg-ink text-yellow-sun border border-yellow-sun/30 font-bold px-3 py-2.5 rounded-xl text-xs transition hover:scale-[1.03] flex items-center gap-1.5"
          title="Preview X Tweet Card & OG Image"
        >
          <Eye size={15} />
          <span>Preview X Post</span>
        </button>

        {/* WHATSAPP */}
        <a
          className="btn bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md transition hover:scale-105 p-2.5 rounded-xl"
          target="_blank"
          rel="noopener noreferrer"
          href={`https://wa.me/?text=${encodeURIComponent(`Check out my official Hacker House Goa 2026 builder graphic! 🌴💳 #FrameInGoa ${url}`)}`}
          title="Share to WhatsApp"
        >
          <MessageCircle size={15} />
        </a>

        {/* COPY LINK */}
        <button
          type="button"
          className="btn bg-cream/90 hover:bg-cream text-ink font-bold shadow-md transition hover:scale-105 p-2.5 rounded-xl"
          onClick={copyLink}
          title="Copy public link"
        >
          {copiedLink ? <Check size={15} className="text-emerald-600" /> : <LinkIcon size={15} />}
        </button>
      </div>

      {/* X SOCIAL LINK PREVIEW MODAL */}
      {showPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-fade-in"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border border-yellow-sun/30 bg-[#000000] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-sky-400" />
                <h3 className="font-syne text-sm font-bold uppercase tracking-wider text-cream">
                  X Post & Link Preview (#FrameInGoa)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="rounded-full p-1 text-cream/60 hover:bg-white/10 hover:text-white"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            {/* MOCK TWEET CARD */}
            <div className="rounded-2xl border border-white/15 bg-[#16181c] p-4 text-left shadow-inner">
              {/* TWEET AUTHOR */}
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-pink-hot to-yellow-sun grid place-items-center text-ink font-black text-sm">
                  🏝️
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm text-white">Hacker Builder</span>
                    <span className="text-sky-400 text-xs">✓</span>
                  </div>
                  <span className="text-xs text-zinc-400">@HHGoa2026 · just now</span>
                </div>
              </div>

              {/* TWEET TEXT WITH HIGHLIGHTED HASHTAG */}
              <p className="text-sm leading-relaxed text-zinc-100 mb-3">
                Just claimed my official 1-of-1 Hacker House Goa 2026 builder graphic! 🌴💳 Shipping live code on the Goa coast.{" "}
                <span className="text-sky-400 font-bold">#FrameInGoa</span>{" "}
                <span className="text-sky-400 font-bold">#HackerHouseGoa</span>
              </p>

              {/* LIVE GENERATED GRAPHIC OG CARD PREVIEW */}
              {previewImg ? (
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <img
                    src={previewImg}
                    alt="Generated Goa Frame Preview"
                    className="w-full max-h-72 object-contain bg-black"
                  />
                  <div className="p-3 bg-zinc-900 border-t border-white/5 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-zinc-200">Hacker House Goa 2026 Official Graphic</p>
                      <p className="text-[11px] text-zinc-400">{url}</p>
                    </div>
                    <ExternalLink size={14} className="text-zinc-500" />
                  </div>
                </div>
              ) : (
                <div className="grid h-48 w-full place-items-center rounded-2xl bg-zinc-900 text-xs text-zinc-500">
                  Rendering OG Card Preview…
                </div>
              )}
            </div>

            {/* MODAL ACTION BUTTONS */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowPreview(false);
                  handleShareToX();
                }}
                className="btn bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs py-2.5 rounded-xl shadow-md transition hover:scale-105 flex items-center justify-center gap-1.5"
              >
                <Share2 size={14} /> Post to X Now
              </button>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("goa-export-card");
                  if (el) exportNode(el, "png", "goa-frame");
                }}
                className="btn bg-yellow-sun text-ink font-bold text-xs py-2.5 rounded-xl shadow-md transition hover:scale-105 flex items-center justify-center gap-1.5"
              >
                <Download size={14} /> Download PNG
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

