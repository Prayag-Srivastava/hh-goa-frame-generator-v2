import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Sparkles,
  Dices,
  RotateCcw,
  User,
  Users,
  Briefcase,
  GitBranch,
  Zap,
  Sliders,
  Image as ImageIcon,
  Smile,
  Layers,
  CheckCircle2,
  Share2,
} from "lucide-react";
import PageTransition from "../components/layout/PageTransition";
import { Panel } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import PhotoUploader from "../components/upload/PhotoUploader";
import FilterPanel from "../components/upload/FilterPanel";
import FaceDetector from "../components/upload/FaceDetector";
import ArchetypeQuiz from "../components/quiz/ArchetypeQuiz";
import CardFlip from "../components/cards/CardFlip";
import RarityReveal from "../components/reveal/RarityReveal";
import StickerPanel from "../components/customizer/StickerPanel";
import DownloadPanel from "../components/export/DownloadPanel";
import ShareButtons from "../components/export/ShareButtons";
import { useCardStore } from "../hooks/useCardStore";
import { pfpFrames, idLayouts } from "../data/frames";
import { archetypes } from "../data/archetypes";
import { getGoaWeather } from "../lib/weatherApi";
import { useSounds } from "../hooks/useSounds";
import type { Mode } from "../types";
import { supabase, saveCardToSupabase } from "../lib/supabase";
import { saveCard } from "../lib/cardGenerator";
import { getNodeFile } from "../lib/exportCard";
const templateThumb = (id: string) =>
  (
    ({
      
      "card-Sunset": "/templates/chatgpt.png",
      "card-glow": "/templates/card-glow.png",
      "card-clean": "/templates/card-clean.png",
      "card-paper": "/templates/card-paper.png",
      "card-night": "/templates/card-night.png",
      "card-landscape": "/templates/card-landscape.png",
      "pfp-classic": "/templates/pfp-classic.png",
      "pfp-neon": "/templates/pfp-neon.png",
      "pfp-village": "/templates/pfp-village.png",
      "pfp-jungle": "/templates/pfp-jungle.png",
      "pfp-natural": "/templates/pfpNatural2.png",
    }) as Record<string, string>
  )[id];

const SAMPLE_PROFILES = [
  {
    name: "Aarav Sharma",
    crew: "Solana Pirates",
    role: "Rust Lead",
    github: "aarav-sol",
    callsign: "VagatorDev",
    shipping: "DeFi Yield Aggregator",
    stack: ["Rust", "Solana", "Anchor"],
  },
  {
    name: "Maya Lin",
    crew: "Anjuna AI Lab",
    role: "Fullstack AI Engineer",
    github: "mayalin-ai",
    callsign: "CyberPalm",
    shipping: "Local Agent Studio",
    stack: ["Python", "React", "PyTorch"],
  },
  {
    name: "Satoshi Goa",
    crew: "Morjim ZK Squad",
    role: "Protocol Architect",
    github: "satoshi-goa",
    callsign: "Sunwave",
    shipping: "Zero-Knowledge Rollup",
    stack: ["Go", "ZK-SNARKs", "Circom"],
  },
  {
    name: "Devin Vance",
    crew: "Baga Web3",
    role: "Frontend Hacker",
    github: "devinvance",
    callsign: "CoastalCode",
    shipping: "Goa NFT Marketplace",
    stack: ["TypeScript", "Next.js", "Tailwind"],
  },
];

