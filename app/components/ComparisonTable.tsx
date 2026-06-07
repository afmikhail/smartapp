"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

type Val = true | false | "both" | string;

const rows: { label: string; smart: Val; chat: Val }[] = [
  { label: "Переписка и кнопки",          smart: "both",      chat: "both" },
  { label: "Таблицы и графики",            smart: true,        chat: false },
  { label: "Календарь / планировщик",      smart: true,        chat: false },
  { label: "Формы с 10+ полями",           smart: true,        chat: false },
  { label: "Работа с файлами",             smart: true,        chat: "Только вложения" },
  { label: "Обработка изображений",        smart: true,        chat: false },
  { label: "Данные в реальном времени",    smart: true,        chat: false },
  { label: "FAQ и уведомления",            smart: "both",      chat: "both" },
  { label: "Скорость прототипа",           smart: "Медленнее", chat: "1–2 дня" },
];

const TEAL   = "#0ff4df";
const PURPLE = "#a78bfa";

function Cell({ val, accent }: { val: Val; accent: string }) {
  if (val === true)   return <Check size={15} color={accent} />;
  if (val === false)  return <X     size={15} color="rgba(255,255,255,0.12)" />;
  if (val === "both") return <Check size={15} color="rgba(255,255,255,0.35)" />;
  return <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>{val}</span>;
}

export default function ComparisonTable() {
  return (
    <section id="table" style={{ padding: "120px 0" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px" }}>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "72px" }}
        >
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", display: "block", marginBottom: "16px" }}>
            Сравнение
          </span>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: "12px" }}>
            Таблица критериев
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.4)" }}>Все характеристики в одном месте</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          {/* Header */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 120px 120px",
            padding: "16px 28px",
            background: "linear-gradient(135deg, rgba(15,244,223,0.05), rgba(167,139,250,0.05))",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}>
            <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>Критерий</span>
            <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: TEAL, textAlign: "center" }}>Smart App</span>
            <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: PURPLE, textAlign: "center" }}>Чат-бот</span>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              style={{
                display: "grid", gridTemplateColumns: "1fr 120px 120px",
                padding: "16px 28px",
                borderBottom: i < rows.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)",
              }}
            >
              <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center" }}>{row.label}</span>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                <Cell val={row.smart} accent={TEAL} />
              </div>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                <Cell val={row.chat} accent={PURPLE} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", color: "rgba(255,255,255,0.18)", fontSize: "12px", marginTop: "20px" }}
        >
          ✓ поддерживается · ✗ не поддерживается · ✓ серый — оба варианта
        </motion.p>
      </div>
    </section>
  );
}
