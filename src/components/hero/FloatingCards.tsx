import { motion } from "framer-motion";
import { GoaScene } from "../cards/GoaArt";

const cards = [
  { v: "sunset", side: "left-[1%] xl:left-[2%] 2xl:left-[4%]", top: "top-[26%]", r: -10 },
  { v: "trance", side: "right-[1%] xl:right-[2%] 2xl:right-[4%]", top: "top-[24%]", r: 10 },
];

export function FloatingCards() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden opacity-40 xl:block">
      {cards.map((c, i) => (
        <motion.div
          key={c.v}
          className={`absolute ${c.side} ${c.top} h-72 w-52 overflow-hidden rounded-[2rem] border border-cream/20 bg-forest-deep p-2 shadow-2xl scale-90 2xl:scale-100`}
          animate={{ y: [0, -24, 0], rotate: [c.r, c.r * -0.25, c.r] }}
          transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="relative h-full overflow-hidden rounded-[1.5rem]">
            <GoaScene variant={c.v} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-ink/20" />
            <div className="absolute left-1/2 top-[42%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-[8px] border-yellow-sun/90 bg-cream/10 shadow-[0_0_35px_rgba(255,61,139,.5)]" />
            <div className="absolute bottom-4 left-3 right-3 rounded-2xl bg-ink/75 p-2 text-center text-[10px] font-black text-yellow-sun">
              GOA//FRAME · 1 OF 1
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