export default function Create() {
  const [params, setSearchParams] = useSearchParams();
  const nav = useNavigate();
  const { draft, setDraft, generate } = useCardStore();
  const [showReveal, setShowReveal] = useState(false);
  const [activeTab, setActiveTab] = useState<"templates" | "fit" | "identity" | "stickers">("identity");
  const snd = useSounds();

  const mode = (params.get("mode") as Mode) || draft.mode || "pfp";
  const isId = mode === "id";

  useEffect(() => {
    setDraft({ mode, variant: isId ? "card-Sunset" : "pfp-natural" });
    getGoaWeather().then((weather) => setDraft({ weather }));
  }, [mode]);
const prepareShare = async () => {
  const element =
    document.getElementById("shareable-card") ||
    document.getElementById("pfp-template-card") ||
    document.getElementById("id-template-card") ||
    document.getElementById("goa-export-card");

  if (!element) {
    throw new Error("Card element not found");
  }

  const cardToSave = generate({ mode });
  saveCard(cardToSave);
  const cardId = cardToSave.id;

  const file = await getNodeFile(
    element,
    `${cardId}.png`,
  );

  if (!file) {
    throw new Error("Could not generate card image");
  }

  const filePath = `cards/${cardId}.png`;

  const { error } = await supabase.storage
    .from("HHGoa")
    .upload(filePath, file, {
      contentType: "image/png",
      upsert: true,
    });

  if (error) {
    console.error("Supabase upload error:", error);
    throw error;
  }

  const { data } = supabase.storage
    .from("HHGoa")
    .getPublicUrl(filePath);

  if (!data.publicUrl) {
    throw new Error("Could not get public image URL");
  }

  await saveCardToSupabase(cardToSave, data.publicUrl);

  return `${window.location.origin}/api/card/${encodeURIComponent(cardId)}`;
};
  const variants = useMemo(() => (isId ? idLayouts : pfpFrames), [isId]);

  function switchMode(newMode: Mode) {
    snd.play("stamp");
    setSearchParams({ mode: newMode });
  }

  function randomizeProfile() {
    snd.play("stamp");
    const p = SAMPLE_PROFILES[Math.floor(Math.random() * SAMPLE_PROFILES.length)];
    setDraft({
      name: p.name,
      crew: p.crew,
      role: p.role,
      github: p.github,
      callsign: p.callsign,
      shipping: p.shipping,
      stack: p.stack,
    });
    toast.success(`Loaded demo profile: ${p.name}! 🎲`, { icon: "🌴" });
  }

  function roll() {
    const card = generate({ mode });
    snd.play("stamp");
    snd.play(card.rarity);
    setShowReveal(true);
    toast.success("Card saved locally");
    setTimeout(() => nav("/card/" + card.id), 2300);
  }

  function moveSticker(i: number, x: number, y: number) {
    setDraft({
      stickers: draft.stickers.map((st, idx) =>
        idx === i ? { ...st, x, y } : st,
      ),
    });
  }

  function removeSticker(i: number) {
    setDraft({
      stickers: draft.stickers.filter((_, idx) => idx !== i),
    });
  }

  function clearStickers() {
    setDraft({ stickers: [] });
  }

  return (
    <PageTransition>
      <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,#0f5a3f,#0a3527_50%,#041d14)] px-4 pt-20 pb-16 overflow-hidden">
        {/* Background Overlay */}
        <div
          className="absolute inset-0 h-full w-full bg-cover bg-center opacity-50 pointer-events-none"
          style={{ backgroundImage: "url('/assets/goa_palm_coastal.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/50 via-forest-deep/75 to-ink/95 pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          {/* HEADER & NAVIGATION BAR */}
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-yellow-sun/20 pb-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-syne rounded-full bg-pink-hot/20 border border-pink-hot/40 px-3 py-0.5 text-[11px] font-black uppercase tracking-[0.22em] text-pink-hot">
                  Hacker House Goa 2026
                </span>
                <span className="font-mono text-xs font-bold text-cream/60">Studio v2.0</span>
              </div>
              <h1 className="font-syne text-4xl md:text-5xl font-black tracking-tight gradient-gold-text">
                {isId ? "💳 Builder Card Studio" : "🖼️ PFP Frame Generator"}
              </h1>
            </div>

            {/* ACTION CONTROLS & MODE TOGGLE */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={randomizeProfile}
                className="btn bg-ink/80 hover:bg-ink text-yellow-sun border border-yellow-sun/30 font-bold px-3.5 py-2 rounded-full text-xs shadow-md transition hover:scale-105 flex items-center gap-1.5"
                title="Randomize profile data with sample hacker house details"
              >
                <Dices size={15} className="animate-spin-slow" />
                <span>Surprise Me</span>
              </button>

              <div className="flex rounded-full bg-ink/80 p-1 border border-yellow-sun/30 shadow-xl backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => switchMode("pfp")}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 ${
                    !isId
                      ? "bg-yellow-sun text-ink shadow-md scale-105"
                      : "text-cream/80 hover:text-yellow-sun"
                  }`}
                >
                  🏝️ PFP Frame
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("id")}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 ${
                    isId
                      ? "bg-pink-hot text-cream shadow-md scale-105"
                      : "text-cream/80 hover:text-pink-hot"
                  }`}
                >
                  💳 ID Builder
                </button>
              </div>
            </div>
          </header>

          {/* STEP INDICATOR BAR */}
          <div className="mb-6 flex items-center justify-between overflow-x-auto gap-2 py-2 px-3 rounded-2xl bg-ink/50 border border-yellow-sun/15 text-[11px] font-bold text-cream/70 backdrop-blur">
            <span className="flex items-center gap-1.5 text-yellow-sun shrink-0">
              <CheckCircle2 size={13} className="text-pink-hot" /> 1. Upload Photo
            </span>
            <span className="text-cream/30">→</span>
            <span className="flex items-center gap-1.5 text-yellow-sun shrink-0">
              <CheckCircle2 size={13} className="text-pink-hot" /> 2. Pick Template
            </span>
            <span className="text-cream/30">→</span>
            <span className="flex items-center gap-1.5 text-yellow-sun shrink-0">
              <CheckCircle2 size={13} className="text-pink-hot" /> 3. Fill Identity
            </span>
            <span className="text-cream/30">→</span>
            <span className="flex items-center gap-1.5 text-yellow-sun shrink-0">
              <CheckCircle2 size={13} className="text-pink-hot" /> 4. Fit & FX
            </span>
            <span className="text-cream/30">→</span>
            <span className="flex items-center gap-1.5 text-pink-hot shrink-0">
              ✦ 5. Generate & Reveal
            </span>
          </div>

          {/* MAIN WORKSPACE GRID */}
          <div className="grid gap-6 lg:grid-cols-[460px_minmax(0,1fr)] items-start">
            
            {/* LEFT SIDE: STUDIO CONTROL DRAWER */}
            <aside className="grid content-start gap-4">
              
              {/* STUDIO SECTION TABS */}
              <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-ink/60 border border-yellow-sun/20 backdrop-blur">
                <button
                  type="button"
                  onClick={() => setActiveTab("identity")}
                  className={`flex flex-col items-center justify-center py-2 rounded-xl text-[11px] font-bold transition ${
                    activeTab === "identity"
                      ? "bg-yellow-sun text-ink shadow-md"
                      : "text-cream/70 hover:text-cream hover:bg-ink/40"
                  }`}
                >
                  <User size={15} className="mb-0.5" />
                  Identity
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("templates")}
                  className={`flex flex-col items-center justify-center py-2 rounded-xl text-[11px] font-bold transition ${
                    activeTab === "templates"
                      ? "bg-yellow-sun text-ink shadow-md"
                      : "text-cream/70 hover:text-cream hover:bg-ink/40"
                  }`}
                >
                  <Layers size={15} className="mb-0.5" />
                  Templates
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("fit")}
                  className={`flex flex-col items-center justify-center py-2 rounded-xl text-[11px] font-bold transition ${
                    activeTab === "fit"
                      ? "bg-yellow-sun text-ink shadow-md"
                      : "text-cream/70 hover:text-cream hover:bg-ink/40"
                  }`}
                >
                  <Sliders size={15} className="mb-0.5" />
                  Photo & Fit
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("stickers")}
                  className={`flex flex-col items-center justify-center py-2 rounded-xl text-[11px] font-bold transition ${
                    activeTab === "stickers"
                      ? "bg-yellow-sun text-ink shadow-md"
                      : "text-cream/70 hover:text-cream hover:bg-ink/40"
                  }`}
                >
                  <Smile size={15} className="mb-0.5" />
                  Stickers
                </button>
              </div>

              {/* PHOTO UPLOADER PERMANENT TOP CARD */}
              <Panel className="p-4 border-yellow-sun/30">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-wider text-yellow-sun flex items-center gap-1.5">
                    <ImageIcon size={14} className="text-pink-hot" /> Photo & Cutout
                  </h3>
                  {draft.photo && (
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      Photo Loaded
                    </span>
                  )}
                </div>
                <PhotoUploader onPhoto={(photo) => setDraft({ photo })} />
                <div className="mt-2.5">
                  <FaceDetector />
                </div>
              </Panel>

              {/* TAB CONTENT: IDENTITY */}
              {activeTab === "identity" && (
                <div className="grid gap-4">
                  {!isId && (
                    <Panel>
                      <h3 className="mb-2 text-xs font-black uppercase tracking-wider text-yellow-sun">
                        ✨ Hacker Archetype Quiz
                      </h3>
                      <ArchetypeQuiz
                        value={draft.archetypeId}
                        onDone={(id) =>
                          setDraft({
                            archetypeId: id,
                            color:
                              archetypes.find((a) => a.id === id)?.palette[0] ||
                              draft.color,
                          })
                        }
                      />
                    </Panel>
                  )}

                  <Panel>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-bold text-yellow-sun flex items-center gap-1.5">
                        <User size={16} className="text-pink-hot" />
                        {isId ? "Builder Card Details" : "PFP Identity Attributes"}
                      </h3>
                      <button
                        type="button"
                        onClick={randomizeProfile}
                        className="text-[11px] font-bold text-pink-hot hover:underline flex items-center gap-1"
                      >
                        <Dices size={12} /> Auto-fill
                      </button>
                    </div>

                    {isId ? (
                      <div className="grid gap-3">
                        <Input
                          icon={<User size={16} />}
                          label="Full Name"
                          value={draft.name}
                          onChange={(e) => setDraft({ name: e.target.value })}
                          placeholder="e.g. Satoshi Goa"
                        />
                        <Input
                          icon={<Users size={16} />}
                          label="Team / Squad Name"
                          value={draft.crew}
                          onChange={(e) => setDraft({ crew: e.target.value })}
                          placeholder="e.g. Solana Pirates"
                        />
                        <Input
                          icon={<Briefcase size={16} />}
                          label="Role / Title"
                          value={draft.role}
                          onChange={(e) => setDraft({ role: e.target.value })}
                          placeholder="e.g. Rust Protocol Lead"
                        />
                        <Input
                          icon={<GitBranch size={16} />}
                          label="GitHub Username"
                          value={draft.github}
                          onChange={(e) => setDraft({ github: e.target.value })}
                          placeholder="e.g. satoshi-goa"
                        />
                        <p className="text-[11px] text-cream/55 leading-relaxed">
                          ⚡ Four clean fields auto-align onto your chosen Goa conference pass template in real-time.
                        </p>
                      </div>
                    ) : (
                      <div className="grid gap-3">
                        <Input
                          icon={<User size={16} />}
                          label="Display Name"
                          value={draft.name}
                          onChange={(e) => setDraft({ name: e.target.value })}
                          placeholder="Name"
                        />
                        <Input
                          icon={<Briefcase size={16} />}
                          label="Role"
                          value={draft.role}
                          onChange={(e) => setDraft({ role: e.target.value })}
                          placeholder="Role"
                        />
                        <Input
                          icon={<Users size={16} />}
                          label="Crew / House"
                          value={draft.crew}
                          onChange={(e) => setDraft({ crew: e.target.value })}
                          placeholder="Crew"
                        />
                        <Input
                          icon={<Zap size={16} />}
                          label="Currently Shipping"
                          value={draft.shipping}
                          onChange={(e) => setDraft({ shipping: e.target.value })}
                          placeholder="Project name"
                        />
                        <Input
                          icon={<GitBranch size={16} />}
                          label="Tech Stack (3 max, comma-separated)"
                          value={draft.stack.join(", ")}
                          onChange={(e) =>
                            setDraft({
                              stack: e.target.value
                                .split(",")
                                .map((x) => x.trim())
                                .filter(Boolean)
                                .slice(0, 3),
                            })
                          }
                          placeholder="Rust, Solana, React"
                        />
                        <Input
                          icon={<User size={16} />}
                          label="Callsign"
                          value={draft.callsign}
                          onChange={(e) => setDraft({ callsign: e.target.value })}
                          placeholder="Callsign"
                        />
                      </div>
                    )}
                  </Panel>
                </div>
              )}

              {/* TAB CONTENT: TEMPLATES */}
              {activeTab === "templates" && (
                <Panel>
                  <h3 className="mb-3 font-bold text-yellow-sun flex items-center gap-1.5">
                    <Layers size={16} className="text-pink-hot" />
                    {isId ? "Choose Builder Card Template" : "Choose Goa PFP Frame"}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {variants.map((v) => {
                      const src = templateThumb(v.id);
                      const isSelected = draft.variant === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setDraft({ variant: v.id })}
                          className={`group relative overflow-hidden rounded-2xl text-left text-xs transition-all duration-200 hover:scale-[1.03] ${
                            isSelected
                              ? "bg-yellow-sun text-ink ring-2 ring-yellow-sun shadow-lg font-bold"
                              : "bg-ink/60 text-cream/90 border border-yellow-sun/20 hover:border-yellow-sun/50"
                          }`}
                        >
                          {src ? (
                            <div
                              className={`${isId ? "h-28" : "h-32"} bg-cover bg-center transition-transform duration-300 group-hover:scale-105`}
                              style={{ backgroundImage: `url(${src})` }}
                            />
                          ) : null}
                          <div className="p-2.5 flex items-center justify-between">
                            <span className="font-extrabold">{v.name}</span>
                            {isSelected && (
                              <span className="h-2 w-2 rounded-full bg-pink-hot animate-pulse" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </Panel>
              )}

              {/* TAB CONTENT: PHOTO & FIT */}
              {activeTab === "fit" && (
                <Panel>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-bold text-yellow-sun flex items-center gap-1.5">
                      <Sliders size={16} className="text-pink-hot" /> Photo & Filter Controls
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          photoZoom: 1,
                          photoRotate: 0,
                          photoX: 0,
                          photoY: 0,
                        })
                      }
                      className="text-[11px] font-bold text-cream/70 hover:text-yellow-sun flex items-center gap-1"
                      title="Reset fit settings"
                    >
                      <RotateCcw size={12} /> Reset Fit
                    </button>
                  </div>
                  <PhotoFit draft={draft} setDraft={setDraft} />
                </Panel>
              )}

              {/* TAB CONTENT: STICKERS */}
              {activeTab === "stickers" && (
                <Panel>
                  <h3 className="mb-3 font-bold text-yellow-sun flex items-center gap-1.5">
                    <Smile size={16} className="text-pink-hot" /> Goan Stickers & Decor
                  </h3>
                  <StickerPanel
                    onAdd={(s) => setDraft({ stickers: [...draft.stickers, s] })}
                    placedStickers={draft.stickers}
                    onRemove={removeSticker}
                    onClearAll={clearStickers}
                  />
                </Panel>
              )}

            </aside>

            {/* RIGHT SIDE: STICKY 3D SHOWCASE STAGE */}
            <section className="grid content-start gap-5 lg:sticky lg:top-24 z-30 self-start">
              
              {/* 3D STAGE CONTAINER */}
              <div className="relative rounded-3xl p-6 studio-spotlight border border-yellow-sun/25 bg-ink/40 backdrop-blur-xl shadow-2xl flex flex-col items-center">
                
                {/* INTERACTIVE HINT BADGE */}
                <div className="mb-4 flex items-center gap-2 rounded-full bg-ink/80 px-3.5 py-1 text-[11px] font-extrabold text-yellow-sun border border-yellow-sun/30 backdrop-blur shadow">
                  <Sparkles size={13} className="text-pink-hot animate-pulse" />
                  <span>Interactive 3D Stage • Click card to flip</span>
                </div>

                {/* CARD FLIP CANVAS */}
                <div className="w-full flex justify-center py-2">
                  <CardFlip
                    card={draft}
                    onStickerMove={moveSticker}
                    onStickerRemove={removeSticker}
                    onPhotoChange={(changes) => setDraft(changes)}
                  />
                </div>
              </div>

              {/* ACTION & REVEAL HUB */}
              <Panel className="p-5 border-yellow-sun/30">
                <div className="grid gap-4">
                  <button
                    onClick={roll}
                    className="btn w-full bg-gradient-to-r from-yellow-sun via-amber-400 to-yellow-sun text-ink font-black text-base py-3.5 shadow-xl transition hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2.5 rounded-2xl border border-yellow-300"
                  >
                    <Sparkles size={20} className="text-pink-hot fill-pink-hot" />
                    <span>Generate + Reveal Rarity</span>
                  </button>

                  <div className="grid gap-3 pt-1 border-t border-yellow-sun/15">
                    <DownloadPanel name={draft.name ? draft.name.replace(/\s+/g, "-") : "goa-card"} />
                    <div className="pt-1 flex justify-center">
                     <ShareButtons
  id={draft.id}
  onPrepareShare={prepareShare}
/>
                    </div>
                  </div>
                </div>
              </Panel>

            </section>
          </div>
        </div>

        {/* RARITY REVEAL MODAL */}
        <RarityReveal
          rarity={draft.rarity}
          show={showReveal}
          onDone={() => setShowReveal(false)}
        />
      </div>
    </PageTransition>
  );
}

