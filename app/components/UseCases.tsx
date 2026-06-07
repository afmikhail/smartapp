"use client";

import { motion } from "framer-motion";
import { Building2, BarChart2, FileText, MapPin, IdCard, HelpCircle, GitMerge, Megaphone } from "lucide-react";

const TEAL   = "#0ff4df";
const PURPLE = "#a78bfa";

const smartCases = [
  { Icon: Building2, title: "Планирование переговорных",   desc: "Календарь + список комнат + фильтры" },
  { Icon: BarChart2, title: "CRM и дашборд продаж",        desc: "Таблицы, графики, работа с данными" },
  { Icon: FileText,  title: "Сложные анкеты и опросы",     desc: "10+ полей, логика ветвления" },
  { Icon: MapPin,    title: "Карты и маршруты",             desc: "Интерактивные слои, геолокация" },
];

const chatCases = [
  { Icon: IdCard,     title: "Заказ пропуска",           desc: "ФИО → дата → время → готово" },
  { Icon: HelpCircle, title: "FAQ и техподдержка",       desc: "Ответы на типовые вопросы" },
  { Icon: GitMerge,   title: "Согласование заявок",      desc: "Создан → согласован → закрыт" },
  { Icon: Megaphone,  title: "Рассылки и уведомления",   desc: "Массовые сообщения с кнопками" },
];

function CaseCard({ Icon, title, desc, accent, delay }: { Icon: React.ElementType; title: string; desc: string; accent: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ y: -2 }}
      style={{
        display: "flex", gap: "16px", alignItems: "flex-start",
        padding: "20px", borderRadius: "14px", cursor: "default",
        background: "#0c1220", border: "1px solid rgba(255,255,255,0.06)",
        transition: "border-color 0.2s",
      }}
    >
      <div style={{
        flexShrink: 0, width: "36px", height: "36px", borderRadius: "10px",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: `${accent}10`, border: `1px solid ${accent}20`,
      }}>
        <Icon size={15} color={accent} />
      </div>
      <div>
        <p style={{ fontSize: "14px", fontWeight: 600, color: "rgba(255,255,255,0.8)", marginBottom: "4px" }}>{title}</p>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", lineHeight: 1.5 }}>{desc}</p>
      </div>
    </motion.div>
  );
}

function Column({ cases, accent, label }: { cases: typeof smartCases; accent: string; label: string }) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, x: accent === TEAL ? -12 : 12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}
      >
        <div style={{ height: "1px", flex: 1, background: `${accent}30` }} />
        <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: accent }}>{label}</span>
        <div style={{ height: "1px", flex: 1, background: `${accent}30` }} />
      </motion.div>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {cases.map((c, i) => <CaseCard key={i} {...c} accent={accent} delay={i * 0.07} />)}
      </div>
    </div>
  );
}

export default function UseCases() {
  return (
    <section id="usecases" style={{ padding: "120px 0" }}>
      <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 24px" }}>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "72px" }}
        >
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", display: "block", marginBottom: "16px" }}>
            Сценарии
          </span>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: "12px" }}>
            Где каждый работает лучше
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.4)" }}>Реальные задачи из корпоративной практики</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px" }}>
          <Column cases={smartCases} accent={TEAL} label="Smart App" />
          <Column cases={chatCases} accent={PURPLE} label="Чат-бот" />
        </div>
      </div>
    </section>
  );
}
