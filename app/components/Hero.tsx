"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section
      style={{ background: "#060a14", minHeight: "100svh", position: "relative", overflow: "hidden" }}
      className="flex flex-col items-center justify-center px-6 py-20"
    >
      {/* Gradient orbs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div
          className="orb-a"
          style={{
            position: "absolute", top: "-160px", left: "-160px",
            width: "700px", height: "700px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(15,244,223,0.15) 0%, transparent 70%)",
          }}
        />
        <div
          className="orb-b"
          style={{
            position: "absolute", bottom: "-200px", right: "-160px",
            width: "800px", height: "800px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Grid */}
      <div
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: "900px", width: "100%" }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "8px 16px", borderRadius: "999px", marginBottom: "40px",
            background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)",
            color: "#fbbf24", fontSize: "14px", fontWeight: 500,
          }}
        >
          <Zap size={13} />
          Ответьте за 60 секунд — получите точный ответ
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ fontWeight: 800, lineHeight: 1.06, letterSpacing: "-0.03em", marginBottom: "24px" }}
        >
          <span style={{ display: "block", fontSize: "clamp(36px, 7vw, 80px)", color: "#f1f5f9", marginBottom: "4px" }}>
            Вам нужен
          </span>
          <span style={{ display: "block", fontSize: "clamp(36px, 7vw, 80px)" }}>
            <span className="grad-teal">Smart App</span>
            <span style={{ color: "rgba(255,255,255,0.18)", fontWeight: 300, margin: "0 16px" }}>или</span>
            <span className="grad-purple">чат-бот?</span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          style={{ fontSize: "18px", color: "rgba(255,255,255,0.4)", maxWidth: "480px", margin: "0 auto 40px", lineHeight: 1.6 }}
        >
          Пять вопросов — и вы точно знаете, какой формат подойдёт для вашей задачи
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
        >
          <motion.a
            href="#quiz"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "14px 28px", borderRadius: "12px",
              background: "linear-gradient(135deg, rgba(15,244,223,0.12), rgba(167,139,250,0.12))",
              border: "1px solid rgba(255,255,255,0.14)",
              color: "#f1f5f9", fontWeight: 600, fontSize: "15px", textDecoration: "none",
              backdropFilter: "blur(8px)",
            }}
          >
            Начать опросник
            <ArrowRight size={15} />
          </motion.a>
          <a
            href="#rule"
            style={{ display: "inline-flex", alignItems: "center", fontSize: "14px", color: "rgba(255,255,255,0.35)", textDecoration: "none", padding: "14px 0" }}
          >
            Или читать дальше ↓
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ display: "flex", justifyContent: "center", gap: "48px", marginTop: "72px", flexWrap: "wrap" }}
        >
          {[
            { value: "5", label: "вопросов" },
            { value: "60с", label: "на ответ" },
            { value: "2", label: "формата" },
            { value: "1", label: "верный для вас" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "24px", fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>{s.value}</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", marginTop: "2px" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)" }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)" }}
        />
      </motion.div>
    </section>
  );
}
