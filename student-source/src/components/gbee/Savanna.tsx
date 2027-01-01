import { useEffect, useRef, useState } from "react";
import { buildSheets, spriteIndex, type Who } from "@/components/gbee/pixelSprites";

type Block = { x: number; w: number; h: number; row: number; tint: number; ad: string };

const BOARDS: Record<Place, { ad: string; tier: "gold" | "silver" | "bronze" }[]> = {
  home: [
    { ad: "FanMilk", tier: "bronze" },
    { ad: "MTN", tier: "silver" },
    { ad: "Tech Absolute", tier: "gold" },
    { ad: "Electro Land", tier: "bronze" },
    { ad: "Voltic", tier: "silver" },
    { ad: "Melcom", tier: "gold" },
  ],
  about: [
    { ad: "Kasapreko", tier: "bronze" },
    { ad: "MTN", tier: "silver" },
    { ad: "Tech Absolute", tier: "gold" },
    { ad: "Telecel", tier: "bronze" },
    { ad: "Voltic", tier: "silver" },
    { ad: "Melcom", tier: "gold" },
  ],
  join: [
    { ad: "Electro Land", tier: "bronze" },
    { ad: "MTN", tier: "silver" },
    { ad: "Tech Absolute", tier: "gold" },
    { ad: "Telecel", tier: "bronze" },
    { ad: "Voltic", tier: "silver" },
    { ad: "Melcom", tier: "gold" },
  ],
  prizes: [
    { ad: "Stanbic", tier: "bronze" },
    { ad: "Voltic", tier: "silver" },
    { ad: "Tech Absolute", tier: "gold" },
    { ad: "FanMilk", tier: "bronze" },
    { ad: "MTN", tier: "silver" },
    { ad: "Melcom", tier: "gold" },
  ],
  faq: [],
};

const BOARD_INK: Record<string, string> = {
  "Goethe-Institut": "#2f6b3a",
  "Tech Absolute": "#c9a24a",
  MTN: "#b8892e",
  Voltic: "#3d6f86",
  "Electro Land": "#2f6f6a",
  FanMilk: "#a33b32",
  Kasapreko: "#8a4a32",
  Telecel: "#8a3a38",
  Stanbic: "#3a4a62",
  Melcom: "#8a3a38",
};
type Place = "home" | "about" | "prizes" | "join" | "faq";

const PLACES: { id: Place; label: string; seed: number }[] = [
  { id: "home", label: "Home", seed: 11 },
  { id: "about", label: "About", seed: 42 },
  { id: "join", label: "Join", seed: 88 },
  { id: "prizes", label: "Prizes", seed: 7 },
  { id: "faq", label: "FAQ", seed: 21 },
];

const APPROACH: Record<Exclude<Place, "faq">, { near: number }> = {
  home: { near: 0.08 },
  about: { near: 0.32 },
  join: { near: 0.58 },
  prizes: { near: 1 },
};

const CYCLE = ["GAME", "APPS", "TECH"] as const;
const HEADING = ["GAMES", "APPS", "TECH"] as const;

