"use client";

import { useScroll, useTransform, motion, useMotionTemplate } from "framer-motion";

export default function Navbar() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.97]);
  const blurPx = useTransform(scrollY, [0, 100], [0, 14]);
  const bg = useMotionTemplate`rgba(10,10,10,${bgOpacity})`;
  const blur = useMotionTemplate`blur(${blurPx}px)`;

  return (
    <motion.nav
      style={{ backgroundColor: bg, backdropFilter: blur, WebkitBackdropFilter: blur }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5"
    >
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col"
      >
        <a href="#" style={{ textDecoration: "none" }}>
          <span style={{ fontSize: "1.25rem", fontWeight: 900, letterSpacing: "-0.01em", color: "#fff" }}>
            AD<span style={{ color: "#c9a84c" }}>FUSION</span>
          </span>
          <p style={{ fontSize: "0.6rem", textTransform: "uppercase", letterSpacing: "0.4em", color: "rgba(255,255,255,0.35)", fontWeight: 600, marginTop: "-2px" }}>India</p>
        </a>
      </motion.div>

      <motion.div
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-8"
      >
        <div className="hidden md:flex items-center gap-8">
          {["Work", "Teams", "Process", "Studio"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 600, transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
            >
              {link}
            </a>
          ))}
        </div>
        <motion.a
          href="#contact"
          whileHover={{ boxShadow: "0 0 32px rgba(201,168,76,0.4)", backgroundColor: "rgba(201,168,76,0.08)" }}
          style={{
            color: "#c9a84c",
            borderColor: "#c9a84c",
            border: "1px solid #c9a84c",
            boxShadow: "0 0 20px rgba(201,168,76,0.2)",
            textDecoration: "none",
            fontSize: "0.875rem",
            fontWeight: 700,
            padding: "0.6rem 1.25rem",
            borderRadius: 999,
            transition: "background 0.3s",
          }}
        >
          Book a Session
        </motion.a>
      </motion.div>
    </motion.nav>
  );
}
