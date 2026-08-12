import { Link } from "react-router-dom";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import { useSounds } from "../../hooks/useSounds";

export default function Nav() {
  const s = useSounds();
  return (
    <nav className="fixed top-0 z-40 flex w-full items-center justify-between px-4 py-3 md:px-8 backdrop-blur-md bg-ink/40 border-b border-yellow-sun/10">
      <Link
        to="/"
        onClick={() => {
          (window as any).goaLogoClick?.();
        }}
        className="glass rounded-full px-5 py-2 font-display text-xl tracking-wider text-yellow-sun shadow-xl transition hover:scale-105 flex items-center gap-2"
      >
        <span>🌴</span>
        <span className="font-display font-bold text-yellow-sun tracking-wide">HACKER HOUSE GOA</span>
      </Link>
      <div className="hidden rounded-full border border-yellow-sun/20 bg-forest-deep/60 px-5 py-2 text-xs font-semibold text-cream shadow md:flex items-center gap-2">
        <Sparkles size={14} className="text-pink-hot" />
        <span>HACKER HOUSE GOA · 2026</span>
        <span className="rounded-full bg-pink-hot/30 px-2 py-0.5 text-[10px] text-pink-hot">1 OF 1</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={s.toggle}
          className="glass rounded-full p-3 text-cream transition hover:text-yellow-sun hover:scale-110"
          title={s.on ? "Mute Goa waves sound" : "Play Goa beach vibe sound"}
        >
          {s.on ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>
    </nav>
  );
}
