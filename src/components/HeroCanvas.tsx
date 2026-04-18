"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent, AnimatePresence } from "framer-motion";

const TOTAL_FRAMES = 7;

const FRAMES = [
  { src: "/frames/frame_01.png", floor: 0 },
  { src: "/frames/frame_02.png", floor: 0.5 },
  { src: "/frames/frame_03.png", floor: 1 },
  { src: "/frames/frame_04.png", floor: 1.5 },
  { src: "/frames/frame_05.png", floor: 2 },
  { src: "/frames/frame_06.png", floor: 2.5 },
  { src: "/frames/frame_07.png", floor: 3 },
];

const FLOOR_DATA = [
  {
    floor: 1,
    label: "01 / Social Media",
    title: "Where Virality\nIs Engineered",
    desc: "Our social media team doesn't just post — they architect culture. Reels, carousels, threads — every pixel has a purpose.",
    tags: ["Instagram", "Reels", "Influencer Strategy", "Community"],
    color: "#6366f1",
  },
  {
    floor: 2,
    label: "02 / Advertising",
    title: "Campaigns That\nCannot Be Ignored",
    desc: "Full-spectrum advertising — print, digital, OOH, and beyond. Strategy meets craft on every brief we touch.",
    tags: ["Brand Strategy", "Performance Ads", "OOH", "Creative Direction"],
    color: "#f59e0b",
  },
  {
    floor: 3,
    label: "03 / Founders",
    title: "The Vision\nBehind Everything",
    desc: "The top floor is where it all begins — bold bets, category-defining ideas, and the relentless pursuit of exceptional work.",
    tags: ["Leadership", "Vision", "Strategy", "Culture"],
    color: "#10b981",
  },
];

