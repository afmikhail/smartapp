"use client";

import { motion } from "framer-motion";

function ChatBubble({ text, isUser, delay }: { text: string; isUser?: boolean; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div className="max-w-[80%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed"
        style={{
          background: isUser ? "rgba(167,139,250,0.2)" : "rgba(255,255,255,0.05)",
          border: `1px solid ${isUser ? "rgba(167,139,250,0.2)" : "rgba(255,255,255,0.07)"}`,
          color: isUser ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.6)",
        }}>
        {text}
      </div>
    </motion.div>
  );
}

function ChipButton({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors"
      style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.25)", color: "#a78bfa" }}>
      {label}
    </span>
  );
}

export default function RealExample() {
  const rooms = [
    { name: "Переговорная A", slots: ["10:00", null, "12:00", null, "14:00"] },
    { name: "Переговорная B", slots: [null, "11:00", null, "13:00", null] },
    { name: "Конференц-зал",  slots: ["10:00", "11:00", null, null, "14:00"] },
  ];
  const times = ["10:00", "11:00", "12:00", "13:00", "14:00"];

  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center mb-20"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">Из практики</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Одна компания — два инструмента</h2>
          <p className="mt-4 text-white/40 text-base max-w-lg">
            Заказ пропуска — линейный диалог. Бронирование переговорных — сложный UI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Chat-bot mockup */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden"
            style={{ background: "#0c1220", border: "1px solid rgba(167,139,250,0.12)" }}
          >
            {/* Titlebar */}
            <div className="px-5 py-4 flex items-center gap-3"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(167,139,250,0.04)" }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                style={{ background: "rgba(167,139,250,0.15)" }}>🤖</div>
              <div>
                <p className="text-white/80 text-sm font-medium">Инфо Бот</p>
                <p className="text-white/30 text-xs">● онлайн</p>
              </div>
              <span className="ml-auto text-xs font-bold uppercase tracking-widest text-[#a78bfa]">Чат-бот</span>
            </div>

            {/* Messages */}
            <div className="p-5 space-y-3 min-h-[280px]">
              <ChatBubble text="Для оформления гостевого пропуска введите ваше ФИО." delay={0.1} />
              <ChatBubble text="Иванов Иван Иванович" isUser delay={0.2} />
              <ChatBubble text="Выберите дату визита:" delay={0.3} />
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.4 }} className="flex flex-wrap gap-2 pl-0">
                {["Сегодня", "Завтра", "Другая"].map(d => <ChipButton key={d} label={d} />)}
              </motion.div>
              <ChatBubble text="Отлично. Выберите удобное время:" delay={0.5} />
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.6 }} className="flex flex-wrap gap-2">
                {["10:00", "12:00", "14:00"].map(t => <ChipButton key={t} label={t} />)}
              </motion.div>
              <ChatBubble text="✅ Пропуск оформлен! Вам пришло подтверждение." delay={0.7} />
            </div>

            <div className="px-5 py-3 flex items-center gap-3"
              style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="flex-1 h-9 rounded-xl px-3 flex items-center text-xs text-white/20"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                Введите сообщение...
              </div>
            </div>
          </motion.div>

          {/* Smart App mockup */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl overflow-hidden"
            style={{ background: "#0c1220", border: "1px solid rgba(15,244,223,0.12)" }}
          >
            {/* Titlebar */}
            <div className="px-5 py-4 flex items-center gap-3"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(15,244,223,0.03)" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{ background: "rgba(15,244,223,0.12)" }}>📅</div>
              <div>
                <p className="text-white/80 text-sm font-medium">Бронирование переговорных</p>
                <p className="text-white/30 text-xs">Июнь 2026</p>
              </div>
              <span className="ml-auto text-xs font-bold uppercase tracking-widest text-[#0ff4df]">Smart App</span>
            </div>

            {/* Calendar grid */}
            <div className="p-5">
              {/* Header row */}
              <div className="grid grid-cols-6 gap-1 mb-2">
                <div />
                {times.map(t => (
                  <div key={t} className="text-center text-xs text-white/30 font-medium">{t}</div>
                ))}
              </div>

              {rooms.map((room, ri) => (
                <motion.div key={ri}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + ri * 0.08 }}
                  className="grid grid-cols-6 gap-1 mb-1.5"
                >
                  <div className="flex items-center text-xs text-white/30 pr-1 truncate">{room.name}</div>
                  {room.slots.map((slot, si) => (
                    <div key={si}
                      className="h-10 rounded-lg flex items-center justify-center text-xs font-medium transition-all cursor-pointer"
                      style={{
                        background: slot ? "rgba(15,244,223,0.12)" : "rgba(255,255,255,0.03)",
                        border: `1px solid ${slot ? "rgba(15,244,223,0.25)" : "rgba(255,255,255,0.05)"}`,
                        color: slot ? "#0ff4df" : "transparent",
                      }}>
                      {slot ? "✓" : ""}
                    </div>
                  ))}
                </motion.div>
              ))}

              {/* Selected slot */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-4 rounded-xl p-4 flex items-center justify-between"
                style={{ background: "rgba(15,244,223,0.06)", border: "1px solid rgba(15,244,223,0.15)" }}
              >
                <div>
                  <p className="text-xs text-white/30 mb-0.5">Выбрано</p>
                  <p className="text-sm font-semibold text-[#0ff4df]">Переговорная A · 10:00–11:00</p>
                </div>
                <div className="px-4 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer"
                  style={{ background: "rgba(15,244,223,0.2)" }}>
                  Забронировать
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
