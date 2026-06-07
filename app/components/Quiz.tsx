"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { RotateCcw } from "lucide-react";

const questions = [
  { num: "01", text: "Нужен отдельный интерфейс сложнее обычной переписки?",   hint: "Например: таблицы, формы, дашборды, карты" },
  { num: "02", text: "В форме или анкете больше десяти полей?",                 hint: "Сложные анкеты, многошаговые процессы" },
  { num: "03", text: "Нужны таблицы, графики, календарь или дашборд?",          hint: "CRM, аналитика, планировщик встреч" },
  { num: "04", text: "Нужна обработка файлов, изображений или медиа?",          hint: "Просмотр, редактирование, хранение" },
  { num: "05", text: "Нужны данные в реальном времени или live-обновления?",    hint: "Стриминг данных, WebSocket, авто-обновление" },
];

const TEAL   = "#0ff4df";
const PURPLE = "#a78bfa";

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [result, setResult] = useState<"smart" | "chatbot" | null>(null);
  const [dir, setDir] = useState(1);

  const answer = (yes: boolean) => {
    setDir(1);
    const next = [...answers, yes];
    setAnswers(next);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setResult(next.some(Boolean) ? "smart" : "chatbot");
    }
  };

  const reset = () => {
    setDir(-1);
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  const accent = result === "smart" ? TEAL : PURPLE;
  const pct    = result ? 100 : (step / questions.length) * 100;

  return (
    <section id="quiz" style={{ padding: "120px 0", position: "relative" }}>
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px" }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "56px" }}
        >
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", display: "block", marginBottom: "16px" }}>
            Опросник
          </span>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: "12px" }}>
            Найдите свой ответ
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.4)" }}>
            Отвечайте честно — результат будет точным
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            borderRadius: "20px", overflow: "hidden",
            background: "#0c1220", border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {/* Top highlight */}
          <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)" }} />

          {/* Progress bar */}
          <div style={{ height: "2px", background: "rgba(255,255,255,0.04)" }}>
            <motion.div
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.4 }}
              style={{ height: "100%", background: `linear-gradient(90deg, ${TEAL}, ${PURPLE})` }}
            />
          </div>

          <div style={{ padding: "48px 48px 52px" }}>
            <AnimatePresence mode="wait">

              {/* Question view */}
              {!result && (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 32 * dir }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -32 * dir }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  {/* Step dots */}
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "40px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
                      {questions[step].num} / 05
                    </span>
                    <div style={{ display: "flex", gap: "5px" }}>
                      {questions.map((_, i) => (
                        <div key={i} style={{
                          height: "3px", borderRadius: "2px", transition: "all 0.3s",
                          width: i === step ? "18px" : "8px",
                          background: i < step ? TEAL : i === step ? TEAL : "rgba(255,255,255,0.1)",
                          opacity: i === step ? 1 : i < step ? 0.4 : 0.2,
                        }} />
                      ))}
                    </div>
                  </div>

                  {/* Question */}
                  <h3 style={{ fontSize: "clamp(20px, 3vw, 26px)", fontWeight: 700, color: "#f1f5f9", lineHeight: 1.35, marginBottom: "10px" }}>
                    {questions[step].text}
                  </h3>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)", marginBottom: "40px" }}>
                    {questions[step].hint}
                  </p>

                  {/* Answer buttons */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    {[
                      { label: "Да", yes: true, c: TEAL, bg: "rgba(15,244,223,0.06)", border: "rgba(15,244,223,0.2)" },
                      { label: "Нет", yes: false, c: "rgba(255,255,255,0.45)", bg: "rgba(255,255,255,0.03)", border: "rgba(255,255,255,0.08)" },
                    ].map(({ label, yes, c, bg, border }) => (
                      <motion.button
                        key={label}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => answer(yes)}
                        style={{
                          padding: "20px", borderRadius: "12px", border: `1px solid ${border}`,
                          background: bg, color: c, fontSize: "18px", fontWeight: 600,
                          cursor: "pointer", transition: "all 0.15s", fontFamily: "inherit",
                        }}
                      >
                        {label}
                      </motion.button>
                    ))}
                  </div>

                  {/* Previous answers */}
                  {answers.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "28px" }}>
                      {answers.map((a, i) => (
                        <span key={i} style={{
                          fontSize: "12px", padding: "4px 12px", borderRadius: "999px",
                          background: a ? "rgba(15,244,223,0.08)" : "rgba(255,255,255,0.04)",
                          border: `1px solid ${a ? "rgba(15,244,223,0.2)" : "rgba(255,255,255,0.07)"}`,
                          color: a ? TEAL : "rgba(255,255,255,0.3)",
                        }}>
                          {i + 1}. {a ? "Да" : "Нет"}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Result view */}
              {result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  style={{ textAlign: "center", paddingTop: "8px", paddingBottom: "8px" }}
                >
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    padding: "6px 16px", borderRadius: "999px", marginBottom: "24px",
                    fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                    background: `${accent}15`, border: `1px solid ${accent}30`, color: accent,
                  }}>
                    Ваш результат
                  </div>

                  <h3 style={{ fontSize: "clamp(40px, 8vw, 64px)", fontWeight: 800, color: accent, letterSpacing: "-0.03em", lineHeight: 1, marginBottom: "20px" }}>
                    {result === "smart" ? "Smart App" : "Чат-бот"}
                  </h3>

                  <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.5)", maxWidth: "400px", margin: "0 auto 32px", lineHeight: 1.6 }}>
                    {result === "smart"
                      ? "Ваша задача требует отдельного интерфейса. Smart App — правильный выбор."
                      : "Задача решается через переписку с кнопками. Чат-бот справится быстро и дёшево."}
                  </p>

                  {/* Answer summary */}
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", marginBottom: "36px" }}>
                    {answers.map((a, i) => (
                      <span key={i} style={{
                        fontSize: "12px", padding: "4px 12px", borderRadius: "999px",
                        background: a ? "rgba(15,244,223,0.08)" : "rgba(255,255,255,0.04)",
                        border: `1px solid ${a ? "rgba(15,244,223,0.2)" : "rgba(255,255,255,0.07)"}`,
                        color: a ? TEAL : "rgba(255,255,255,0.3)",
                      }}>
                        {i + 1}. {a ? "Да" : "Нет"}
                      </span>
                    ))}
                  </div>

                  <button onClick={reset} style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    fontSize: "13px", color: "rgba(255,255,255,0.35)", cursor: "pointer",
                    background: "none", border: "none", fontFamily: "inherit",
                    transition: "color 0.15s",
                  }}>
                    <RotateCcw size={13} />
                    Пройти снова
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
