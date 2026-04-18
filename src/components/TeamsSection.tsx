"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TEAMS = [
  {
    floor: "Floor 01",
    name: "Social Media Team",
    head: "Led by digital natives who eat algorithms for breakfast",
    members: ["Content Strategists", "Reel Directors", "Community Managers", "Analytics Leads"],
    color: "#6366f1",
    emoji: "📱",
  },
  {
    floor: "Floor 02",
    name: "Advertisement Team",
    head: "Storytellers who build campaigns that outlive the brief",
    members: ["Creative Directors", "Copywriters", "Art Directors", "Campaign Leads"],
    color: "#f59e0b",
    emoji: "📣",
  },
  {
    floor: "Floor 03",
    name: "Founders",
    head: "The vision that started it all — still in the room, still obsessed",
    members: ["CEO & Co-founder", "CCO & Co-founder", "Strategy Lead", "Head of Culture"],
    color: "#10b981",
    emoji: "🏆",
  },
];

export default function TeamsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="teams" style={{ background: "#060606", padding: "8rem 2rem" }}>
      <div style={{ maxWidth: "80rem", margin: "0 auto" }}>
        <motion.div
          ref={ref}
          animate={inView ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: "4rem" }}
        >
          <p style={{ color: "#c9a84c", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.4em", fontWeight: 600, marginBottom: "1rem" }}>
            Our Teams
          </p>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.025em" }}>
            Three Floors.{" "}
            <span style={{ color: "#c9a84c" }}>One Vision.</span>
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {TEAMS.map((t, i) => <TeamRow key={t.name} team={t} index={i} />)}
        </div>
      </div>
    </section>
  );
}

function TeamRow({ team, index }: { team: typeof TEAMS[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const fromLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      animate={inView ? { x: 0, opacity: 1 } : { x: fromLeft ? -60 : 60, opacity: 0 }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.01, transition: { duration: 0.25 } }}
      style={{
        borderRadius: "1.5rem", padding: "2.5rem",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.06)",
        display: "flex", alignItems: "center", gap: "2rem",
        position: "relative", overflow: "hidden", cursor: "default", flexWrap: "wrap",
      }}
      onMouseEnter={(e) => {
        const bar = e.currentTarget.querySelector(".team-bar") as HTMLElement;
        const glow = e.currentTarget.querySelector(".team-glow") as HTMLElement;
        if (bar) bar.style.opacity = "1";
        if (glow) glow.style.opacity = "1";
      }}
      onMouseLeave={(e) => {
        const bar = e.currentTarget.querySelector(".team-bar") as HTMLElement;
        const glow = e.currentTarget.querySelector(".team-glow") as HTMLElement;
        if (bar) bar.style.opacity = "0";
        if (glow) glow.style.opacity = "0";
      }}
    >
      <div className="team-bar" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: team.color, borderRadius: "1.5rem 0 0 1.5rem", opacity: 0, transition: "opacity 0.3s" }} />
      <div className="team-glow" style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 15% 50%, ${team.color}10, transparent 55%)`, opacity: 0, transition: "opacity 0.3s", pointerEvents: "none" }} />

      <div style={{ fontSize: "3rem", flexShrink: 0, zIndex: 1 }}>{team.emoji}</div>

      <div style={{ flex: 1, zIndex: 1, minWidth: 200 }}>
        <span style={{
          display: "inline-block", fontSize: "0.62rem", fontWeight: 700, textTransform: "uppercase",
          letterSpacing: "0.12em", padding: "0.22rem 0.7rem", borderRadius: 999,
          background: `${team.color}18`, color: team.color, marginBottom: "0.7rem",
        }}>
          {team.floor}
        </span>
        <h3 style={{ fontSize: "1.35rem", fontWeight: 900, marginBottom: "0.4rem" }}>{team.name}</h3>
        <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.65 }}>{team.head}</p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", maxWidth: 300, zIndex: 1 }}>
        {team.members.map((m) => (
          <span key={m} style={{
            fontSize: "0.68rem", fontWeight: 600, padding: "0.32rem 0.8rem", borderRadius: 999,
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
            color: "rgba(255,255,255,0.65)", letterSpacing: "0.03em",
          }}>
            {m}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
