"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

// ─── Animation helpers ────────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const PHASES = [
  {
    step: "01",
    phase: "Draw a Card",
    icon: "🎴",
    color: "#7c3aed",
    glow: "rgba(124,58,237,0.35)",
    description:
      "On your turn, tap the Draw button to flip the top card from the deck. Cards are one of four types: Truth, Dare, Special, or Forfeit.",
  },
  {
    step: "02",
    phase: "Complete the Challenge",
    icon: "🎯",
    color: "#0891b2",
    glow: "rgba(8,145,178,0.35)",
    description:
      "Read the card aloud and decide what to do. You have three choices — each with different consequences.",
    actions: [
      {
        label: "✅ Done it!",
        desc: "Complete the Truth or Dare honestly. No lives lost.",
      },
      {
        label: "💥 Failed",
        desc: "You tried but failed or gave a bad answer. Lose 2 Lives.",
      },
      {
        label: "🚫 Decline",
        desc: "Refuse entirely. No lives lost — but remove one item of clothing immediately.",
      },
    ],
  },
  {
    step: "03",
    phase: "Special Cards",
    icon: "⭐",
    color: "#d97706",
    glow: "rgba(217,119,6,0.35)",
    description:
      "Special cards shake up the game. Some are offensive (target other players), some are defensive (protect yourself), and some affect everyone.",
    tips: [
      "⏭️ Skip — the next player loses their turn.",
      "🔄 Reverse — flip the play direction.",
      "🃏 Double Down — target a player who must draw 2 cards next turn.",
      "🛡️ Shield — goes to your hand secretly. Play it at any time to block a life loss.",
      "💀 Strip Bomb — target someone: they remove clothing OR draw a blind Dare.",
      "💡 Life Steal — steal 2 Lives from any player.",
      "🎯 Group Vote — the group votes on who does the Dare instead of you.",
      "⚡ Lightning — everyone answers the same Truth. Bravest gets +1 Life.",
    ],
  },
  {
    step: "04",
    phase: "Losing All Lives",
    icon: "💀",
    color: "#dc2626",
    glow: "rgba(220,38,38,0.35)",
    description:
      "When a player's Lives reach 0, they must strip fully — all remaining clothing off. They then draw one card from the separate Forfeit pile.",
    actions: [
      {
        label: "✅ Complete Forfeit",
        desc: `Re-enter the game with 3 Lives restored. Clothing stays off.`,
      },
      {
        label: "❌ Refuse Forfeit",
        desc: "Eliminated from the game. Sit out all remaining rounds.",
      },
    ],
  },
  {
    step: "05",
    phase: "Winning",
    icon: "🏆",
    color: "#059669",
    glow: "rgba(5,150,105,0.35)",
    description:
      "The last player remaining with Lives and/or clothing wins the game. Eliminated players who refused their Forfeit sit out — but can enjoy watching everyone else suffer.",
  },
];

const CARD_TYPES = [
  {
    type: "Truth",
    emoji: "🟥",
    color: "#ef4444",
    bg: "bg-red-50 dark:bg-red-900/10",
    border: "border-red-200 dark:border-red-900/50",
    desc: "Answer a personal question honestly out loud. The group decides if your answer was genuine — a vague or evasive answer counts as a fail.",
    count: "50 cards (25 Mild + 25 Spicy)",
  },
  {
    type: "Dare",
    emoji: "🟦",
    color: "#3b82f6",
    bg: "bg-blue-50 dark:bg-blue-900/10",
    border: "border-blue-200 dark:border-blue-900/50",
    desc: "Complete a physical or social challenge in front of the group. Mild dares are funny and social. Spicy dares are bolder — for adults who know each other well.",
    count: "50 cards (25 Mild + 25 Spicy)",
  },
  {
    type: "Special",
    emoji: "⭐",
    color: "#a855f7",
    bg: "bg-purple-50 dark:bg-purple-900/10",
    border: "border-purple-200 dark:border-purple-900/50",
    desc: "Wildcard effects that target players, reverse direction, steal lives, or force group votes. Shield cards go to your hand secretly — save them for the right moment.",
    count: "30 cards (10 types × 3 copies)",
  },
  {
    type: "Forfeit",
    emoji: "💀",
    color: "#9ca3af",
    bg: "bg-gray-50 dark:bg-gray-900/10",
    border: "border-gray-200 dark:border-gray-900/50",
    desc: "Only drawn when a player hits 0 Lives. These are bigger, bolder challenges. Complete it to re-enter the game with 3 Lives. Refuse and you're eliminated.",
    count: "15 cards (separate pile)",
  },
];

