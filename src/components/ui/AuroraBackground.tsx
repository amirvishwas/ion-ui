"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Palette = "premium" | "violet" | "sunset" | "arctic";

interface AuroraBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  palette?: Palette;
  speed?: number;
  intensity?: number;
  starCount?: number;
}

const PALETTES: Record<Palette, [number, number, number][]> = {
  premium: [[198,255,106],[43,231,183],[15,184,214],[28,167,255],[139,92,246]],
  violet:  [[139,92,246],[196,181,253],[99,102,241],[232,121,249],[167,139,250]],
  sunset:  [[244,63,94],[251,146,60],[251,191,36],[249,115,22],[236,72,153]],
  arctic:  [[56,189,248],[99,102,241],[14,165,233],[6,182,212],[147,197,253]],
};

const RIBBONS = [
  { yFrac:0.30, ampFrac:0.22, freq:0.0008, baseAlpha:0.18, blur:55, colorIdx:0, tSpeed:0.06, width:0.9  },
  { yFrac:0.38, ampFrac:0.14, freq:0.0014, baseAlpha:0.45, blur:28, colorIdx:1, tSpeed:0.11, width:0.6  },
  { yFrac:0.44, ampFrac:0.10, freq:0.0020, baseAlpha:0.65, blur:14, colorIdx:2, tSpeed:0.18, width:0.35 },
  { yFrac:0.35, ampFrac:0.17, freq:0.0011, baseAlpha:0.30, blur:38, colorIdx:3, tSpeed:0.08, width:0.75 },
  { yFrac:0.50, ampFrac:0.08, freq:0.0028, baseAlpha:0.50, blur:10, colorIdx:4, tSpeed:0.25, width:0.25 },
  { yFrac:0.26, ampFrac:0.28, freq:0.0006, baseAlpha:0.12, blur:70, colorIdx:0, tSpeed:0.04, width:1.1  },
];

const RIBBON_COLORS = Object.entries(PALETTES).reduce((acc, [pal, cols]) => {
  acc[pal as Palette] = RIBBONS.map((rb) => {
    const [cr, cg, cb] = cols[rb.colorIdx % cols.length];
    return [
      `rgba(${cr},${cg},${cb},0)`,
      `rgba(${cr},${cg},${cb},${rb.baseAlpha})`,
      `rgba(${cr},${cg},${cb},${rb.baseAlpha * 0.35})`,
      `rgba(${cr},${cg},${cb},0)`
    ];
  });
  return acc;
}, {} as Record<Palette, string[][]>);

const REFLECTION_COLORS = Object.entries(PALETTES).reduce((acc, [pal, cols]) => {
  acc[pal as Palette] = cols.map(([r, g, b]) => ({
    inner: `rgba(${r},${g},${b},0.06)`,
    outer: `rgba(${r},${g},${b},0)`
  }));
  return acc;
}, {} as Record<Palette, { inner: string; outer: string }[]>);

interface Star {
  x: number; y: number; r: number;
  a: number; p: number; sp: number; glow: boolean;
}

