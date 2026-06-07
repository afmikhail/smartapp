"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const cheatSheet = `SMART APP vs ЧАТ-БОТ — краткая памятка

SMART APP — если нужен отдельный интерфейс:
• Таблицы, графики, дашборды
• Формы с 10+ полями
• Календари и планировщики
• Работа с файлами и изображениями
• Карты, 3D-объекты
• Данные в реальном времени

ЧАТ-БОТ — если задача решается через переписку:
• FAQ и справочная информация
• Простые заявки (да/нет/кнопки)
• Уведомления и напоминания
• Опросы (несколько вопросов)
• Быстрый прототип за 1–2 дня
• Команды (/старт, /помощь)

ГЛАВНОЕ ПРАВИЛО:
Если хотя бы один критерий SmartApp подходит — выбирайте SmartApp!`;

export default function FinalRule() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(cheatSheet).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const blob = new Blob([cheatSheet], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "smartapp-vs-chatbot.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section ref={ref} className="py-24 px-4 relative">
      <div className="section-divider mb-24" />

      <div className="max-w-5xl mx-auto">
        {/* Main rule banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Главное правило</h2>

          <motion.div
            className="inline-block px-8 py-5 rounded-2xl mb-12"
            style={{
              background: "rgba(245,158,11,0.1)",
              border: "1px solid rgba(245,158,11,0.3)",
              boxShadow: "0 0 40px rgba(245,158,11,0.15)",
            }}
            animate={{ boxShadow: ["0 0 30px rgba(245,158,11,0.1)", "0 0 60px rgba(245,158,11,0.25)", "0 0 30px rgba(245,158,11,0.1)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <p className="text-[#f59e0b] text-xl md:text-2xl font-bold">
              Сомневаетесь? Хотя бы один критерий SmartApp — выбирайте SmartApp
            </p>
          </motion.div>
        </motion.div>

        {/* Two cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl p-8 text-center"
            style={{
              background: "linear-gradient(135deg, rgba(0,180,160,0.2), rgba(0,180,160,0.05))",
              border: "1px solid rgba(0,180,160,0.3)",
              boxShadow: "0 0 40px rgba(0,180,160,0.15)",
            }}
          >
            <div className="text-5xl mb-4">⊞</div>
            <h3 className="text-[#00b4a0] text-2xl font-bold mb-4">SMART APP</h3>
            <p className="text-white/70 text-lg leading-relaxed">
              Если задача требует отдельного экрана с таблицами, формами, календарями или графиками
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl p-8 text-center"
            style={{
              background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.05))",
              border: "1px solid rgba(124,58,237,0.3)",
              boxShadow: "0 0 40px rgba(124,58,237,0.15)",
            }}
          >
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-[#9b5de5] text-2xl font-bold mb-4">ЧАТ-БОТ</h3>
            <p className="text-white/70 text-lg leading-relaxed">
              Если задачу можно решить через переписку с кнопками, без сложного интерфейса
            </p>
          </motion.div>
        </div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleCopy}
            className="px-8 py-3 rounded-full font-semibold text-white cursor-pointer transition-all flex items-center gap-2"
            style={{
              background: copied ? "rgba(0,180,160,0.3)" : "rgba(255,255,255,0.1)",
              border: `1px solid ${copied ? "rgba(0,180,160,0.5)" : "rgba(255,255,255,0.2)"}`,
            }}
          >
            {copied ? "✓ Скопировано!" : "Скопировать памятку"}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleDownload}
            className="px-8 py-3 rounded-full font-semibold text-white cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #00b4a0, #7c3aed)",
              boxShadow: "0 0 30px rgba(0,180,160,0.3)",
            }}
          >
            Скачать памятку
          </motion.button>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
        className="text-center mt-24 text-white/20 text-sm"
      >
        Smart App vs Чат-бот · Интерактивный помощник
      </motion.div>
    </section>
  );
}