function PageWords({
  place,
  tick,
  playing,
  onPlace,
}: {
  place: Place;
  tick: number;
  playing: boolean;
  onPlace: (place: Place) => void;
}) {
  const word = CYCLE[tick];
  const heading = HEADING[tick];
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 z-10 px-4 transition-transform duration-700 ease-in ${playing ? "-translate-y-[120%]" : "translate-y-0"}`}
      style={{ bottom: "36%", paddingTop: "calc(max(0.75rem, env(safe-area-inset-top)) + 3.5rem)" }}
    >
      <article className="pointer-events-auto h-full overflow-y-auto rounded-2xl bg-[#0a0e0c] px-4 py-4 text-[15px] leading-relaxed text-[#f4efe6] shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
      {place === "home" && (
        <>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#2e9b5a]">Tech Absolute presents</p>
          <p className="mt-1 font-display text-lg text-[#e2b340]">
            <span className="inline-block min-w-[4.2ch]">{word}</span> Gbee Game Jam
          </p>
          <p className="text-[#c4a574]">for the love of the game</p>
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={() => onPlace("join")} className="rounded bg-[#e2b340] px-3 py-1.5 text-xs font-bold text-[#14110a]">
              Join Discord
            </button>
            <button type="button" onClick={() => onPlace("prizes")} className="rounded px-3 py-1.5 text-xs font-bold text-[#e2b340] ring-1 ring-[#e2b340]">
              See prizes
            </button>
          </div>
        </>
      )}
      {place === "about" && (
        <>
          <p className="font-display text-base text-[#e2b340]">
            Africa builds <span className="inline-block min-w-[5ch]">{heading}</span>
          </p>
          <p className="mt-2 text-[#b8ae9a]">
            Game Gbee is a pan-African game jam series starting in Ghana and expanding across the continent. Create games inspired by African stories, cultures, and futures. Open to developers, artists, designers, and musicians of all skill levels.
          </p>
          <p className="mt-2 text-[#b8ae9a]">First jam lands in Ghana. Then Nigeria, Abidjan, and beyond.</p>
        </>
      )}
      {place === "prizes" && (
        <>
          <p className="font-display text-base text-[#e2b340]">Prizes</p>
          <p className="mt-1 text-[#b8ae9a]">Cash prizes for the top three teams of the first Ghana jam.</p>
          <ul className="mt-2 space-y-1">
            <li><span className="text-[#e2b340]">1st place · GHC 30,000.</span> Champion of the first Game Gbee jam</li>
            <li><span className="text-[#e2b340]">2nd place · GHC 15,000.</span> Outstanding creativity and execution</li>
            <li><span className="text-[#e2b340]">3rd place · GHC 5,000.</span> Strong vision and polish</li>
          </ul>
        </>
      )}
      {place === "join" && (
        <>
          <p className="font-display text-base text-[#e2b340]">How to join</p>
          <ol className="mt-2 list-decimal space-y-1 pl-4 text-[#b8ae9a]">
            <li><span className="text-[#f4efe6]">Join the Discord.</span> Get updates, form teams, and ask questions.</li>
            <li><span className="text-[#f4efe6]">Build during the jam.</span> Create a game around the theme. Any engine, any team size.</li>
            <li><span className="text-[#f4efe6]">Submit on itch.io.</span> Upload your game before the deadline.</li>
            <li><span className="text-[#f4efe6]">Vote and celebrate.</span> Community voting and prizes.</li>
          </ol>
        </>
      )}
      {place === "faq" && (
        <>
          <p className="font-display text-base text-[#e2b340]">FAQ</p>
          <dl className="mt-2 space-y-2 text-[#b8ae9a]">
            <div>
              <dt className="text-[#f4efe6]">Who can participate?</dt>
              <dd>Anyone. Solo or team. Beginners welcome. Open to creators across Africa and the diaspora.</dd>
            </div>
            <div>
              <dt className="text-[#f4efe6]">When is the first jam?</dt>
              <dd>Dates for the Ghana event will be announced soon. Join Discord to be first to know.</dd>
            </div>
            <div>
              <dt className="text-[#f4efe6]">What about the theme?</dt>
              <dd>Theme revealed shortly before the jam. It will encourage African-inspired ideas.</dd>
            </div>
            <div>
              <dt className="text-[#f4efe6]">Where do I submit?</dt>
              <dd>Submissions go through itch.io. Full instructions on Discord.</dd>
            </div>
            <div>
              <dt className="text-[#f4efe6]">Is there a cost?</dt>
              <dd>No. Participation is free.</dd>
            </div>
          </dl>
        </>
      )}
      </article>
    </div>
  );
}

export function Savanna({ onBack }: { onBack: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animatingRef = useRef(true);
  const placeRef = useRef<Place>("home");
  const [place, setPlace] = useState<Place>("home");
  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(false);
  placeRef.current = place;
  playingRef.current = playing;

  useEffect(() => {
    setPlaying(false);
  }, [place]);

  useEffect(() => {
    const id = window.setInterval(() => setTick((n) => (n + 1) % 3), 2200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const canvasEl = canvas;
    const g = ctx;

    function figureSize(scale = 1, aspect = 40 / 48) {
      const h = Math.min(W, H) * 0.252 * scale;
      return { w: h * aspect, h };
    }

    let W = 0;
    let H = 0;
    let time = 0;
    let frame = 0;
    let builtSeed = -1;
    let builtW = -1;
    let builtPlace: Place | "" = "";
    let blocks: Block[] = [];

    function resize() {
      const parent = canvasEl.parentElement;
      W = canvasEl.width = parent?.clientWidth || window.innerWidth;
      H = canvasEl.height = parent?.clientHeight || window.innerHeight;
    }
    resize();
    const observer = new ResizeObserver(resize);
    if (canvasEl.parentElement) observer.observe(canvasEl.parentElement);

    function hash(n: number) {
      const x = Math.sin(n) * 43758.5453;
      return x - Math.floor(x);
    }

    function layout(seed: number, _openCenter: boolean) {
      const next: Block[] = [];
      let i = 0;
      for (const row of [0, 1]) {
        let x = -8;
        while (x < W + 8) {
          const n = hash(seed + i * 19.7 + row * 80);
          const w = (row === 0 ? 26 : 34) + n * (row === 0 ? 34 : 42);
          const h = (row === 0 ? H * 0.09 : H * 0.12) + hash(seed + i * 4.2) * (row === 0 ? H * 0.14 : H * 0.1);
          const cx = x + w / 2;
          if (Math.abs(cx - W / 2) > W * 0.2) {
            next.push({ x, w, h, row, tint: hash(seed + i * 2.2), ad: "" });
          }
          x += w + (row === 0 ? 4 : 8);
          i += 1;
        }
      }
      blocks = next;
      builtSeed = seed;
      builtW = W;
      builtPlace = placeRef.current;
    }

    function banner(x: number, y: number, w: number, h: number, label: string, n: number) {
      const full = h;
      const cloth = Math.min(full, 10 + ((time + n * 5) % 100000));
      if (w < 28) return;
      const ink = BOARD_INK[label] ?? "#c4552a";
      g.save();
      g.beginPath();
      g.rect(x + 2, y, Math.max(0, w - 4), cloth);
      g.clip();
      g.fillStyle = "#f3ead7";
      g.fillRect(x + 2, y, w - 4, full);
      g.fillStyle = ink;
      g.fillRect(x + 2, y, w - 4, Math.max(7, full * 0.14));
      g.fillStyle = "#1c2416";
      g.textAlign = "center";
      g.textBaseline = "middle";
      const words = label.split(/[\s-]/).filter(Boolean);
      const font = Math.max(12, Math.min(22, (w - 8) / Math.max(3.2, words[0].length * 0.55)));
      g.font = `700 ${font}px system-ui, sans-serif`;
      if (words.length > 1) {
        g.fillText(words[0], x + w / 2, y + full * 0.42, w - 10);
        g.fillText(words.slice(1).join(" "), x + w / 2, y + full * 0.74, w - 10);
      } else {
        g.fillText(label, x + w / 2, y + full * 0.56, w - 10);
      }
      g.textBaseline = "alphabetic";
      g.restore();
    }

    function palm(x: number, y: number, s: number) {
      g.strokeStyle = "#6a4e32";
      g.lineWidth = Math.max(2, 3 * s);
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + 8 * s, y - 22 * s, x + 2 * s, y - 46 * s);
      g.stroke();
      g.strokeStyle = "#2f6b3a";
      g.lineWidth = Math.max(1.5, 2 * s);
      const topX = x + 2 * s;
      const topY = y - 46 * s;
      for (let i = 0; i < 6; i++) {
        const a = -2.4 + i * 0.7;
        g.beginPath();
        g.moveTo(topX, topY);
        g.quadraticCurveTo(topX + Math.cos(a) * 18 * s, topY + 6 * s, topX + Math.cos(a) * 34 * s, topY + Math.sin(a) * 10 * s);
        g.stroke();
      }
    }

    function drawReception() {
      g.fillStyle = "#f4efe6";
      g.fillRect(0, 0, W, H);
      const bar = Math.max(118, H * 0.15);
      g.fillStyle = "#14110a";
      g.fillRect(0, 0, W, bar);
      g.fillStyle = "#2f6b3a";
      g.fillRect(0, bar - 4, W, 4);
      g.fillStyle = "#e6ddd0";
      g.fillRect(0, bar, W, H * 0.42);

      g.fillStyle = "#cbbba4";
      g.beginPath();
      g.moveTo(0, H);
      g.lineTo(W, H);
      g.lineTo(W * 0.78, H * 0.52);
      g.lineTo(W * 0.22, H * 0.52);
      g.closePath();
      g.fill();
      g.fillStyle = "rgba(47, 107, 58, 0.28)";
      g.beginPath();
      g.moveTo(W * 0.46, H);
      g.lineTo(W * 0.54, H);
      g.lineTo(W * 0.515, H * 0.52);
      g.lineTo(W * 0.485, H * 0.52);
      g.closePath();
      g.fill();

      const mark = Math.min(W, H);
      g.strokeStyle = "#2f6b3a";
      g.lineWidth = Math.max(3, mark * 0.012);
      g.beginPath();
      g.arc(W * 0.5, H * 0.24, mark * 0.055, Math.PI * 0.15, Math.PI * 1.2);
      g.stroke();
      g.beginPath();
      g.arc(W * 0.5 + mark * 0.07, H * 0.2, mark * 0.016, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = "#1c2416";
      g.textAlign = "center";
      g.font = `600 ${Math.max(13, mark * 0.026)}px system-ui, sans-serif`;
      g.fillText("GOETHE-INSTITUT", W * 0.5, H * 0.34);
      g.fillStyle = "#5c564c";
      g.font = `${Math.max(11, mark * 0.016)}px system-ui, sans-serif`;
      g.fillText("Reception · Accra", W * 0.5, H * 0.37);

      g.fillStyle = "#6b5344";
      g.fillRect(W * 0.05, H * 0.18, W * 0.14, H * 0.28);
      const spines = ["#2f6b3a", "#1c2416", "#f4efe6", "#8a4a32", "#3d6f86", "#c9a24a"];
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 7; col++) {
          g.fillStyle = spines[(row * 3 + col) % spines.length];
          g.fillRect(W * 0.058 + col * (W * 0.017), H * 0.2 + row * (H * 0.06), W * 0.012, H * 0.045);
        }
      }

      g.fillStyle = "#d5e4ea";
      g.fillRect(W * 0.8, H * 0.16, W * 0.14, H * 0.2);
      g.strokeStyle = "#f7f1e6";
      g.lineWidth = 3;
      g.strokeRect(W * 0.8, H * 0.16, W * 0.14, H * 0.2);
      g.beginPath();
      g.moveTo(W * 0.87, H * 0.16);
      g.lineTo(W * 0.87, H * 0.36);
      g.moveTo(W * 0.8, H * 0.26);
      g.lineTo(W * 0.94, H * 0.26);
      g.stroke();

      const deskY = H * 0.46;
      g.fillStyle = "#f7f3ea";
      g.fillRect(W * 0.16, deskY, W * 0.68, H * 0.045);
      g.fillStyle = "#2f6b3a";
      g.fillRect(W * 0.16, deskY, W * 0.68, 5);
      g.fillStyle = "#ddd4c6";
      g.fillRect(W * 0.16, deskY + H * 0.045, W * 0.68, H * 0.1);

      g.fillStyle = "#1c2416";
      g.fillRect(W * 0.4, deskY - H * 0.07, W * 0.14, H * 0.06);
      g.fillStyle = "#2f6b3a";
      g.fillRect(W * 0.42, deskY - H * 0.055, W * 0.05, 3);
      g.fillStyle = "#6b5344";
      g.fillRect(W * 0.455, deskY - H * 0.012, W * 0.03, H * 0.012);
    }

    let foes: { x: number; y: number; hp: number; kind: number; vx: number; flash: number }[] = [];
    let shots: { x: number; y: number; vx: number; vy: number; life: number; kind: string }[] = [];
    let drops: { x: number; y: number }[] = [];
    let actorMode: Place | "" = "";
    let queued: ("apps" | "tech" | "games")[] = [];
    let firing: { who: "apps" | "tech" | "games"; until: number } | null = null;
    let slots: { who: "apps" | "tech" | "games"; x: number; y: number; w: number; h: number }[] = [];
    let supports: { kind: "drone" | "truck"; x: number; y: number; life: number }[] = [];
    let pilot = false;

    function drawFoe(x: number, y: number, kind: number, flash: number) {
      const u = Math.max(2, Math.round(Math.min(W, H) * 0.008));
      const bob = Math.sin(time * 0.18 + x * 0.01) * u;
      const k = kind % 4;
      g.save();
      g.translate(Math.round(x), Math.round(y + bob));
      g.imageSmoothingEnabled = false;
      const cell = (px: number, py: number, w: number, h: number, color: string) => {
        g.fillStyle = flash > 0 ? "#f4efe4" : color;
        g.fillRect(px * u, py * u, w * u, h * u);
      };
      if (k === 0) {
        cell(-5, -6, 10, 8, "#3a1c28");
        cell(-4, -7, 8, 2, "#6a2438");
        cell(-3, -4, 2, 2, "#7fd0c8");
        cell(1, -4, 2, 2, "#7fd0c8");
        cell(-4, -1, 8, 1, "#e2b340");
        cell(-2, 2, 2, 3, "#2a1218");
        cell(1, 2, 2, 3, "#2a1218");
      } else if (k === 1) {
        cell(-4, -3, 8, 5, "#243044");
        cell(-6, -1, 2, 2, "#9aa3a8");
        cell(4, -1, 2, 2, "#9aa3a8");
        const spin = Math.floor(time / 4) % 2;
        cell(-7, -2 + spin, 3, 1, "#d7dde2");
        cell(4, -1 - spin, 3, 1, "#d7dde2");
        cell(-1, -2, 2, 2, "#e24a4a");
      } else if (k === 2) {
        cell(-6, -4, 12, 8, "#3a2450");
        cell(-7, -6, 2, 3, "#6a3a78");
        cell(5, -6, 2, 3, "#6a3a78");
        cell(-3, -2, 2, 2, "#f0c84a");
        cell(1, -2, 2, 2, "#f0c84a");
        cell(-4, 4, 3, 2, "#241430");
        cell(1, 4, 3, 2, "#241430");
      } else {
        cell(-2, -8, 4, 10, "#1c2830");
        cell(-3, -4, 6, 4, "#2e4450");
        cell(-1, -6, 2, 2, "#9ff6ee");
        cell(-1, 2, 2, 4, "#142026");
        cell(-4, 0, 2, 3, "#2e4450");
        cell(2, 0, 2, 3, "#2e4450");
      }
      g.restore();
    }

    function drawDrone(x: number, y: number) {
      g.fillStyle = "#d7dde2";
      g.beginPath();
      g.arc(x, y, 6, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#1f6f86";
      g.beginPath();
      g.arc(x, y, 2, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "#9aa3a8";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x - 11, y);
      g.lineTo(x + 11, y);
      g.stroke();
    }

    function turretAim(x: number, y: number) {
      const foe = foes.slice().sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
      return foe ? Math.atan2(foe.y - (y - 18), foe.x - (x + 8)) : -Math.PI / 2;
    }

    function drawTruck(x: number, y: number) {
      const ang = turretAim(x, y);
      const muzzleX = x + 8 + Math.cos(ang) * 16;
      const muzzleY = y - 18 + Math.sin(ang) * 16;
      g.fillStyle = "#14110e";
      g.beginPath();
      g.arc(x - 12, y + 2, 4, 0, Math.PI * 2);
      g.arc(x + 14, y + 2, 4, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#f0c84a";
      g.fillRect(x - 20, y - 12, 42, 14);
      g.fillStyle = "#1c2416";
      g.fillRect(x - 20, y - 20, 16, 10);
      g.fillStyle = "#6b5344";
      g.beginPath();
      g.arc(x + 8, y - 16, 6, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "#6a8f4a";
      g.lineWidth = 4;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(x + 8, y - 16);
      g.lineTo(muzzleX, muzzleY);
      g.stroke();
      g.fillStyle = "#d7f5a8";
      g.beginPath();
      g.arc(muzzleX, muzzleY, 2.5, 0, Math.PI * 2);
      g.fill();
      return { x: muzzleX, y: muzzleY };
    }

    const cast: Record<string, HTMLImageElement> = {};
    for (const name of ["games-back", "apps-face", "tech-face"]) {
      const img = new Image();
      img.src = `/gbee/${name}.png`;
      cast[name] = img;
    }
    function painted(name: string, x: number, foot: number, h: number, maxW = Infinity) {
      const img = cast[name];
      if (!img.complete || !img.naturalWidth) return 0;
      let w = h * (img.naturalWidth / img.naturalHeight);
      let drawH = h;
      if (w > maxW) {
        w = maxW;
        drawH = w * (img.naturalHeight / img.naturalWidth);
      }
      g.imageSmoothingEnabled = true;
      g.drawImage(img, x - w / 2, foot - drawH, w, drawH);
      return w;
    }

    const sheets = buildSheets();

    function actor(
      who: Who,
      x: number,
      y: number,
      pose: "idle" | "cast" | "slash" | "win" | "huddle" | "sit",
      scale = 1,
      aspect = 40 / 48,
    ) {
      const size = figureSize(scale, aspect);
      const frame = sheets[who][spriteIndex(pose, time)];
      g.imageSmoothingEnabled = false;
      g.drawImage(frame, Math.round(x - size.w / 2), Math.round(y - size.h), Math.round(size.w), Math.round(size.h));
      g.fillStyle = "#e2b340";
      g.font = "700 11px system-ui, sans-serif";
      g.textAlign = "center";
      g.fillText(who === "apps" ? "APPS" : who === "tech" ? "TECH" : "GAMES", x, y + 14);
    }

    function play(mode: Place) {
      if (mode !== actorMode) {
        foes = [];
        shots = [];
        drops = [];
        supports = [];
        pilot = false;
        firing = null;
        actorMode = mode;
      }
      const ground = H * 0.9;
      const ax = W * 0.22;
      const tx = W * 0.5;
      const gx = W * 0.78;
      const fig = figureSize(1);
      const setSlots = (points: { who: "apps" | "tech" | "games"; x: number }[]) => {
        slots = points.map((p) => ({ who: p.who, x: p.x - fig.w / 2, y: ground - fig.h, w: fig.w, h: fig.h }));
      };

      if (mode === "prizes") {
        const hop = Math.sin(time * 0.14) * 8;
        setSlots([
          { who: "apps", x: ax },
          { who: "tech", x: tx },
          { who: "games", x: gx },
        ]);
        actor("apps", ax, ground + hop, firing?.who === "apps" && time < firing.until ? "win" : "win");
        actor("tech", tx, ground + hop, "win");
        actor("games", gx, ground + hop, "win");
        g.fillStyle = "#e2b340";
        for (let i = 0; i < 12; i++) {
          g.globalAlpha = 0.8;
          g.fillRect(hash(i * 9 + Math.floor(time / 8)) * W, H * 0.55 + hash(i * 3) * H * 0.25, 3, 3);
        }
        g.globalAlpha = 1;
        if (queued.length) {
          firing = { who: queued.shift() ?? "apps", until: time + 18 };
          queued.length = 0;
        }
        return;
      }

      if (mode === "faq") {
        const gamesH = H * 0.3;
        const gamesFoot = H * 0.68;
        const sitH = H * 0.3;
        const sitFoot = H * 0.93;
        const ax = W * 0.24;
        const tx = W * 0.76;
        const gx = W * 0.5;
        const gw = painted("games-back", gx, gamesFoot, gamesH) || gamesH * 0.45;
        const aw = painted("apps-face", ax, sitFoot, sitH, W * 0.36) || sitH * 0.7;
        const tw = painted("tech-face", tx, sitFoot, sitH, W * 0.36) || sitH * 0.7;
        slots = [
          { who: "apps", x: ax - aw / 2, y: sitFoot - sitH, w: aw, h: sitH },
          { who: "tech", x: tx - tw / 2, y: sitFoot - sitH, w: tw, h: sitH },
          { who: "games", x: gx - gw / 2, y: gamesFoot - gamesH, w: gw, h: gamesH },
        ];
        g.fillStyle = "#e2b340";
        g.font = "700 11px system-ui, sans-serif";
        g.textAlign = "center";
        g.fillText("APPS", ax, H * 0.97);
        g.fillText("TECH", tx, H * 0.97);
        g.fillText("GAMES", gx, gamesFoot + 14);
        const tapped = queued.shift();
        if (tapped) firing = { who: tapped, until: time + 20 };
        return;
      }

      if (foes.length < 4 && time % 48 === 0) {
        const kind = Math.floor(hash(time * 2.3) * 4);
        foes.push({
          x: W * (0.38 + hash(time * 1.7) * 0.24),
          y: H * (0.08 + hash(time * 2.1) * 0.16),
          hp: kind === 2 ? 4 : 2,
          kind,
          vx: (hash(time * 3.1) - 0.5) * 1.2,
          flash: 0,
        });
      }
      foes.forEach((f) => {
        f.flash = Math.max(0, f.flash - 1);
        f.x += Math.sin(time * 0.05 + f.kind) * 0.7 + f.vx * 0.25;
        f.y += Math.cos(time * 0.04 + f.x * 0.01) * 0.35;
        if (f.x < W * 0.36 || f.x > W * 0.64) f.vx *= -1;
        f.x = Math.min(W * 0.64, Math.max(W * 0.36, f.x));
        f.y = Math.min(H * 0.28, Math.max(H * 0.06, f.y));
      });

      const launch = (who: "apps" | "tech" | "games", fromX: number, fromY: number) => {
        const target = foes.slice().sort((a, b) => Math.hypot(a.x - fromX, a.y - fromY) - Math.hypot(b.x - fromX, b.y - fromY))[0];
        const destX = target ? target.x : fromX;
        const destY = target ? target.y : H * 0.22;
        const handY = fromY - fig.h * 0.58;
        const push = (ox: number, oy: number, kind: string, speed: number, spread = 0) => {
          const sx = fromX + ox;
          const sy = handY + oy;
          const dx = destX - sx;
          const dy = destY - sy;
          const len = Math.hypot(dx, dy) || 1;
          const px = -dy / len;
          const py = dx / len;
          shots.push({
            x: sx,
            y: sy,
            vx: (dx / len) * speed + px * spread,
            vy: (dy / len) * speed + py * spread,
            life: 52,
            kind,
          });
        };
        if (who === "apps") {
          for (let i = -1; i <= 1; i++) push(i * 8, 0, "holo", 4.2, i * 1.15);
        } else if (who === "tech") {
          push(0, -8, "beam", 7.2);
          supports.push({ kind: "drone", x: fromX + 18, y: fromY - fig.h * 0.72, life: 90 });
          supports.push({ kind: "truck", x: fromX - fig.w, y: ground - 4, life: 90 });
        } else {
          push(0, -fig.h * 0.55, "slash", 4.6);
        }
        firing = { who, until: time + 16 };
      };

      if (queued.length && !pilot) supports = [];
      while (queued.length) {
        pilot = true;
        const who = queued.shift();
        if (!who) break;
        launch(who, who === "apps" ? ax : who === "tech" ? tx : gx, ground);
      }

      if (!pilot) {
        if (mode === "home" && time % 22 === 0) launch("apps", ax, ground);
        if (mode === "about" && supports.length === 0) {
          supports.push({ kind: "drone", x: tx + 16, y: ground - fig.h * 0.72, life: 120 });
          supports.push({ kind: "truck", x: tx - fig.w, y: ground - 4, life: 120 });
          firing = { who: "tech", until: time + 16 };
        }
        if (mode === "join" && time % 26 === 0) launch("games", gx, ground);
      }

      supports.forEach((u) => {
        u.life -= 1;
        if (u.kind === "drone") {
          u.x += Math.cos(time * 0.08) * 1.2;
          u.y += Math.sin(time * 0.1) * 0.4;
          if (u.life % 20 === 0 && foes[0]) {
            const f = foes[0];
            const dx = f.x - u.x;
            const dy = f.y - u.y;
            const len = Math.hypot(dx, dy) || 1;
            shots.push({ x: u.x, y: u.y, vx: (dx / len) * 5.5, vy: (dy / len) * 5.5, life: 28, kind: "bolt" });
          }
        } else {
          u.x += 1.6;
          if (u.x > W * 0.9) u.x = W * 0.15;
          if (u.life % 22 === 0 && foes[0]) {
            const ang = turretAim(u.x, u.y);
            shots.push({
              x: u.x + 8 + Math.cos(ang) * 16,
              y: u.y - 18 + Math.sin(ang) * 16,
              vx: Math.cos(ang) * 6.4,
              vy: Math.sin(ang) * 6.4,
              life: 34,
              kind: "bolt",
            });
          }
        }
      });
      supports = supports.filter((u) => u.life > 0);

      shots.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 1;
        foes.forEach((f) => {
          if (s.life > 0 && Math.hypot(s.x - f.x, s.y - f.y) < 22) {
            f.hp -= s.kind === "beam" || s.kind === "slash" ? 2 : 1;
            f.flash = 5;
            s.life = 0;
          }
        });
      });
      foes = foes.filter((f) => f.hp > 0);
      shots = shots.filter((s) => s.life > 0);

      foes.forEach((f) => drawFoe(f.x, f.y, f.kind, f.flash));

      setSlots([
        { who: "apps", x: ax },
        { who: "tech", x: tx },
        { who: "games", x: gx },
      ]);
      const hot = firing && time < firing.until ? firing.who : !pilot ? (mode === "home" ? "apps" : mode === "about" ? "tech" : "games") : null;
      actor("apps", ax, ground, hot === "apps" ? "cast" : "idle");
      actor("tech", tx, ground, hot === "tech" ? "cast" : "idle");
      actor("games", gx, ground, hot === "games" ? "slash" : "idle");
      supports.forEach((u) => (u.kind === "drone" ? drawDrone(u.x, u.y) : drawTruck(u.x, u.y)));
      if (hot === "games") {
        g.save();
        g.translate(gx + 8, ground - fig.h * 0.62);
        g.strokeStyle = "#e2b340";
        g.lineWidth = 5;
        g.beginPath();
        g.arc(0, 0, fig.h * 0.55, -2.4 + (time % 12) / 10, -0.2);
        g.stroke();
        g.strokeStyle = "#fff6d0";
        g.lineWidth = 2;
        g.stroke();
        g.restore();
      }
      shots.forEach((s) => {
        const ang = Math.atan2(s.vy, s.vx);
        if (s.kind === "holo") {
          g.save();
          g.translate(s.x, s.y);
          g.rotate(ang);
          g.fillStyle = "rgba(18, 48, 50, 0.85)";
          g.fillRect(-9, -7, 18, 12);
          g.strokeStyle = "#9ff6ee";
          g.lineWidth = 2;
          g.strokeRect(-9, -7, 18, 12);
          g.fillStyle = "#1f8f8a";
          g.fillRect(-9, -7, 18, 3);
          g.restore();
        } else if (s.kind === "beam") {
          g.save();
          g.translate(s.x, s.y);
          g.rotate(ang);
          g.strokeStyle = "#f6e2a8";
          g.lineWidth = 5;
          g.beginPath();
          g.moveTo(-12, 0);
          g.lineTo(8, 0);
          g.stroke();
          g.strokeStyle = "#fffaf0";
          g.lineWidth = 2;
          g.stroke();
          g.restore();
        } else if (s.kind === "slash") {
          g.save();
          g.translate(s.x, s.y);
          g.rotate(ang);
          g.strokeStyle = "#c4552a";
          g.lineWidth = 8;
          g.beginPath();
          g.arc(0, 0, 18, -1.15, 1.15);
          g.stroke();
          g.strokeStyle = "#ffe08a";
          g.lineWidth = 3;
          g.beginPath();
          g.arc(0, 0, 18, -1.15, 1.15);
          g.stroke();
          g.restore();
        } else {
          g.strokeStyle = "#d7f5a8";
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(s.x, s.y);
          g.lineTo(s.x - s.vx * 1.4, s.y - s.vy * 1.4);
          g.stroke();
        }
      });
    }

    function presentHeroes() {
      g.fillStyle = "rgba(10, 14, 12, 0.86)";
      g.fillRect(0, 0, W, H);
      const ground = H * 0.96;
      const fig = figureSize(1);
      const spots = [
        { who: "apps" as const, x: W * 0.22 },
        { who: "tech" as const, x: W * 0.5 },
        { who: "games" as const, x: W * 0.78 },
      ];
      slots = spots.map((p) => ({ who: p.who, x: p.x - fig.w / 2, y: ground - fig.h, w: fig.w, h: fig.h + 18 }));
      spots.forEach((p) => actor(p.who, p.x, ground, "idle"));
    }

    function draw() {
      const mode = placeRef.current;
      const seed = PLACES.find((p) => p.id === mode)?.seed ?? 11;
      if (mode === "faq") {
        drawReception();
        if (playingRef.current) play(mode);
        else presentHeroes();
        if (animatingRef.current) time += 1;
        frame = requestAnimationFrame(draw);
        return;
      }
      if (seed !== builtSeed || W !== builtW || mode !== builtPlace) layout(seed, mode === "prizes");

      const sky = g.createLinearGradient(0, 0, 0, H * 0.7);
      if (mode === "about") {
        sky.addColorStop(0, "#7eb6d6");
        sky.addColorStop(0.55, "#f2e2b6");
        sky.addColorStop(1, "#e7c98a");
      } else if (mode === "join") {
        sky.addColorStop(0, "#070b16");
        sky.addColorStop(0.5, "#1b2a4a");
        sky.addColorStop(1, "#c4552a");
      } else {
        sky.addColorStop(0, "#1b2438");
        sky.addColorStop(0.35, "#c4552a");
        sky.addColorStop(0.72, "#f0a04a");
        sky.addColorStop(1, "#f6d48a");
      }
      g.fillStyle = sky;
      g.fillRect(0, 0, W, H);

      if (mode === "home" || mode === "prizes" || mode === "join") {
        g.fillStyle = "#f4efe4";
        const count = mode === "join" ? 70 : 40;
        for (let i = 0; i < count; i++) {
          const tw = 0.35 + 0.4 * Math.sin(time * 0.02 + i);
          g.globalAlpha = mode === "join" ? tw : tw * 0.7;
          g.fillRect(hash(i + 3) * W, hash(i * 9) * H * (mode === "join" ? 0.55 : 0.28), 1.4, 1.4);
        }
        g.globalAlpha = 1;
      }

      const ridge = H * 0.42;
      g.fillStyle = "#7a5344";
      g.beginPath();
      g.moveTo(0, ridge + 20);
      for (let x = 0; x <= W; x += 8) {
        const n = hash(Math.floor(x / 40) + seed);
        g.lineTo(x, ridge + n * 18);
      }
      g.lineTo(W, H);
      g.lineTo(0, H);
      g.fill();

      g.strokeStyle = "rgba(20,16,12,0.35)";
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(0, H * 0.4);
      g.quadraticCurveTo(W * 0.35, H * 0.44, W, H * 0.38);
      g.stroke();

      const horizon = H * 0.46;
      const near = APPROACH[mode].near;
      const gateBase = horizon + near * H * 0.2;
      const gateW = W * (0.045 + near * near * 0.3);
      const gateH = Math.min(gateBase - H * 0.3, gateW * 1.15);
      const gateX = (W - gateW) / 2;
      const gateY = gateBase - gateH;

      for (const b of blocks) {
        const y = horizon - b.h * (b.row === 0 ? 0.7 : 0.45);
        const shade = b.row === 0 ? 72 : 90;
        g.globalAlpha = b.row === 0 ? 0.45 : 0.75;
        g.fillStyle = `rgb(${shade + b.tint * 24}, ${shade - 8}, ${shade - 26})`;
        g.fillRect(b.x, y, b.w, Math.max(4, horizon - y));
        g.globalAlpha = 1;
      }

      const roadHalf = Math.max(5, W * (0.01 + near * 0.09));
      g.beginPath();
      g.moveTo(W * 0.5 - roadHalf, gateBase);
      g.lineTo(W * 0.5 + roadHalf, gateBase);
      g.lineTo(W * 0.9, H);
      g.lineTo(W * 0.1, H);
      g.closePath();
      g.fillStyle = "#3a342c";
      g.fill();
      g.strokeStyle = "#f0d78a";
      for (let i = 0; i < 6; i++) {
        const t = (i / 6 + time * 0.004) % 1;
        const y = gateBase + t * (H - gateBase);
        g.lineWidth = 1 + t * 2.2;
        g.beginPath();
        g.moveTo(W * 0.5, y);
        g.lineTo(W * 0.5, Math.min(H - 6, y + 4 + t * 16));
        g.stroke();
      }

      for (let i = 0; i < 5; i++) {
        const t = 0.18 + i * 0.15;
        const y = gateBase + t * (H - gateBase);
        const span = (y - horizon) / Math.max(1, H - horizon);
        const half = roadHalf + (W * 0.38 - roadHalf) * span;
        for (const side of [-1, 1]) {
          const x = W * 0.5 + side * half;
          const sc = 0.2 + t;
          g.strokeStyle = "#9aa3a8";
          g.lineWidth = Math.max(1, sc);
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x, y - 9 * sc);
          g.stroke();
          g.fillStyle = "#f0c84a";
          g.beginPath();
          g.arc(x, y - 9 * sc, 1.4 + sc * 0.8, 0, Math.PI * 2);
          g.fill();
        }
      }

      for (const side of [-1, 1]) {
        const t = (time * 0.0035 + (side < 0 ? 0 : 0.5)) % 1;
        if (t < 0.22) continue;
        const y = gateBase + t * (H - gateBase);
        const half = roadHalf + (W * 0.3 - roadHalf) * t;
        const x = W * 0.5 + side * half * 0.62;
        const sc = 0.28 + t;
        g.fillStyle = side < 0 ? "#f0c84a" : "#c4552a";
        g.fillRect(x - 9 * sc, y - 7 * sc, 18 * sc, 7 * sc);
        g.fillStyle = "#1c2416";
        g.fillRect(x - 9 * sc, y - 7 * sc, 18 * sc, Math.max(1, 1.6 * sc));
      }

      palm(W * 0.05, H * 0.86, 0.85);
      palm(W * 0.95, H * 0.88, 0.8);

      const sponsors = BOARDS[mode];
      const rows = [
        { h: H * 0.07, base: horizon + H * 0.025 },
        { h: H * 0.095, base: horizon + H * 0.145 },
        { h: H * 0.125, base: horizon + H * 0.29 },
      ];
      sponsors.forEach((spec, n) => {
        const row = rows[n % 3];
        const w = W * 0.22;
        const x = n < 3 ? W * 0.03 : W - w - W * 0.03;
        const top = row.base - row.h;
        const hitsGate = x < gateX + gateW && x + w > gateX && top < gateBase && row.base > gateY;
        if (hitsGate) return;
        banner(x, top, w, row.h, spec.ad, n);
      });

      g.save();
      g.globalAlpha = 0.42 + near * 0.58;
      g.fillStyle = "#efe6d4";
      g.fillRect(gateX, gateY, gateW, gateH);
      g.fillStyle = "#2f6b3a";
      g.fillRect(gateX, gateY, gateW, Math.max(2, gateH * 0.09));
      if (near > 0.5 && near < 0.85) {
        g.strokeStyle = "#2f6b3a";
        g.lineWidth = Math.max(1.25, gateW * 0.015);
        g.beginPath();
        g.arc(gateX + gateW * 0.8, gateY + gateH * 0.22, gateW * 0.05, Math.PI * 0.2, Math.PI * 1.15);
        g.stroke();
      }
      if (near > 0.85) {
        g.fillStyle = "#1c2416";
        g.font = `700 ${Math.max(9, Math.min(16, gateW * 0.065))}px system-ui, sans-serif`;
        g.textAlign = "center";
        g.fillText("GOETHE-INSTITUT", W * 0.5, gateY + gateH * 0.2, gateW * 0.88);
      }
      if (near > 0.45) {
        g.fillStyle = "#d5c7b0";
        const cols = 5;
        for (let c = 0; c < cols; c++) {
          const wx = gateX + gateW * (0.1 + c * 0.16);
          g.fillRect(wx, gateY + gateH * 0.38, gateW * 0.07, gateH * 0.07);
        }
      }
      if (near > 0.55) {
        g.fillStyle = "#243024";
        const doorW = Math.max(4, gateW * 0.1);
        const doorH = gateH * 0.18;
        g.fillRect(W * 0.5 - doorW / 2, gateBase - doorH, doorW, doorH);
      }
      if (near < 0.4) {
        g.fillStyle = mode === "about" ? "rgba(236, 214, 168, 0.5)" : "rgba(210, 140, 90, 0.4)";
        g.fillRect(gateX, gateY, gateW, gateH);
      }
      g.restore();
      if (mode === "prizes") {
        g.fillStyle = "#cbbba4";
        g.fillRect(W * 0.5 - roadHalf * 0.7, gateBase, roadHalf * 1.4, Math.max(3, H * 0.008));
      }

      if (playingRef.current) play(mode);
      else presentHeroes();

      if (animatingRef.current) time += 1;
      frame = requestAnimationFrame(draw);
    }
    function onPointer(ev: PointerEvent) {
      const rect = canvasEl.getBoundingClientRect();
      const x = ((ev.clientX - rect.left) / rect.width) * canvasEl.width;
      const y = ((ev.clientY - rect.top) / rect.height) * canvasEl.height;
      const hit = slots.find((slot) => x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h);
      if (hit) {
        queued.push(hit.who);
        setPlaying(true);
      }
    }
    canvasEl.addEventListener("pointerdown", onPointer);
    draw();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvasEl.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#1b2438]">
      <canvas ref={canvasRef} className="block h-full w-full touch-none" />
      <nav className="absolute inset-x-0 top-0 z-30 flex gap-2 overflow-x-auto px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2">
        {PLACES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPlace(item.id)}
            className={
              place === item.id
                ? "rounded-xl bg-[#e2b340] px-4 py-2 text-sm font-bold text-[#14110a]"
                : "rounded-xl bg-white/10 px-4 py-2 text-sm text-[#f4efe4] ring-1 ring-white/15"
            }
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl bg-white/10 px-4 py-2 text-sm text-[#f4efe4] ring-1 ring-white/15"
        >
          Back
        </button>
      </nav>
      <PageWords place={place} tick={tick} playing={playing} onPlace={setPlace} />
    </div>
  );
}
