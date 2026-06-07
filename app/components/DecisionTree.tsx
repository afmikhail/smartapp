"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type NodeType = "question" | "smart" | "chatbot";

interface TreeNode {
  id: string;
  text: string;
  type: NodeType;
  col: number;
  row: number;
}

const nodes: TreeNode[] = [
  { id: "q1", text: "Много полей\nв форме (10+)?",       type: "question", col: 0, row: 0 },
  { id: "q2", text: "Интерфейс\nсложнее переписки?",     type: "question", col: 2, row: 0 },
  { id: "q3", text: "Работа с файлами\nили медиа?",       type: "question", col: 4, row: 0 },
  { id: "s1", text: "Smart App",                          type: "smart",    col: 1, row: 2 },
  { id: "q4", text: "Данные в реальном\nвремени?",        type: "question", col: 0, row: 3 },
  { id: "s2", text: "Smart App",                          type: "smart",    col: 3, row: 2 },
  { id: "q5", text: "Вопрос-ответ\nбез сложного UI?",    type: "question", col: 2, row: 3 },
  { id: "s3", text: "Smart App",                          type: "smart",    col: 5, row: 2 },
  { id: "q6", text: "Простые действия:\nда/нет, кнопки?", type: "question", col: 4, row: 3 },
  { id: "c1", text: "Чат-бот",   type: "chatbot", col: 0, row: 5 },
  { id: "s4", text: "Smart App", type: "smart",   col: 1, row: 5 },
  { id: "c2", text: "Чат-бот",   type: "chatbot", col: 2, row: 5 },
  { id: "s5", text: "Smart App", type: "smart",   col: 3, row: 5 },
  { id: "c3", text: "Чат-бот",   type: "chatbot", col: 4, row: 5 },
  { id: "s6", text: "Smart App", type: "smart",   col: 5, row: 5 },
];

const COL_W = 160;
const ROW_H = 110;
const NODE_W = 130;
const QUESTION_H = 52;
const RESULT_H = 40;

function getX(col: number) { return col * COL_W + COL_W / 2; }
function getY(row: number) { return row * ROW_H + ROW_H / 2; }

const edges = [
  { from: "q1", to: "s1", label: "Да" },
  { from: "q1", to: "q4", label: "Нет" },
  { from: "q2", to: "s2", label: "Да" },
  { from: "q2", to: "q5", label: "Нет" },
  { from: "q3", to: "s3", label: "Да" },
  { from: "q3", to: "q6", label: "Нет" },
  { from: "q4", to: "s4", label: "Да" },
  { from: "q4", to: "c1", label: "Нет" },
  { from: "q5", to: "c2", label: "Да" },
  { from: "q5", to: "s5", label: "Нет" },
  { from: "q6", to: "c3", label: "Да" },
  { from: "q6", to: "s6", label: "Нет" },
];

const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]));

const mobileSteps = [
  { q: "Много полей в форме (10+)?",           yes: "Smart App", no: "→ следующий" },
  { q: "Данные в реальном времени?",           yes: "Smart App", no: "Чат-бот" },
  { q: "Интерфейс сложнее переписки?",         yes: "Smart App", no: "→ следующий" },
  { q: "Нужен вопрос-ответ без сложного UI?",  yes: "Чат-бот",   no: "Smart App" },
  { q: "Нужна работа с файлами или медиа?",    yes: "Smart App", no: "→ следующий" },
  { q: "Простые действия: да/нет / кнопки?",  yes: "Чат-бот",   no: "Smart App" },
];

