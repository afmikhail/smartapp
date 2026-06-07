"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const smartAppFeatures = [
  { icon: "⊞", text: "Таблицы, графики, дашборды" },
  { icon: "📝", text: "Формы с 10+ полями" },
  { icon: "📅", text: "Календари и планировщики" },
  { icon: "📁", text: "Работа с файлами" },
  { icon: "🗺️", text: "Карты, 3D-объекты" },
  { icon: "⚡", text: "Данные в реальном времени" },
];

const chatBotFeatures = [
  { icon: "❓", text: "FAQ и справочная информация" },
  { icon: "✅", text: "Простые заявки (да/нет/кнопки)" },
  { icon: "🔔", text: "Уведомления и напоминания" },
  { icon: "📊", text: "Опросы" },
  { icon: "🚀", text: "Быстрый прототип за 1–2 дня" },
  { icon: "💬", text: "Команды (/старт, /помощь)" },
];

export default function RuleSection() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Простое правило</h2>
          <p className="text-white/50 text-lg">Когда нужен отдельный интерфейс — Smart App. Когда задача решается перепиской — чат-бот.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 relative">
          {/* VS badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{ background: "linear-gradient(135deg, #00b4a0, #7c3aed)" }}
            >
              VS
            </div>
          </div>

          {/* Smart App card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl p-8 border-[#00b4a0]/20 teal-glow"
            style={{ borderColor: "rgba(0,180,160,0.2)" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-[#00b4a0]" />
              <h3 className="text-2xl font-bold text-[#00b4a0]">Smart App</h3>
            </div>
            <p className="text-white/40 text-sm italic mb-6">Нужен отдельный интерфейс</p>
            <ul className="space-y-3">
              {smartAppFeatures.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-3 text-white/80"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Chat-bot card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl p-8 border-[#7c3aed]/20 purple-glow"
            style={{ borderColor: "rgba(124,58,237,0.2)" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-[#7c3aed]" />
              <h3 className="text-2xl font-bold text-[#9b5de5]">Чат-бот</h3>
            </div>
            <p className="text-white/40 text-sm italic mb-6">Задача решается через переписку</p>
            <ul className="space-y-3">
              {chatBotFeatures.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-3 text-white/80"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
