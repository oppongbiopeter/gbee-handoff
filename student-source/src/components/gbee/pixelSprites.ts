export type Who = "apps" | "tech" | "games";

const POSES = ["idle", "idle2", "attack", "attack2", "sit", "win"] as const;

type Look = {
  skin: string;
  hair: string;
  band: string;
  band2?: string;
  cloth: string;
  shirt: string;
  pants: string;
  boot: string;
  prop: "tablet" | "drone" | "sword";
  cape?: string;
};

const LOOKS: Record<Who, Look> = {
  apps: {
    skin: "#6b422e",
    hair: "#1a120e",
    band: "#1f9a92",
    cloth: "#23262c",
    shirt: "#e6dfd2",
    pants: "#2c2824",
    boot: "#efe8dc",
    prop: "tablet",
  },
  tech: {
    skin: "#c4896a",
    hair: "#2a1a14",
    band: "#e2b340",
    cloth: "#1a1c20",
    shirt: "#2a9bc4",
    pants: "#f3efe6",
    boot: "#d9d3c6",
    prop: "drone",
  },
  games: {
    skin: "#8a5436",
    hair: "#1a100c",
    band: "#9a2420",
    band2: "#e2b340",
    cloth: "#6a4b34",
    shirt: "#8a5a38",
    pants: "#3a2a22",
    boot: "#4a3428",
    prop: "sword",
    cape: "#7a1e24",
  },
};