export default function DecisionTree() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const totalW = 6 * COL_W;
  const totalH = 6 * ROW_H;

  return (
    <section ref={ref} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center mb-20"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">Логика</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Дерево решений</h2>
          <p className="mt-4 text-white/40 text-base max-w-md">
            Идите по ветке — каждый ответ ведёт к следующему вопросу или результату
          </p>
        </motion.div>

        {/* Desktop SVG tree */}
        <div className="hidden lg:block overflow-x-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <svg width={totalW} height={totalH} viewBox={`0 0 ${totalW} ${totalH}`}
              className="mx-auto" style={{ maxWidth: "100%" }}>

              {/* Edges */}
              {edges.map((e, i) => {
                const from = nodeMap[e.from];
                const to = nodeMap[e.to];
                const x1 = getX(from.col);
                const y1 = getY(from.row) + QUESTION_H / 2;
                const x2 = getX(to.col);
                const y2 = getY(to.row) - (to.type === "question" ? QUESTION_H / 2 : RESULT_H / 2);
                const isYes = e.label === "Да";
                const color = isYes ? "#0ff4df" : "rgba(255,255,255,0.15)";
                const mx = (x1 + x2) / 2;
                const my = (y1 + y2) / 2;
                return (
                  <g key={i}>
                    <motion.line x1={x1} y1={y1} x2={x2} y2={y2}
                      stroke={color} strokeWidth={1.5}
                      strokeDasharray={isYes ? "none" : "4 4"}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.6, delay: 0.2 + i * 0.04 }}
                    />
                    <text x={mx} y={my - 4} textAnchor="middle" fontSize="10"
                      fill={isYes ? "#0ff4df" : "rgba(255,255,255,0.3)"} fontFamily="Inter, sans-serif">
                      {e.label}
                    </text>
                  </g>
                );
              })}

              {/* Nodes */}
              {nodes.map((n, i) => {
                const cx = getX(n.col);
                const cy = getY(n.row);
                const isQ = n.type === "question";
                const isSmart = n.type === "smart";
                const w = isQ ? NODE_W : 90;
                const h = isQ ? QUESTION_H : RESULT_H;
                const color = isSmart ? "#0ff4df" : n.type === "chatbot" ? "#a78bfa" : null;
                const bg = isSmart ? "rgba(15,244,223,0.12)" : n.type === "chatbot" ? "rgba(167,139,250,0.12)" : "rgba(12,18,32,0.95)";
                const border = isSmart ? "rgba(15,244,223,0.4)" : n.type === "chatbot" ? "rgba(167,139,250,0.4)" : "rgba(255,255,255,0.1)";

                return (
                  <motion.g key={n.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.35, delay: 0.1 + i * 0.05 }}
                    style={{ transformOrigin: `${cx}px ${cy}px` }}
                  >
                    <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={8}
                      fill={bg} stroke={border} strokeWidth={1} />
                    {n.text.split("\n").map((line, li) => (
                      <text key={li} x={cx} y={cy + (li - (n.text.split("\n").length - 1) / 2) * 13}
                        textAnchor="middle" dominantBaseline="middle"
                        fontSize={isQ ? "11" : "11"} fontWeight={isQ ? "500" : "700"}
                        fill={color || "rgba(255,255,255,0.7)"}
                        fontFamily="Inter, sans-serif">
                        {line}
                      </text>
                    ))}
                  </motion.g>
                );
              })}
            </svg>
          </motion.div>
        </div>

        {/* Mobile: vertical accordion */}
        <div className="lg:hidden space-y-3">
          {mobileSteps.map((step, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.07 }}
              className="rounded-xl p-4"
              style={{ background: "#0c1220", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <p className="text-white/80 font-medium text-sm mb-3">{step.q}</p>
              <div className="flex gap-2">
                <span className="flex-1 text-center text-xs py-2 rounded-lg"
                  style={{ background: "rgba(15,244,223,0.08)", border: "1px solid rgba(15,244,223,0.2)", color: "#0ff4df" }}>
                  Да → {step.yes}
                </span>
                <span className="flex-1 text-center text-xs py-2 rounded-lg"
                  style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)", color: "#a78bfa" }}>
                  Нет → {step.no}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center text-white/25 text-sm mt-10"
        >
          ⚡ Если хотя бы один критерий SmartApp подходит — выбирайте SmartApp
        </motion.p>
      </div>
    </section>
  );
}
