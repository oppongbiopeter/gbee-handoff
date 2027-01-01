import { useEffect, useState } from "react";
import { Savanna } from "@/components/gbee/Savanna";

const WORDS = ["GAME", "APPS", "TECH"] as const;

export function GameGbee() {
  const [word, setWord] = useState(0);
  const [adventure, setAdventure] = useState(false);

  useEffect(() => {
    document.title = "Game Gbee — for the love of the game";
    const id = window.setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main className="min-h-dvh bg-[#07080c] text-[#f4efe4]">
      <section className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 pb-6 pt-5">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#e2b340]">Tech Absolute presents</p>
        <h1 className="font-display text-4xl leading-none text-[#f4efe4] sm:text-5xl">
          <span className="inline-block min-w-[4.2ch] text-[#e2b340]">{WORDS[word]}</span>
          <br />
          Gbee
          <br />
          Game Jam
        </h1>
        <p className="mt-1 text-sm text-[#c4a574]">for the love of the game</p>
        <div className="relative mt-4 min-h-[280px] flex-1 overflow-hidden rounded-2xl border border-[#e2b340]/40 bg-black shadow-[0_0_0_8px_#12141c,0_20px_60px_rgba(0,0,0,0.45)]">
          <img
            src="/gbee/overlook.jpg?v=3"
            alt="Apps, Tech, and Games looking over a walled city at sunset"
            className="h-full min-h-[320px] w-full object-cover"
          />
          <button
            type="button"
            onClick={() => setAdventure(true)}
            className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-5 text-left"
          >
            <p className="font-display text-2xl text-[#f4efe4] underline decoration-[#e2b340] decoration-2 underline-offset-4">
              The adventure begins here.
            </p>
            <p className="text-sm text-[#f4efe4]/80">Choose your path.</p>
          </button>
        </div>
      </section>
      {adventure && <Savanna onBack={() => setAdventure(false)} />}
    </main>
  );
}