export function AuroraBackground({
  className,
  children,
  palette = "premium",
  speed = 1,
  intensity = 1,
  starCount = 140,
}: AuroraBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);
  const stateRef  = useRef({ speed, intensity, palette, starCount });

  useEffect(() => {
    stateRef.current = { speed, intensity, palette, starCount };
  }, [speed, intensity, palette, starCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false })!;

    let W = 0, H = 0, t = 0;
    let stars: Star[] = [];
    let noiseImg: HTMLCanvasElement | null = null;
    let vigImg:   HTMLCanvasElement | null = null;
    let forestImg: HTMLCanvasElement | null = null;
    let horizonImg: HTMLCanvasElement | null = null;
    let lastPalette = stateRef.current.palette;

    function initStars(w: number, h: number) {
      stars = Array.from({ length: stateRef.current.starCount }, () => ({
        x:    Math.random() * w,
        y:    Math.random() * h * 0.72,
        r:    Math.random() * 1.4 + 0.3,
        a:    Math.random(),
        p:    Math.random() * Math.PI * 2,
        sp:   0.004 + Math.random() * 0.012,
        glow: Math.random() < 0.25,
      }));
    }

    function buildNoise(w: number, h: number) {
      const tmp = document.createElement("canvas");
      tmp.width = w; tmp.height = h;
      const tc = tmp.getContext("2d", { alpha: true })!;
      const id = tc.createImageData(w, h);
      const buf = new Uint32Array(id.data.buffer);
      for (let i = 0; i < buf.length; i++) {
        if (Math.random() < 0.04) buf[i] = 0x0cffffff;
      }
      tc.putImageData(id, 0, 0);
      return tmp;
    }

    function buildVignette(w: number, h: number) {
      const tmp = document.createElement("canvas");
      tmp.width = w; tmp.height = h;
      const tc = tmp.getContext("2d", { alpha: true })!;
      const g = tc.createRadialGradient(
        w / 2, h / 2, h * 0.25,
        w / 2, h / 2, Math.max(w, h) * 0.85,
      );
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(1, "rgba(80,80,80,1)");
      tc.fillStyle = g;
      tc.fillRect(0, 0, w, h);
      return tmp;
    }

    function buildForest(w: number, h: number) {
      const tmp = document.createElement("canvas");
      tmp.width = w; tmp.height = h;
      const tc = tmp.getContext("2d", { alpha: true })!;
      tc.fillStyle = "#010d1f";
      tc.beginPath();
      tc.moveTo(0, h);
      const tw = 14;
      const baseY = h * 0.975;
      for (let x = 0; x <= w + tw; x += tw) {
        const height = 35 + Math.abs(Math.sin(x * 0.08 + 1.2)) * 28 + 12;
        const peak = baseY - height;
        tc.lineTo(x, peak);
        tc.lineTo(x + tw * 0.5, peak - 8 - Math.abs(Math.sin(x * 0.15)) * 6);
        tc.lineTo(x + tw, peak);
      }
      tc.lineTo(w, h);
      tc.closePath();
      tc.fill();
      return tmp;
    }

    function buildHorizonGlow(w: number, h: number, pal: Palette) {
      const tmp = document.createElement("canvas");
      tmp.width = w; tmp.height = h;
      const tc = tmp.getContext("2d", { alpha: true })!;
      const [cr, cg, cb] = PALETTES[pal][1];
      const yH = h * 0.62;
      const g  = tc.createLinearGradient(0, yH - h * 0.18, 0, yH + h * 0.12);
      g.addColorStop(0,   `rgba(${cr},${cg},${cb},0)`);
      g.addColorStop(0.5, `rgba(${cr},${cg},${cb},0.06)`);
      g.addColorStop(1,   `rgba(${cr},${cg},${cb},0)`);
      tc.fillStyle = g;
      tc.fillRect(0, 0, w, h);
      return tmp;
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      W = rect.width; H = rect.height;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);
      initStars(W, H);
      noiseImg   = buildNoise(W, H);
      vigImg     = buildVignette(W, H);
      forestImg  = buildForest(W, H);
      horizonImg = buildHorizonGlow(W, H, stateRef.current.palette);
    }

    function drawRibbon(rb: typeof RIBBONS[0], index: number) {
      const { intensity: it, palette: pal } = stateRef.current;
      
      // Shift phase by index so every ribbon acts completely independently of the others
      const phase  = (t + index * 84.3) * rb.tSpeed;

      // Pseudo-random organic motion for Y-axis base
      const organicY = Math.cos(phase * 0.28) * 0.5 
                     + Math.sin(phase * 0.51) * 0.3 
                     + Math.cos(phase * 0.83) * 0.2;
      const yBase  = H * rb.yFrac + organicY * H * 0.05;

      // Pseudo-random organic amplitude multiplier to make the height unpredictably swell and shrink
      const organicAmp = 0.8 
                       + 0.35 * Math.sin(phase * 0.32) 
                       + 0.25 * Math.cos(phase * 0.59) 
                       + 0.15 * Math.sin(phase * 0.91);

      // Height increases and decreases massively over time based on the random multiplier
      const amp    = H * rb.ampFrac * Math.max(0.1, organicAmp) * it;

      ctx.save();
      ctx.filter = `blur(${rb.blur}px)`;
      ctx.beginPath();
      ctx.moveTo(-300, yBase);
      for (let x = -300; x <= W + 300; x += 30) {
        const y = yBase
          + Math.sin(x * rb.freq + phase)                * amp
          + Math.cos(x * rb.freq * 1.9 + phase * 1.15)  * (amp * 0.38)
          + Math.sin(x * rb.freq * 0.55 - phase * 0.72) * (amp * 0.6)
          + Math.cos(x * rb.freq * 3.1  + phase * 2.1)  * (amp * 0.12);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W + 300, H + 300);
      ctx.lineTo(-300,    H + 300);
      ctx.closePath();

      const ribbonH = amp * rb.width;
      const g = ctx.createLinearGradient(0, yBase - ribbonH * 2, 0, yBase + ribbonH * 3);
      
      const stops = RIBBON_COLORS[pal as Palette][index];
      g.addColorStop(0,    stops[0]);
      g.addColorStop(0.25, stops[1]);
      g.addColorStop(0.55, stops[2]);
      g.addColorStop(1,    stops[3]);
      
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();
    }

    function drawStars() {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = "#ffffff";
      
      for (const s of stars) {
        s.p += s.sp * stateRef.current.speed;
        const alpha = Math.max(0, Math.sin(s.p)) * s.a;
        if (alpha <= 0) continue; 

        if (s.glow) {
          ctx.globalAlpha = alpha * 0.12;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawReflection() {
      const { palette: pal } = stateRef.current;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      
      const colors = REFLECTION_COLORS[pal as Palette];
      colors.forEach((c, i) => {
        const xOff = W * (0.1 + i * 0.2) + Math.sin(t * 0.05 + i) * W * 0.03;
        const g = ctx.createRadialGradient(xOff, H * 0.975, 0, xOff, H * 0.975, W * 0.12);
        g.addColorStop(0, c.inner);
        g.addColorStop(1, c.outer);
        ctx.fillStyle = g;
        ctx.fillRect(0, H * 0.94, W, H * 0.06);
      });
      ctx.restore();
    }

    function frame() {
      t += 0.006 * stateRef.current.speed;

      if (lastPalette !== stateRef.current.palette) {
        lastPalette = stateRef.current.palette;
        horizonImg = buildHorizonGlow(W, H, lastPalette);
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#02122D";
      ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = "screen";
      RIBBONS.forEach((rb, i) => drawRibbon(rb, i));
      
      if (horizonImg) {
        ctx.globalAlpha = 1;
        ctx.drawImage(horizonImg, 0, 0, W, H);
      }
      
      drawStars();

      if (noiseImg) {
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = 0.6;
        ctx.drawImage(noiseImg, 0, 0, W, H);
      }

      if (vigImg) {
        ctx.globalCompositeOperation = "multiply";
        ctx.globalAlpha = 1;
        ctx.drawImage(vigImg, 0, 0, W, H);
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      
      if (forestImg) {
        ctx.drawImage(forestImg, 0, 0, W, H);
      }
      
      drawReflection();

      rafRef.current = requestAnimationFrame(frame);
    }

    resize();
    frame();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 100);
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(resizeTimer);
      ro.disconnect();
    };
  }, []);

  return (
    <div className={cn("relative overflow-hidden bg-[#02122D]", className)}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />
      {children && (
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      )}
    </div>
  );
}