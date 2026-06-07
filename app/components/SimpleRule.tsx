"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard, CalendarDays, BarChart3, FolderOpen, MapPin, Zap,
  MessageCircle, Bell, CheckCircle2, ClipboardList, Rocket, Terminal
} from "lucide-react";

const TEAL = "#0ff4df";
const PURPLE = "#a78bfa";

const smartItems = [
  { Icon: LayoutDashboard, text: "Таблицы, графики, дашборды" },
  { Icon: ClipboardList,   text: "Формы с 10+ полями" },
  { Icon: CalendarDays,    text: "Календари и планировщики" },
  { Icon: FolderOpen,      text: "Работа с файлами и медиа" },
  { Icon: MapPin,          text: "Карты, 3D-объекты" },
  { Icon: Zap,             text: "Данные в реальном времени" },
];

const chatItems = [
  { Icon: MessageCircle, text: "FAQ и справочная информация" },
  { Icon: CheckCircle2,  text: "Простые заявки (да/нет/кнопки)" },
  { Icon: Bell,          text: "Уведомления и напоминания" },
  { Icon: BarChart3,     text: "Опросы" },
  { Icon: Rocket,        text: "Прототип за 1–2 дня" },
  { Icon: Terminal,      text: "Команды (/старт, /помощь)" },
];

function FeatureCard({ items, accent, title, subtitle }: {
  items: { Icon: React.ElementType; text: string }[];
  accent: string;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{
        position: "relative",
        borderRadius: "20px",
        padding: "36px",
        background: accent === TEAL
          ? "linear-gradient(145deg, #0c1e1c 0%, #060a14 100%)"
          : "linear-gradient(145deg, #100c1e 0%, #060a14 100%)",
        border: `1px solid ${accent}1a`,
        overflow: "hidden",
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "1px",
        background: `linear-gradient(90deg, transparent, ${accent}99, transparent)`,
      }} />
      {/* Corner glow */}
      <div style={{
        position: "absolute", top: "-60px", right: "-60px",
        width: "200px", height: "200px", borderRadius: "50%",
        background: `radial-gradient(circle, ${accent}18 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: accent, flexShrink: 0 }} />
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: accent }}>
            {title}
          </span>
        </div>
        <h3 style={{ fontSize: "22px", fontWeight: 700, color: "#f1f5f9", marginBottom: "4px" }}>
          {title === "Smart App" ? "Нужен интерфейс" : "Достаточно переписки"}
        </h3>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)", marginBottom: "28px" }}>{subtitle}</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {items.map(({ Icon, text }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              style={{ display: "flex", alignItems: "center", gap: "12px" }}
            >
              <div style={{
                flexShrink: 0, width: "32px", height: "32px", borderRadius: "8px",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: `${accent}10`, border: `1px solid ${accent}20`,
              }}>
                <Icon size={14} color={accent} />
              </div>
              <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.65)" }}>{text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function SimpleRule() {
  return (
    <section id="rule" style={{ padding: "120px 0" }}>
      <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 24px" }}>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "72px" }}
        >
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", display: "block", marginBottom: "16px" }}>
            Простое правило
          </span>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: "16px" }}>
            Один вопрос, чтобы начать
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.4)", maxWidth: "420px", margin: "0 auto" }}>
            Задача требует отдельного интерфейса — Smart App. Задача решается через переписку — чат-бот.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
          <FeatureCard
            items={smartItems}
            accent={TEAL}
            title="Smart App"
            subtitle="Отдельный экран с UI-компонентами"
          />
          <FeatureCard
            items={chatItems}
            accent={PURPLE}
            title="Чат-бот"
            subtitle="Кнопки, текст, команды — без сложного UI"
          />
        </div>
      </div>
    </section>
  );
}