const FLOOR_LABELS = ["G", "1", "2", "3"];

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const rafRef = useRef<number>(0);

  const [loaded, setLoaded] = useState(false);
  const [activeFloor, setActiveFloor] = useState<number | null>(null);
  const [activeProgress, setActiveProgress] = useState("G");

  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  // Preload images
  useEffect(() => {
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let count = 0;
    FRAMES.forEach((f, i) => {
      const img = new Image();
      img.src = f.src;
      img.onload = () => { count++; if (count === TOTAL_FRAMES) setLoaded(true); };
      img.onerror = () => { count++; if (count === TOTAL_FRAMES) setLoaded(true); };
      imgs[i] = img;
    });
    imagesRef.current = imgs;
  }, []);

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const img = imagesRef.current[Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIndex))];
    if (!img?.complete || !img.naturalWidth) return;

    const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
    const sw = img.naturalWidth * scale;
    const sh = img.naturalHeight * scale;
    const sx = (canvas.width - sw) / 2;
    const sy = (canvas.height - sh) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, sx, sy, sw, sh);
  };

  // RAF loop + resize
  useEffect(() => {
    if (!loaded) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(Math.round(currentFrameRef.current));
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.004) {
        currentFrameRef.current += diff * 0.09;
        drawFrame(Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(currentFrameRef.current))));
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [loaded]);

  // Scroll → frame + floor logic
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    targetFrameRef.current = Math.max(0, Math.min(TOTAL_FRAMES - 1, latest * (TOTAL_FRAMES - 1)));
    if (latest >= 0.85) { setActiveFloor(3); setActiveProgress("3"); }
    else if (latest >= 0.6) { setActiveFloor(2); setActiveProgress("2"); }
    else if (latest >= 0.35) { setActiveFloor(1); setActiveProgress("1"); }
    else { setActiveFloor(null); setActiveProgress(latest < 0.1 ? "G" : activeProgress); }
  });

  const activeFloorData = FLOOR_DATA.find((f) => f.floor === activeFloor);

  return (
    <div ref={containerRef} style={{ height: "700vh" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            willChange: "transform", transform: "translateZ(0)",
            imageRendering: "auto",
          }}
        />

        {/* Vignette */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)", pointerEvents: "none" }} />
        {/* Bottom grad */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent)", pointerEvents: "none" }} />
        {/* Top grad */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 130, background: "linear-gradient(to bottom, rgba(0,0,0,0.55), transparent)", pointerEvents: "none" }} />

        {/* Hero title */}
        <motion.div
          style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none", opacity: heroOpacity }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
            style={{ color: "#c9a84c", fontSize: "0.65rem", letterSpacing: "0.45em", textTransform: "uppercase", fontWeight: 600, marginBottom: "1.25rem" }}
          >
            Scroll to Explore
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
            style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", fontWeight: 900, letterSpacing: "-0.025em", lineHeight: 1, textAlign: "center", textShadow: "0 2px 40px rgba(0,0,0,0.5)" }}
          >
            AD<span style={{ color: "#c9a84c" }}>FUSION</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.7 }}
            style={{ color: "rgba(255,255,255,0.45)", fontSize: "1.05rem", marginTop: "1.5rem", textAlign: "center", maxWidth: 440, lineHeight: 1.65 }}
          >
            Every floor has a story. Follow the cat.
          </motion.p>
        </motion.div>

        {/* Floor info overlay */}
        <AnimatePresence mode="wait">
          {activeFloorData && (
            <motion.div
              key={activeFloor}
              initial={{ x: -44, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -44, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: "absolute", bottom: "9%", left: "4%", maxWidth: 420, pointerEvents: "none" }}
            >
              {/* Backdrop blur card */}
              <div style={{
                background: "rgba(0,0,0,0.45)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "1rem",
                padding: "1.75rem",
              }}>
                <p style={{ color: activeFloorData.color, fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.4em", fontWeight: 700, marginBottom: "0.75rem" }}>
                  {activeFloorData.label}
                </p>
                <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 900, lineHeight: 1.1, whiteSpace: "pre-line", marginBottom: "0.9rem" }}>
                  {activeFloorData.title}
                </h2>
                <p style={{ color: "rgba(255,255,255,0.58)", fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "1rem" }}>
                  {activeFloorData.desc}
                </p>
                <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                  {activeFloorData.tags.map((tag) => (
                    <span key={tag} style={{
                      fontSize: "0.65rem", fontWeight: 600, padding: "0.28rem 0.7rem", borderRadius: 999,
                      border: `1px solid ${activeFloorData.color}45`,
                      background: `${activeFloorData.color}18`,
                      color: activeFloorData.color,
                      letterSpacing: "0.06em",
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floor progress indicator */}
        <div style={{ position: "absolute", right: "1.75rem", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem", pointerEvents: "none" }}>
          {FLOOR_LABELS.map((label) => {
            const isActive = activeProgress === label;
            return (
              <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.2rem" }}>
                <div style={{ width: 2, height: isActive ? 26 : 8, background: isActive ? "#c9a84c" : "rgba(255,255,255,0.18)", borderRadius: 2, transition: "all 0.5s ease" }} />
                <span style={{ fontSize: "0.6rem", fontWeight: 700, color: isActive ? "#c9a84c" : "rgba(255,255,255,0.2)", transition: "color 0.5s ease", letterSpacing: "0.04em" }}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Scroll indicator */}
        <motion.div
          style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", pointerEvents: "none", opacity: scrollIndicatorOpacity }}
        >
          <div style={{ width: 1, height: 52, background: "rgba(255,255,255,0.18)", position: "relative", overflow: "hidden", borderRadius: 2 }}>
            <motion.div
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: "absolute", top: 0, left: 0, right: 0, height: "45%", background: "#c9a84c", borderRadius: 2 }}
            />
          </div>
          <span style={{ fontSize: "0.58rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.4em", textTransform: "uppercase" }}>Scroll</span>
        </motion.div>

        {/* Loading overlay */}
        {!loaded && (
          <div style={{ position: "absolute", inset: 0, background: "#080808", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.5rem", zIndex: 10 }}>
            <div style={{ width: 48, height: 48, border: "2px solid rgba(201,168,76,0.15)", borderTop: "2px solid #c9a84c", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.65rem", letterSpacing: "0.45em", textTransform: "uppercase" }}>Loading Experience</p>
          </div>
        )}
      </div>
    </div>
  );
}
