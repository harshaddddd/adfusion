"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SERVICES = [
  { icon: "📱", title: "Social Media", desc: "Scroll-stopping content engineered for each platform's algorithm.", stat: "12M+", statLabel: "Impressions Delivered", color: "#6366f1" },
  { icon: "📣", title: "Advertising", desc: "From strategy to final print — campaigns that win awards and customers.", stat: "200+", statLabel: "Campaigns Launched", color: "#f59e0b" },
  { icon: "🎨", title: "Brand Identity", desc: "Logos, systems, tone of voice — built to own a category.", stat: "80+", statLabel: "Brands Built", color: "#ec4899" },
  { icon: "🎬", title: "Video Production", desc: "Cinematic content from concept to colour grade to final cut.", stat: "500+", statLabel: "Videos Produced", color: "#10b981" },
  { icon: "📊", title: "Performance Marketing", desc: "Data-led strategies that turn spend into measurable growth.", stat: "4.2x", statLabel: "Average ROAS", color: "#f97316" },
  { icon: "🌐", title: "Digital Strategy", desc: "Full-funnel thinking for modern brands navigating a noisy world.", stat: "150+", statLabel: "Strategies Delivered", color: "#8b5cf6" },
];

export default function ServicesSection() {
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: "-80px" });

  return (
    <section id="work" style={{ background: "#0a0a0a", padding: "8rem 2rem" }}>
      <div style={{ maxWidth: "80rem", margin: "0 auto" }}>
        <motion.div
          ref={headingRef}
          animate={inView ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: "4rem" }}
        >
          <p style={{ color: "#c9a84c", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.4em", fontWeight: 600, marginBottom: "1rem" }}>
            What We Do
          </p>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.025em" }}>
            Six Floors of{" "}
            <span style={{ color: "#c9a84c" }}>Expertise</span>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {SERVICES.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      animate={inView ? { y: 0, opacity: 1 } : { y: 36, opacity: 0 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      style={{
        borderRadius: "1rem", padding: "2rem",
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        display: "flex", flexDirection: "column", gap: "1rem",
        position: "relative", overflow: "hidden", cursor: "default",
      }}
      onMouseEnter={(e) => {
        const glow = e.currentTarget.querySelector(".card-glow") as HTMLElement;
        const bar = e.currentTarget.querySelector(".card-bar") as HTMLElement;
        if (glow) glow.style.opacity = "1";
        if (bar) bar.style.opacity = "1";
      }}
      onMouseLeave={(e) => {
        const glow = e.currentTarget.querySelector(".card-glow") as HTMLElement;
        const bar = e.currentTarget.querySelector(".card-bar") as HTMLElement;
        if (glow) glow.style.opacity = "0";
        if (bar) bar.style.opacity = "0";
      }}
    >
      <div className="card-glow" style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 0%, ${service.color}18, transparent 68%)`, opacity: 0, transition: "opacity 0.35s", pointerEvents: "none" }} />
      <span style={{ fontSize: "2.2rem", lineHeight: 1 }}>{service.icon}</span>
      <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>{service.title}</h3>
      <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.48)", lineHeight: 1.72, flex: 1 }}>{service.desc}</p>
      <div>
        <p style={{ fontSize: "1.9rem", fontWeight: 900, color: service.color, lineHeight: 1 }}>{service.stat}</p>
        <p style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.28)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: "0.3rem" }}>{service.statLabel}</p>
      </div>
      <div className="card-bar" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: service.color, opacity: 0, transition: "opacity 0.35s" }} />
    </motion.div>
  );
}