function PhotoFit({
  draft,
  setDraft,
}: {
  draft: any;
  setDraft: (p: any) => void;
}) {
  const isPfp = draft.mode === "pfp";

  return (
    <div className="grid gap-4">
      <div>
        <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-yellow-sun/80">
          Color Filter Presets
        </label>
        <FilterPanel
          value={draft.filter}
          onChange={(filter) => setDraft({ filter })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs border-t border-yellow-sun/15 pt-3">
        {/* ZOOM */}
        <label className="grid gap-1">
          <div className="flex justify-between font-bold text-cream/90">
            <span>Zoom</span>
            <span className="text-yellow-sun">{Number(draft.photoZoom || 1).toFixed(2)}x</span>
          </div>

          <input
            type="range"
            min={isPfp ? "1" : ".5"}
            max={isPfp ? "3" : "2"}
            step=".01"
            value={draft.photoZoom ?? 1}
            onChange={(e) =>
              setDraft({
                photoZoom: Number(e.target.value),
              })
            }
            className="w-full cursor-pointer"
          />
        </label>

        {/* ROTATE */}
        <label className="grid gap-1">
          <div className="flex justify-between font-bold text-cream/90">
            <span>Rotate</span>
            <span className="text-yellow-sun">{draft.photoRotate || 0}°</span>
          </div>

          <input
            type="range"
            min="-25"
            max="25"
            value={draft.photoRotate ?? 0}
            onChange={(e) =>
              setDraft({
                photoRotate: Number(e.target.value),
              })
            }
            className="w-full cursor-pointer"
          />
        </label>

        {/* X POSITION */}
        <label className="grid gap-1">
          <div className="flex justify-between font-bold text-cream/90">
            <span>Position X</span>
            <span className="text-yellow-sun">{draft.photoX || 0}</span>
          </div>

          <input
            type="range"
            min="-100"
            max="100"
            step="1"
            value={draft.photoX ?? 0}
            onChange={(e) =>
              setDraft({
                photoX: Number(e.target.value),
              })
            }
            className="w-full cursor-pointer"
          />
        </label>

        {/* Y POSITION */}
        <label className="grid gap-1">
          <div className="flex justify-between font-bold text-cream/90">
            <span>Position Y</span>
            <span className="text-yellow-sun">{draft.photoY || 0}</span>
          </div>

          <input
            type="range"
            min="-100"
            max="100"
            step="1"
            value={draft.photoY ?? 0}
            onChange={(e) =>
              setDraft({
                photoY: Number(e.target.value),
              })
            }
            className="w-full cursor-pointer"
          />
        </label>
      </div>

      <p className="text-[11px] text-cream/55 leading-relaxed bg-ink/40 p-2.5 rounded-xl border border-yellow-sun/10">
        💡 {isPfp
          ? "Adjust Position X/Y or click and drag the photo directly inside the preview box to center your face inside the circle frame."
          : "Adjust Position X/Y or click and drag the photo directly inside the preview box to align yourself inside the frame viewport."}
      </p>
    </div>
  );
}

