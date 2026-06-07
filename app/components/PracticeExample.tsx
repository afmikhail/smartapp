"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function PracticeExample() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-4 relative">
      <div className="section-divider mb-24" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Реальный пример</h2>
          <p className="text-white/50 text-lg">Одна компания, два разных инструмента</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Chat-bot example */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl overflow-hidden"
            style={{ borderColor: "rgba(124,58,237,0.2)" }}
          >
            <div className="px-6 py-4 border-b border-white/10">
              <span className="text-[#9b5de5] text-xs font-bold uppercase tracking-widest">Чат-бот</span>
              <h3 className="text-white font-bold text-xl mt-1">Заказ пропуска</h3>
              <p className="text-white/40 text-sm mt-1">Линейный диалог → чат-бот</p>
            </div>

            {/* Mock chat UI */}
            <div className="p-6 space-y-3">
              <ChatMessage from="bot" text="Привет! Для оформления пропуска введите ваше ФИО." />
              <ChatMessage from="user" text="Иванов Иван Иванович" />
              <ChatMessage from="bot" text="Выберите дату:" />
              <div className="flex gap-2 ml-8">
                {["Сегодня", "Завтра", "Другая"].map((d) => (
                  <div
                    key={d}
                    className="text-xs px-3 py-1.5 rounded-full"
                    style={{
                      background: "rgba(124,58,237,0.15)",
                      border: "1px solid rgba(124,58,237,0.3)",
                      color: "#9b5de5",
                    }}
                  >
                    {d}
                  </div>
                ))}
              </div>
              <ChatMessage from="bot" text="Укажите время:" />
              <div className="flex gap-2 ml-8">
                {["10:00", "12:00", "14:00"].map((t) => (
                  <div
                    key={t}
                    className="text-xs px-3 py-1.5 rounded-full"
                    style={{
                      background: "rgba(124,58,237,0.15)",
                      border: "1px solid rgba(124,58,237,0.3)",
                      color: "#9b5de5",
                    }}
                  >
                    {t}
                  </div>
                ))}
              </div>
              <ChatMessage from="bot" text="✅ Пропуск оформлен! Ожидайте подтверждения." />
            </div>
          </motion.div>

          {/* Smart App example */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl overflow-hidden"
            style={{ borderColor: "rgba(0,180,160,0.2)" }}
          >
            <div className="px-6 py-4 border-b border-white/10">
              <span className="text-[#00b4a0] text-xs font-bold uppercase tracking-widest">Smart App</span>
              <h3 className="text-white font-bold text-xl mt-1">Бронирование переговорных</h3>
              <p className="text-white/40 text-sm mt-1">Сложный UI → Smart App</p>
            </div>

            {/* Mock calendar UI */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white/60 text-sm font-medium">Июнь 2026</span>
                <div className="flex gap-1">
                  {["Пн", "Вт", "Ср", "Чт", "Пт"].map((d) => (
                    <div key={d} className="text-xs text-white/30 w-9 text-center">{d}</div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { room: "Переговорная A", slots: [false, true, true, false, false], color: "#00b4a0" },
                  { room: "Переговорная B", slots: [true, true, false, false, true], color: "#00b4a0" },
                  { room: "Конференц-зал", slots: [false, false, true, true, false], color: "#00b4a0" },
                ].map((room, ri) => (
                  <div key={ri} className="flex items-center gap-2">
                    <div className="text-xs text-white/40 w-28 truncate">{room.room}</div>
                    <div className="flex gap-1">
                      {room.slots.map((booked, si) => (
                        <div
                          key={si}
                          className="w-9 h-8 rounded text-xs flex items-center justify-center"
                          style={{
                            background: booked
                              ? "rgba(0,180,160,0.3)"
                              : "rgba(255,255,255,0.05)",
                            border: `1px solid ${booked ? "rgba(0,180,160,0.4)" : "rgba(255,255,255,0.1)"}`,
                            color: booked ? "#00b4a0" : "rgba(255,255,255,0.3)",
                          }}
                        >
                          {booked ? "✓" : ""}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 rounded-xl text-sm text-white/60" style={{ background: "rgba(0,180,160,0.08)", border: "1px solid rgba(0,180,160,0.15)" }}>
                Выбрана: Переговорная A, 10:00–12:00
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-8 text-center py-4 rounded-xl"
          style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(0,180,160,0.1))", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <span className="text-white/50 text-sm">
            <span className="text-[#9b5de5] font-semibold">Заказ пропуска = линейный диалог → Чат-бот</span>
            {"  |  "}
            <span className="text-[#00b4a0] font-semibold">Бронирование переговорных = сложный UI → SmartApp</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function ChatMessage({ from, text }: { from: "bot" | "user"; text: string }) {
  return (
    <div className={`flex ${from === "user" ? "justify-end" : "justify-start"}`}>
      <div
        className="max-w-[75%] px-3 py-2 rounded-xl text-sm text-white/80"
        style={{
          background: from === "bot"
            ? "rgba(255,255,255,0.06)"
            : "rgba(124,58,237,0.25)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {text}
      </div>
    </div>
  );
}
