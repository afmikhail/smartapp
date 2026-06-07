"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Copy, Download, Check, ArrowUpRight } from "lucide-react";

const memo = `Smart App vs Чат-бот — памятка

SMART APP — когда нужен отдельный интерфейс:
• Таблицы, графики, дашборды
• Формы с 10+ полями
• Календари и планировщики
• Работа с файлами и изображениями
• Карты, 3D-объекты
• Данные в реальном времени

ЧАТ-БОТ — когда задача решается через переписку:
• FAQ и справочная информация
• Простые заявки (да/нет/кнопки)
• Уведомления и напоминания
• Опросы (несколько вопросов)
• Прототип за 1–2 дня без кода

ГЛАВНОЕ ПРАВИЛО:
Сомневаетесь? Хотя бы один критерий Smart App — выбирайте Smart App!`;

export default function FinalCTA() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(memo).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const download = () => {
    const blob = new Blob([memo], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "smartapp-vs-chatbot.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section style={{ padding: "120px 0 80px", position: "relative", overflow: "hidden" }}>
      {/* Ambient glow */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "800px", height: "300px", borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(251,191,36,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px", position: "relative" }}>

        {/* Rule banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "72px" }}
        >
          <motion.div
            animate={{ boxShadow: ["0 0 20px rgba(251,191,36,0.05)", "0 0 50px rgba(251,191,36,0.18)", "0 0 20px rgba(251,191,36,0.05)"] }}
            transition={{ duration: 4, repeat: Infinity }}
            style={{
              display: "inline-block", padding: "14px 28px", borderRadius: "16px", marginBottom: "40px",
              background: "rgba(251,191,36,0.07)", border: "1px solid rgba(251,191,36,0.2)",
              color: "#fbbf24", fontSize: "clamp(14px, 2vw, 17px)", fontWeight: 600, lineHeight: 1.4,
            }}
          >
            ⚡ Сомневаетесь? Хотя бы один критерий Smart App — берите Smart App
          </motion.div>

          <h2 style={{ fontSize: "clamp(32px, 6vw, 56px)", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: "16px" }}>
            Главное правило
          </h2>
          <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.4)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.6 }}>
            Чат-бот не заменит полноценный интерфейс. Smart App не нужен там, где хватит кнопок.
          </p>
        </motion.div>

        {/* Two cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px", marginBottom: "56px" }}>
          {[
            { accent: "#0ff4df", icon: "⊞", title: "Smart App", desc: "Нужен отдельный экран с таблицами, формами, календарями или графиками", bg: "linear-gradient(145deg, #0c1e1c, #060a14)" },
            { accent: "#a78bfa", icon: "💬", title: "Чат-бот",   desc: "Задача решается через переписку с кнопками без сложного интерфейса",   bg: "linear-gradient(145deg, #100c1e, #060a14)" },
          ].map(({ accent, icon, title, desc, bg }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{
                padding: "36px 32px", borderRadius: "20px", textAlign: "center",
                background: bg, border: `1px solid ${accent}22`, position: "relative", overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: `linear-gradient(90deg, transparent, ${accent}90, transparent)` }} />
              <div style={{ fontSize: "40px", marginBottom: "16px" }}>{icon}</div>
              <h3 style={{ fontSize: "22px", fontWeight: 700, color: accent, marginBottom: "12px" }}>{title}</h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={copy}
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "12px 22px", borderRadius: "12px", fontSize: "14px", fontWeight: 500,
              cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s",
              background: copied ? "rgba(15,244,223,0.1)" : "rgba(255,255,255,0.05)",
              border: `1px solid ${copied ? "rgba(15,244,223,0.3)" : "rgba(255,255,255,0.1)"}`,
              color: copied ? "#0ff4df" : "rgba(255,255,255,0.55)",
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Скопировано!" : "Скопировать памятку"}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={download}
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "12px 22px", borderRadius: "12px", fontSize: "14px", fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit",
              background: "linear-gradient(135deg, rgba(15,244,223,0.12), rgba(167,139,250,0.12))",
              border: "1px solid rgba(255,255,255,0.12)", color: "#f1f5f9",
            }}
          >
            <Download size={14} />
            Скачать памятку
          </motion.button>

          <motion.a
            href="#quiz"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "12px 22px", borderRadius: "12px", fontSize: "14px", fontWeight: 600,
              textDecoration: "none",
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.5)",
            }}
          >
            Пройти опросник снова
            <ArrowUpRight size={14} />
          </motion.a>
        </motion.div>

        {/* Footer */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", marginTop: "80px", paddingTop: "32px", textAlign: "center" }}>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.15)" }}>Smart App Guide · 2026</p>
        </div>
      </div>
    </section>
  );
}
