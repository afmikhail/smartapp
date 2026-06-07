"use client";

import { motion, useScroll, useTransform } from "framer-motion";

const links = [
  { label: "Правило", href: "#rule" },
  { label: "Опросник", href: "#quiz" },
  { label: "Сценарии", href: "#usecases" },
  { label: "Таблица", href: "#table" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.92]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  return (
    <motion.header
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <motion.div
        style={{
          position: "absolute", inset: 0,
          backgroundColor: "#060a14",
          opacity: bgOpacity,
        }}
      />
      <motion.div
        style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "1px",
          background: "rgba(255,255,255,0.06)",
          opacity: borderOpacity,
        }}
      />

      <nav style={{
        maxWidth: "1152px", margin: "0 auto", padding: "0 24px",
        height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "relative",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "28px", height: "28px", borderRadius: "8px",
            background: "linear-gradient(135deg, rgba(15,244,223,0.15), rgba(167,139,250,0.15))",
            border: "1px solid rgba(255,255,255,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: "linear-gradient(135deg, #0ff4df, #a78bfa)" }} />
          </div>
          <span style={{ fontSize: "14px", fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>SmartApp Guide</span>
        </div>

        <ul style={{ display: "flex", alignItems: "center", gap: "4px", listStyle: "none", margin: 0, padding: 0 }}
          className="hidden md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} style={{
                fontSize: "14px", color: "rgba(255,255,255,0.45)",
                textDecoration: "none", padding: "6px 12px", borderRadius: "8px",
                display: "block", transition: "color 0.15s, background 0.15s",
              }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.85)"; (e.target as HTMLElement).style.background = "rgba(255,255,255,0.05)"; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.45)"; (e.target as HTMLElement).style.background = "transparent"; }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#quiz" style={{
          fontSize: "13px", fontWeight: 600, color: "#f1f5f9", textDecoration: "none",
          padding: "8px 16px", borderRadius: "10px",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.1)",
          transition: "border-color 0.15s",
        }}>
          Начать →
        </a>
      </nav>
    </motion.header>
  );
}