function paint(c: CanvasRenderingContext2D, look: Look, pose: (typeof POSES)[number]) {
  const sit = pose === "sit";
  const win = pose === "win";
  const atk = pose === "attack" || pose === "attack2";
  const y0 = pose === "idle2" || pose === "attack2" ? -1 : 0;
  const box = (x: number, y: number, w: number, h: number, fill: string) => {
    c.fillStyle = "#140e0c";
    c.fillRect(x - 1, y - 1 + y0, w + 2, h + 2);
    c.fillStyle = fill;
    c.fillRect(x, y + y0, w, h);
  };
  const dot = (x: number, y: number, w: number, h: number, fill: string) => {
    c.fillStyle = fill;
    c.fillRect(x, y + y0, w, h);
  };

  if (look.cape && !sit) {
    box(4, 16, 8, 18, look.cape);
    dot(5, 17, 3, 14, "#9a3030");
  }

  if (sit) {
    if (look.cape) {
      box(5, 16, 6, 14, look.cape);
      dot(6, 17, 2, 10, "#9a3030");
    }
    box(7, 30, 4, 6, look.pants);
    box(19, 30, 4, 6, look.pants);
    box(6, 35, 6, 3, look.boot);
    box(18, 35, 6, 3, look.boot);
    box(7, 25, 8, 6, look.pants);
    box(15, 25, 8, 6, look.pants);
    box(11, 15, 10, 12, look.cloth);
    box(14, 16, 4, 7, look.shirt);
    dot(11, 25, 10, 2, "#1a120e");
    box(5, 17, 4, 8, look.cloth);
    box(23, 17, 4, 8, look.cloth);
    box(4, 23, 4, 3, look.skin);
    box(24, 23, 4, 3, look.skin);
  } else {
    const step = pose === "idle2" || pose === "attack2" ? 1 : 0;
    box(11 - step, 28, 4, 7, look.pants);
    box(17 + step, 28, 4, 7, look.pants);
    box(10 - step, 34, 5, 3, look.boot);
    box(17 + step, 34, 5, 3, look.boot);
    box(11, 17, 10, 12, look.cloth);
    box(14, 18, 4, 7, look.shirt);
    dot(11, 27, 10, 2, "#1a120e");
    if (win) {
      box(3, 6, 4, 11, look.cloth);
      box(25, 6, 4, 11, look.cloth);
      box(2, 5, 5, 3, look.skin);
      box(25, 5, 5, 3, look.skin);
    } else if (atk) {
      box(6, 18, 4, 9, look.cloth);
      box(5, 25, 4, 3, look.skin);
      const lift = pose === "attack2" ? 0 : 2;
      for (let i = 0; i < 7; i++) box(18 + i, 16 - i - lift, 3, 3, look.cloth);
      box(24, 6 - lift, 4, 3, look.skin);
    } else {
      box(6, 18, 4, 9, look.cloth);
      box(22, 18, 4, 9, look.cloth);
      box(5, 25, 4, 3, look.skin);
      box(23, 25, 4, 3, look.skin);
    }
  }

  box(12, 6, 8, 3, look.hair);
  box(10, 8, 12, 4, look.hair);
  box(11, 11, 10, 7, look.skin);
  dot(11, 16, 10, 2, look.skin);
  if (look.prop === "drone") box(13, 2, 6, 5, look.hair);
  dot(10, 10, 12, 2, look.band);
  if (look.band2) dot(10, 12, 12, 1, look.band2);
  dot(13, 13, 2, 2, "#1a120e");
  dot(17, 13, 2, 2, "#1a120e");

  if (look.prop === "tablet") {
    const lift = pose === "attack2" ? 0 : 2;
    if (atk) {
      box(26, 4 - lift, 7, 8, "#10282c");
      dot(27, 6 - lift, 5, 4, "#5ee0d0");
    } else if (sit) {
      box(24, 16, 7, 8, "#10282c");
      dot(25, 18, 5, 4, "#5ee0d0");
    } else {
      box(24, 22, 7, 8, "#10282c");
      dot(25, 24, 5, 4, "#5ee0d0");
    }
  } else if (look.prop === "sword") {
    const lift = pose === "attack2" ? 0 : 1;
    if (atk) {
      dot(27, 1 - lift, 2, 16, "#e7eef2");
      dot(25, 14 - lift, 6, 2, "#e2b340");
    } else if (win) {
      dot(27, 1, 2, 12, "#e7eef2");
      dot(25, 11, 6, 2, "#e2b340");
    } else {
      dot(26, 14, 2, 14, "#e7eef2");
      dot(24, 24, 6, 2, "#e2b340");
    }
  } else {
    dot(11, 11, 10, 2, "#e2b340");
    dot(12, 11, 3, 2, "#8fd0e4");
    dot(17, 11, 3, 2, "#8fd0e4");
    const dx = pose === "idle2" || pose === "attack2" ? 29 : 28;
    const dy = atk ? 2 : 6;
    box(dx, dy, 5, 3, "#d7dde2");
    dot(dx + 1, dy + 1, 2, 2, "#1f6f86");
    dot(dx - 4, dy + 1, 4, 1, "#9aa3a8");
    dot(dx + 5, dy + 1, 3, 1, "#9aa3a8");
  }
  dot(14, 15, 1, 2, "#4a3024");
  dot(13, 12, 2, 1, "#1a120e");
  dot(17, 12, 2, 1, "#1a120e");
  if (look.prop === "tablet") {
    box(8, 8, 3, 5, look.cloth);
    box(21, 8, 3, 5, look.cloth);
    dot(15, 20, 2, 2, "#5ee0d0");
  } else if (look.prop === "drone") {
    dot(12, 10, 3, 2, "#8fd0e4");
    dot(17, 10, 3, 2, "#8fd0e4");
    dot(11, 11, 1, 1, "#e2b340");
    dot(20, 11, 1, 1, "#e2b340");
  } else {
    dot(10, 9, 12, 1, "#e2b340");
    dot(6, 18, 3, 8, "#9a3030");
    dot(27, 16, 1, 8, "#f4efe4");
  }
}

export function buildSheets(): Record<Who, HTMLCanvasElement[]> {
  const sheets = {} as Record<Who, HTMLCanvasElement[]>;
  (Object.keys(LOOKS) as Who[]).forEach((who) => {
    sheets[who] = POSES.map((pose) => {
      const canvas = document.createElement("canvas");
      canvas.width = 40;
      canvas.height = 48;
      const ctx = canvas.getContext("2d");
      if (!ctx) return canvas;
      ctx.translate(2, 2);
      paint(ctx, LOOKS[who], pose);
      return canvas;
    });
  });
  return sheets;
}

export function spriteIndex(pose: string, time: number) {
  if (pose === "sit" || pose === "huddle") return 4;
  if (pose === "win") return 5;
  if (pose === "cast" || pose === "slash") return 2 + (Math.floor(time / 6) % 2);
  return Math.floor(time / 10) % 2;
}
