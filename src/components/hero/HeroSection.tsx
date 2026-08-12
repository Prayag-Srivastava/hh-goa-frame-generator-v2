import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Sun, Compass } from "lucide-react";
import { FloatingCards } from "./FloatingCards";
import { StatsBar } from "./StatsBar";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_50%_20%,#0f5a3f,#0a3527_50%,#041d14)] px-4 pt-32 pb-20 text-center">
      {/* Generated High-Res Goa Beach Sunset Background Image */}
      <div
        className="absolute inset-0 h-full w-full bg-cover bg-center opacity-65 scale-105 transition-transform duration-1000"
        style={{ backgroundImage: "url('/assets/goa_beach_sunset.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/30 via-forest-deep/60 to-ink/90 pointer-events-none" />

      <FloatingCards />

      {/* Tropical Beach Silhouette SVG */}
      <div className="absolute bottom-0 left-0 right-0 h-48 opacity-30 pointer-events-none">
        <svg viewBox="0 0 1200 220" className="h-full w-full">
          <path fill="#020806" d="M0 220h1200V60c-80 70-135 48-165 160h-40c-20-90-55-142-120-195 15 77 10 139-7 195h-48c-8-130-43-165-110-210 28 83 24 153-2 210h-70c-26-95-76-138-150-180 25 70 25 133 1 180H0z" />
        </svg>
      </div>

      <div className="relative z-20 mx-auto max-w-3xl lg:max-w-4xl px-3">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-sun/30 bg-ink/70 px-5 py-2 text-xs font-bold text-yellow-sun shadow-lg backdrop-blur">
          <Sun size={14} className="text-yellow-sun animate-spin-slow" />
          <span className="font-mono">HACKER HOUSE GOA 2026 OFFICIAL GENERATOR</span>
          <Compass size={14} className="text-pink-hot" />
        </div>

        <p className="font-hand text-3xl text-pink-hot sm:text-4xl md:text-5xl">
          🌴 1 of 1. Made in Goa. Made for you. 🌊
        </p>

        <h1 className="mt-2 font-display text-4xl font-black leading-[1.05] text-yellow-sun drop-shadow-[0_0_35px_rgba(245,213,71,.35)] sm:text-6xl lg:text-7xl max-w-3xl mx-auto">
          GET FRAMED ON THE COAST
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg font-medium text-cream/90 font-sans leading-relaxed">
          Every hacker gets an authentic Goa identity: Portuguese tiles, palm shadows, beach huts, golden sunsets, trance nights, coconut-code energy, rarity rolls, and export-ready artifacts.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/create?mode=pfp"
            className="btn bg-yellow-sun text-ink font-bold text-base shadow-xl transition hover:scale-105 hover:bg-yellow-400 px-8 py-3.5 rounded-2xl"
          >
            🏝️ Build My PFP <ArrowRight size={18} />
          </Link>
          <Link
            to="/create?mode=id"
            className="btn bg-pink-hot text-cream font-bold text-base shadow-xl transition hover:scale-105 hover:bg-pink-600 px-8 py-3.5 rounded-2xl"
          >
            💳 Build My ID Card <Sparkles size={18} />
          </Link>
        </div>

        <div className="mt-6 text-xs sm:text-sm font-semibold text-yellow-sun font-sans">
          🌊 LIVE: {(1247 + Math.floor(Date.now() / 60000) % 89).toLocaleString()} hackers already framed on the Goa coast
        </div>

        <StatsBar />
      </div>
    </section>
  );
}
