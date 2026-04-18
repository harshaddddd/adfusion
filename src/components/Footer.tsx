"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

const NAV_LINKS = ["Work", "Teams", "Process", "Studio", "Careers"];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer
      id="contact"
      style={{ background: "#030303", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "6rem 2rem 3rem", position: "relative", overflow: "hidden" }}
    >
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(201,168,76,0.07), transparent 70%)", pointerEvents: "none" }} />

      <div ref={ref} style={{ maxWidth: "80rem", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div
          animate={inView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "4rem", marginBottom: "4rem" }}
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "1.25rem" }}>
              <p style={{ fontSize: "1.6rem", fontWeight: 900, letterSpacing: "-0.015em", lineHeight: 1 }}>
                AD<span style={{ color: "#c9a84c" }}>FUSION</span>
              </p>
              <p style={{ fontSize: "0.58rem", color: "rgba(255,255,255,0.28)", textTransform: "uppercase", letterSpacing: "0.38em", marginTop: "0.2rem" }}>India</p>
            </div>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.38)", lineHeight: 1.75, maxWidth: 280 }}>
              A full-service creative agency with social media, advertising, and strategy under one roof — and a cat that keeps everyone honest.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p style={{ fontSize: "0.65rem", color: "#c9a84c", textTransform: "uppercase", letterSpacing: "0.35em", fontWeight: 600, marginBottom: "1.5rem" }}>Navigate</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  style={{ display: "flex", alignItems: "center", gap: "0.7rem", color: "rgba(255,255,255,0.45)", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#fff";
                    const bar = e.currentTarget.querySelector(".nav-bar") as HTMLElement;
                    if (bar) bar.style.width = "24px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(255,255,255,0.45)";
                    const bar = e.currentTarget.querySelector(".nav-bar") as HTMLElement;
                    if (bar) bar.style.width = "14px";
                  }}
                >
                  <span className="nav-bar" style={{ display: "inline-block", height: 1, width: 14, background: "#c9a84c", transition: "width 0.3s ease", flexShrink: 0 }} />
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontSize: "0.65rem", color: "#c9a84c", textTransform: "uppercase", letterSpacing: "0.35em", fontWeight: 600, marginBottom: "1.5rem" }}>Get In Touch</p>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.38)", lineHeight: 1.75, marginBottom: "2rem" }}>
              Have a brief? A wild idea? A problem nobody else could solve? We&apos;d love to hear it.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(201,168,76,0.4)" }}
              style={{
                display: "inline-block",
                background: "#c9a84c", color: "#000", fontWeight: 700, fontSize: "0.875rem",
                padding: "0.75rem 1.6rem", borderRadius: 999,
                boxShadow: "0 0 24px rgba(201,168,76,0.28)",
                textDecoration: "none",
              }}
            >
              Book a Session
            </motion.a>
          </div>
        </motion.div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.2)" }}>© 2024 AdFusion India. All rights reserved.</p>
          <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.2)" }}>Designed with <span style={{ color: "#c9a84c" }}>🐱</span> and obsession.</p>
        </div>
      </div>
    </footer>
  );
}