const QUICK_TIPS = [
  {
    icon: "🛡️",
    tip: "Keep your Shield secret",
    detail:
      "Nobody knows you have one until you play it. The perfect moment is when you're about to lose 2 lives from a fail.",
  },
  {
    icon: "🎯",
    tip: "Decline strategically",
    detail:
      "Declining costs clothing but not Lives. If you're already low on Lives, sometimes it's smarter to take the clothing hit.",
  },
  {
    icon: "💡",
    tip: "Life Steal timing matters",
    detail:
      "Wait until a player is strong (high lives) to steal from them — maximise the 2 lives you take.",
  },
  {
    icon: "⚡",
    tip: "Lightning helps everyone equally",
    detail:
      "The fastest or bravest to complete the group Truth gets +1 Life. Use it when you need a boost.",
  },
  {
    icon: "🚫",
    tip: "Forfeit is not the end",
    detail:
      "Completing your Forfeit lets you re-enter with 3 Lives. It's worth doing — you can still win from here.",
  },
  {
    icon: "🌶️",
    tip: "Choose your deck mode wisely",
    detail:
      "Mild for mixed groups. Spicy for adults who know each other well. Mixed for the full experience.",
  },
];

const CLOTHING_PIECES = [
  { piece: "Right Shoe", icon: "👟" },
  { piece: "Left Shoe", icon: "👟" },
  { piece: "Right Sock", icon: "🧦" },
  { piece: "Left Sock", icon: "🧦" },
  { piece: "Trousers", icon: "👖" },
  { piece: "Top", icon: "👔" },
  { piece: "Underwear", icon: "👙" },
];

