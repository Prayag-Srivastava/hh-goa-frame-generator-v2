import { Link } from "react-router-dom";
import type { CardData } from "../../types";
import CardCanvas from "../cards/CardCanvas";
import { Sparkles } from "lucide-react";

export default function CardGrid({ cards }: { cards: CardData[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <Link
          to={`/card/${c.id}`}
          key={c.id}
          className="group relative flex flex-col items-center overflow-hidden rounded-[2.5rem] border border-yellow-sun/20 bg-ink/70 p-5 shadow-2xl backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-pink-hot hover:shadow-[0_20px_50px_rgba(255,61,139,0.3)]"
        >
          <div className="mb-4 flex w-full items-center justify-between px-2 text-xs font-extrabold text-yellow-sun">
            <span className="flex items-center gap-1">
              <Sparkles size={12} className="text-pink-hot" />
              {c.name || "GOA HACKER"}
            </span>
            <span className="rounded-full bg-pink-hot/20 px-3 py-0.5 text-[10px] text-pink-hot border border-pink-hot/30">
              {c.rarity || "RARE"}
            </span>
          </div>

          <div className="origin-top scale-[.62] sm:scale-[.65] h-[380px] transition-transform duration-300 group-hover:scale-[.68]">
            <CardCanvas card={c} />
          </div>

          <div className="mt-2 w-full text-center text-xs font-mono text-cream/70 group-hover:text-yellow-sun">
            Click to view & download artifact →
          </div>
        </Link>
      ))}
    </div>
  );
}