const CONSEQUENCE_TABLE = [
  {
    situation: "Complete the challenge",
    result: "Nothing — keep all your Lives",
    color: "#059669",
    bg: "bg-emerald-50 dark:bg-emerald-900/10",
    border: "border-emerald-200 dark:border-emerald-900/50",
  },
  {
    situation: "Fail / bad answer",
    result: "Lose 2 Lives",
    color: "#d97706",
    bg: "bg-amber-50 dark:bg-amber-900/10",
    border: "border-amber-200 dark:border-amber-900/50",
  },
  {
    situation: "Decline entirely",
    result: "Remove 1 item of clothing",
    color: "#7c3aed",
    bg: "bg-purple-50 dark:bg-purple-900/10",
    border: "border-purple-200 dark:border-purple-900/50",
  },
  {
    situation: "Reach 0 Lives",
    result: "Strip fully + draw Forfeit card",
    color: "#dc2626",
    bg: "bg-red-50 dark:bg-red-900/10",
    border: "border-red-200 dark:border-red-900/50",
  },
  {
    situation: "Complete Forfeit",
    result: "Re-enter with 3 Lives",
    color: "#059669",
    bg: "bg-emerald-50 dark:bg-emerald-900/10",
    border: "border-emerald-200 dark:border-emerald-900/50",
  },
  {
    situation: "Refuse Forfeit",
    result: "Eliminated from the game",
    color: "#6b7280",
    bg: "bg-gray-50 dark:bg-gray-900/10",
    border: "border-gray-200 dark:border-gray-900/50",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function RulesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 pb-20">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <motion.div
        className="text-center pt-8 pb-12"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={0}
      >
        <motion.div
          className="text-7xl mb-4 inline-block"
          animate={{ rotate: [0, -8, 8, -4, 0] }}
          transition={{
            duration: 2,
            delay: 0.8,
            repeat: Infinity,
            repeatDelay: 4,
          }}
        >
          🎴
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-black text-black dark:text-white tracking-tight mb-3">
          How to Play
        </h1>
        <p className="text-lg text-gray-500 dark:text-purple-300 max-w-xl mx-auto">
          Stripped Down — Truth or Dare with a lives system, special cards, and
          forfeits. Simple to learn, chaotic to play.
        </p>

        <motion.div
          className="mt-6 flex justify-center gap-3 flex-wrap"
          variants={fadeUp}
          custom={1}
        >
          <Link href="/local">
            <Button className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-5 text-base shadow-lg">
              <Play className="h-4 w-4 mr-2" /> Play Locally
            </Button>
          </Link>
          <Link href="/lobby">
            <Button
              variant="outline"
              className="border-purple-500 text-purple-600 dark:text-purple-400 px-8 py-5 text-base"
            >
              Join Online Game
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* ── The Basics ───────────────────────────────────────────────────── */}
      <motion.section
        className="mb-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={0}
      >
        <SectionLabel>The Basics</SectionLabel>
        <div className="grid sm:grid-cols-3 gap-4 mt-4">
          {[
            {
              icon: "❤️",
              label: "10 Lives each",
              desc: "Fail challenges and lose Lives. Hit 0 and you must strip and draw a Forfeit.",
            },
            {
              icon: "🎴",
              label: "Draw a card",
              desc: "Truth, Dare, Special, or Forfeit. Complete it, fail it, or decline — each has consequences.",
            },
            {
              icon: "🏆",
              label: "Last one standing",
              desc: "The last player with Lives remaining wins. Eliminated players sit out after refusing their Forfeit.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="p-5 rounded-2xl border border-gray-200 dark:border-purple-800 bg-white dark:bg-purple-950/40 text-center shadow-sm"
            >
              <div className="text-4xl mb-2">{item.icon}</div>
              <div className="font-bold text-black dark:text-white text-sm mb-1">
                {item.label}
              </div>
              <div className="text-xs text-gray-500 dark:text-purple-400">
                {item.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── Consequence Table ─────────────────────────────────────────────── */}
      <motion.section
        className="mb-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={0}
      >
        <SectionLabel>Consequences at a Glance</SectionLabel>
        <p className="text-sm text-gray-500 dark:text-purple-400 mt-1 mb-4">
          Every outcome is decided instantly — no negotiating.
        </p>
        <div className="rounded-2xl border border-gray-200 dark:border-purple-800 overflow-hidden shadow-sm">
          {CONSEQUENCE_TABLE.map((row, i) => (
            <motion.div
              key={i}
              custom={i * 0.2}
              variants={fadeUp}
              className={`flex items-center gap-4 px-4 py-3 border-b border-gray-100 dark:border-purple-900/50 last:border-0 ${row.bg} ${row.border}`}
            >
              <div className="flex-1 min-w-0">
                <span className="font-bold text-sm text-black dark:text-white">
                  {row.situation}
                </span>
              </div>
              <div className="flex-1 min-w-0 text-right">
                <span
                  className="text-sm font-semibold"
                  style={{ color: row.color }}
                >
                  {row.result}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── Card Types ───────────────────────────────────────────────────── */}
      <motion.section
        className="mb-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={0}
      >
        <SectionLabel>The Four Card Types</SectionLabel>
        <p className="text-sm text-gray-500 dark:text-purple-400 mt-1 mb-4">
          Truth, Dare, Special, and Forfeit cards are shuffled into one main
          deck. Forfeits sit in a separate pile.
        </p>
        <div className="space-y-3">
          {CARD_TYPES.map((card, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className={`flex items-start gap-4 p-4 rounded-2xl border ${card.bg} ${card.border}`}
            >
              <div className="text-3xl flex-shrink-0">{card.emoji}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span
                    className="font-black text-sm"
                    style={{ color: card.color }}
                  >
                    {card.type}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/60 dark:bg-black/20 text-gray-500 dark:text-gray-400">
                    {card.count}
                  </span>
                </div>
                <p className="text-xs text-gray-600 dark:text-purple-300 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── Phase-by-phase ───────────────────────────────────────────────── */}
      <motion.section
        className="mb-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={0}
      >
        <SectionLabel>Turn by Turn</SectionLabel>
        <p className="text-sm text-gray-500 dark:text-purple-400 mt-1 mb-6">
          Each turn follows the same flow. Learn it once, play forever.
        </p>

        <div className="space-y-4">
          {PHASES.map((phase, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="relative rounded-2xl border border-gray-200 dark:border-purple-800 bg-white dark:bg-purple-950/40 overflow-hidden shadow-sm"
            >
              {/* Left accent bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                style={{ background: phase.color }}
              />

              <div className="pl-5 pr-5 py-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 flex flex-col items-center gap-1">
                    <motion.div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg"
                      style={{
                        background: phase.glow,
                        border: `1px solid ${phase.color}40`,
                      }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {phase.icon}
                    </motion.div>
                    <span className="text-[10px] font-black text-gray-300 dark:text-purple-700 tracking-widest">
                      {phase.step}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-black text-black dark:text-white text-lg mb-1">
                      {phase.phase}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-purple-300 leading-relaxed">
                      {phase.description}
                    </p>

                    {phase.actions && (
                      <div className="grid sm:grid-cols-2 gap-2 mt-3">
                        {phase.actions.map((a, j) => (
                          <div
                            key={j}
                            className="flex items-start gap-2 p-2.5 rounded-xl bg-gray-50 dark:bg-purple-900/30 border border-gray-100 dark:border-purple-800"
                          >
                            <span className="font-bold text-xs text-black dark:text-white whitespace-nowrap">
                              {a.label}
                            </span>
                            <span className="text-[11px] text-gray-500 dark:text-purple-400 leading-snug">
                              {a.desc}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {phase.tips && (
                      <ul className="mt-3 space-y-1.5">
                        {phase.tips.map((tip, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-sm text-gray-600 dark:text-purple-300"
                          >
                            <span className="mt-0.5 flex-shrink-0">▸</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── Clothing Pieces ──────────────────────────────────────────────── */}
      <motion.section
        className="mb-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={0}
      >
        <SectionLabel>Clothing Order</SectionLabel>
        <p className="text-sm text-gray-500 dark:text-purple-400 mt-1 mb-4">
          When declining a challenge, remove items in this order. Accessories
          don&apos;t count unless agreed at the start.
        </p>
        <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-purple-800 bg-white dark:bg-purple-950/40 p-6">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            {CLOTHING_PIECES.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                className="flex flex-col items-center gap-1 flex-1 min-w-[48px]"
              >
                <motion.div
                  className="text-3xl"
                  whileHover={{ scale: 1.3, rotate: -10 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {item.icon}
                </motion.div>
                <span className="text-[10px] text-gray-500 dark:text-purple-400 text-center leading-tight">
                  {item.piece}
                </span>
                <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/60 border border-purple-300 dark:border-purple-700 flex items-center justify-center text-[10px] font-black text-purple-700 dark:text-purple-300">
                  {i + 1}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-amber-500 to-red-500 opacity-60 rounded-b-2xl" />
        </div>
      </motion.section>

      {/* ── Pro Tips ─────────────────────────────────────────────────────── */}
      <motion.section
        className="mb-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={0}
      >
        <SectionLabel>Pro Tips</SectionLabel>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          {QUICK_TIPS.map((tip, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="flex items-start gap-3 p-4 rounded-2xl border border-gray-200 dark:border-purple-800 bg-white dark:bg-purple-950/40 shadow-sm"
            >
              <span className="text-2xl flex-shrink-0">{tip.icon}</span>
              <div>
                <div className="font-bold text-black dark:text-white text-sm mb-0.5">
                  {tip.tip}
                </div>
                <div className="text-xs text-gray-500 dark:text-purple-400 leading-relaxed">
                  {tip.detail}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── Game Modes ───────────────────────────────────────────────────── */}
      <motion.section
        className="mb-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={0}
      >
        <SectionLabel>Game Modes</SectionLabel>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <div className="p-5 rounded-2xl border border-purple-200 dark:border-purple-800 bg-white dark:bg-purple-950/40 shadow-sm">
            <div className="text-3xl mb-2">🌍</div>
            <h3 className="font-black text-black dark:text-white mb-2">
              Online Multiplayer
            </h3>
            <p className="text-sm text-gray-500 dark:text-purple-400 leading-relaxed mb-3">
              Play with friends over the internet. Create a private room, pick
              your deck mode, and share the link. Up to 8 players.
            </p>
            <Link href="/lobby">
              <Button className="w-full bg-purple-600 hover:bg-purple-500 text-white">
                Enter Lobby
              </Button>
            </Link>
          </div>
          <div className="p-5 rounded-2xl border border-purple-200 dark:border-purple-800 bg-white dark:bg-purple-950/40 shadow-sm">
            <div className="text-3xl mb-2">🏠</div>
            <h3 className="font-black text-black dark:text-white mb-2">
              Pass-and-Play Local
            </h3>
            <p className="text-sm text-gray-500 dark:text-purple-400 leading-relaxed mb-3">
              2–6 players sharing one device. Pass it around between turns. A
              handoff screen keeps things private. Perfect for parties.
            </p>
            <Link href="/local">
              <Button className="w-full bg-purple-600 hover:bg-purple-500 text-white">
                Play Locally
              </Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* ── Final CTA ────────────────────────────────────────────────────── */}
      <motion.div
        className="text-center py-10 px-6 rounded-3xl border border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-950/60 dark:to-violet-950/40"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        custom={0}
      >
        <div className="text-5xl mb-3">🎴</div>
        <h2 className="text-2xl font-black text-black dark:text-white mb-2">
          Ready to Play?
        </h2>
        <p className="text-gray-500 dark:text-purple-300 text-sm mb-5">
          You know the rules. Now go lose your clothes — or better yet, keep
          them.
        </p>
        <div className="flex justify-center gap-3 flex-wrap">
          <Link href="/local">
            <Button className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-5 text-base shadow-lg">
              <Play className="h-4 w-4 mr-2" /> Play Now
            </Button>
          </Link>
          <Link href="/lobby">
            <Button
              variant="outline"
              className="border-purple-500 text-purple-600 dark:text-purple-400 px-8 py-5 text-base"
            >
              Browse Lobby
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <h2 className="text-xl font-black text-black dark:text-white tracking-tight">
        {children}
      </h2>
      <div className="flex-1 h-px bg-gradient-to-r from-purple-300 dark:from-purple-700 to-transparent" />
    </div>
  );
}
