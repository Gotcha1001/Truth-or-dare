"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useSoundManager } from "@/hooks/useSoundManager";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Play,
  Eye,
  EyeOff,
  RotateCcw,
  Heart,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBackground } from "../context/BackgroundContext";
import { buildDeck, buildForfeitDeck } from "@/convex/cards";
import type { GameCard } from "@/convex/cards";

// ─── Config ───────────────────────────────────────────────────────────────────
const STARTING_LIVES = 10;
const STARTING_CLOTHING = 7;
const FAIL_COST = 2;
const FORFEIT_RESTORE = 3;
const CLOTHING_EMOJI = ["👟", "👟", "🧦", "🧦", "👖", "👔", "👙"];

// ─── Types ────────────────────────────────────────────────────────────────────
type GameStatus = "setup" | "handoff" | "playing" | "roundResult" | "gameOver";
type DeckMode = "mild" | "spicy" | "mixed";

interface LocalPlayer {
  id: number;
  name: string;
  lives: number;
  clothing: number;
  isEliminated: boolean;
  heldShield: boolean;
}

interface RoundResult {
  playerId: number;
  card: GameCard;
  outcome:
    | "complete"
    | "fail"
    | "decline"
    | "forfeit_complete"
    | "forfeit_refuse"
    | null;
}

interface LocalGameState {
  players: LocalPlayer[];
  deck: GameCard[];
  forfeitDeck: GameCard[];
  currentPlayerIndex: number;
  roundNumber: number;
  deckMode: DeckMode;
  currentCard: GameCard | null;
  phase: "draw" | "challenge" | "forfeit_draw" | "forfeit_challenge";
  lastAction: string;
  roundResult: RoundResult | null;
}

// ─── Module-level helpers (no hooks, safe to call anywhere) ──────────────────
function getNextActiveIndex(players: LocalPlayer[], current: number): number {
  const n = players.length;
  let next = (current + 1) % n;
  let tries = 0;
  while (players[next].isEliminated && tries < n) {
    next = (next + 1) % n;
    tries++;
  }
  return next;
}

function buildActionMsg(
  name: string,
  outcome: "complete" | "fail" | "decline",
): string {
  if (outcome === "complete") return `✅ ${name} completed the challenge!`;
  if (outcome === "fail") return `💥 ${name} failed! -${FAIL_COST} lives`;
  return `🚫 ${name} declined — clothing removed`;
}

// ─── Small UI helpers ─────────────────────────────────────────────────────────
function LivesBar({ lives, max }: { lives: number; max: number }) {
  const pct = (lives / max) * 100;
  const color = pct > 60 ? "#22c55e" : pct > 30 ? "#f59e0b" : "#ef4444";
  return (
    <div className="flex items-center gap-1.5">
      <Heart size={10} style={{ color }} />
      <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 200 }}
        />
      </div>
      <span className="text-[10px] font-bold" style={{ color }}>
        {lives}
      </span>
    </div>
  );
}

function ClothingBar({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {CLOTHING_EMOJI.map((e, i) => (
        <span
          key={i}
          style={{ opacity: i < count ? 1 : 0.15, fontSize: "0.65rem" }}
        >
          {e}
        </span>
      ))}
    </div>
  );
}

const CARD_STYLES = {
  truth: {
    bg: "from-red-900/80 to-red-800/60",
    border: "border-red-500/60",
    accent: "#ef4444",
    label: "TRUTH",
  },
  dare: {
    bg: "from-blue-900/80 to-blue-800/60",
    border: "border-blue-500/60",
    accent: "#3b82f6",
    label: "DARE",
  },
  special: {
    bg: "from-purple-900/80 to-purple-800/60",
    border: "border-purple-500/60",
    accent: "#a855f7",
    label: "SPECIAL",
  },
  forfeit: {
    bg: "from-gray-900/80 to-gray-800/60",
    border: "border-gray-400/60",
    accent: "#9ca3af",
    label: "FORFEIT",
  },
};

// ─── Setup Screen ─────────────────────────────────────────────────────────────
function SetupScreen({
  onStart,
}: {
  onStart: (names: string[], mode: DeckMode) => void;
}) {
  const [count, setCount] = useState(2);
  const [names, setNames] = useState([
    "Player 1",
    "Player 2",
    "Player 3",
    "Player 4",
    "Player 5",
    "Player 6",
  ]);
  const [mode, setMode] = useState<DeckMode>("mixed");

  const MODES: {
    value: DeckMode;
    emoji: string;
    label: string;
    desc: string;
  }[] = [
    { value: "mild", emoji: "😊", label: "Mild", desc: "Safe for all" },
    { value: "mixed", emoji: "🎲", label: "Mixed", desc: "Best of both" },
    { value: "spicy", emoji: "🌶️", label: "Spicy", desc: "18+ only" },
  ];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden bg-white dark:bg-purple-950 py-12">
      <div className="hidden dark:block absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[-250px] left-[-250px] w-[700px] h-[700px] rounded-full bg-purple-900 opacity-40"
          animate={{ scale: [1, 1.3, 1], x: [0, 120, 0], y: [0, -80, 0] }}
          transition={{ duration: 25, repeat: Infinity, repeatType: "mirror" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mb-6"
      >
        <div className="text-6xl mb-3">🎴</div>
        <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white tracking-tight">
          Stripped Down
        </h1>
        <p className="mt-2 text-gray-500 dark:text-purple-300">
          Pass &amp; Play · Truth or Dare · Lives system
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-md p-6 rounded-2xl border border-purple-200 dark:border-purple-800 bg-white dark:bg-purple-950/40 shadow-xl relative z-10"
      >
        {/* Player count */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 dark:text-purple-200 mb-3">
            <Users className="inline h-4 w-4 mr-1" /> Number of Players
          </label>
          <div className="flex gap-2">
            {[2, 3, 4, 5, 6].map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={`flex-1 py-3 rounded-xl font-bold text-lg transition-all ${
                  count === n
                    ? "bg-purple-600 text-white shadow-lg"
                    : "bg-gray-100 dark:bg-purple-900/30 text-gray-600 dark:text-purple-300 hover:bg-purple-100"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Deck mode */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 dark:text-purple-200 mb-3">
            Deck Mode
          </label>
          <div className="flex gap-2">
            {MODES.map((m) => (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all flex flex-col items-center gap-0.5 ${
                  mode === m.value
                    ? "bg-purple-600 text-white shadow-lg"
                    : "bg-gray-100 dark:bg-purple-900/30 text-gray-600 dark:text-purple-300 hover:bg-purple-100"
                }`}
              >
                <span>{m.emoji}</span>
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Player names */}
        <div className="space-y-2 mb-5">
          <label className="block text-sm font-semibold text-gray-700 dark:text-purple-200 mb-1">
            Player Names
          </label>
          {Array.from({ length: count }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {i + 1}
                </div>
                <input
                  type="text"
                  value={names[i]}
                  onChange={(e) => {
                    const n = [...names];
                    n[i] = e.target.value;
                    setNames(n);
                  }}
                  placeholder={`Player ${i + 1}`}
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none bg-gray-50 dark:bg-purple-900/30 border border-gray-200 dark:border-purple-700 text-black dark:text-white placeholder:text-gray-400"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rule reminder */}
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 mb-5 text-left">
          <p className="text-xs text-amber-700 dark:text-amber-300 font-semibold">
            🎴 Draw a card each turn. Complete = keep lives. Fail = -2 lives.
            Decline = remove clothing. Hit 0 lives = strip + draw Forfeit. Last
            player standing wins!
          </p>
        </div>

        <Button
          className="w-full py-6 text-lg bg-purple-600 hover:bg-purple-500 text-white shadow-lg"
          onClick={() => onStart(names.slice(0, count), mode)}
        >
          <Play className="h-5 w-5 mr-2" /> Start Game
        </Button>
      </motion.div>
    </main>
  );
}

// ─── Handoff Screen ───────────────────────────────────────────────────────────
function HandoffScreen({
  player,
  onReveal,
}: {
  player: LocalPlayer;
  onReveal: () => void;
}) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #1a0a3e 0%, #0d0621 50%, #050312 100%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-sm w-full"
      >
        <motion.div
          className="w-24 h-24 rounded-3xl bg-purple-700 flex items-center justify-center mx-auto mb-4 shadow-2xl"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <EyeOff className="h-10 w-10 text-white" />
        </motion.div>
        <h2 className="text-3xl font-black text-white mb-2">
          Pass the Device!
        </h2>
        <p className="text-purple-300 mb-1">Hand it to</p>
        <p className="text-3xl font-black text-white mt-1 px-4 break-words">
          {player.name}
        </p>
        <div className="flex flex-col items-center gap-2 mt-4 mb-2">
          <LivesBar lives={player.lives} max={STARTING_LIVES} />
          <ClothingBar count={player.clothing} />
          {player.heldShield && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-900/40 border border-emerald-500/30 text-emerald-300">
              🛡️ Shield held
            </span>
          )}
        </div>
        <p className="text-purple-400 text-sm mb-6 mt-3">
          Make sure nobody else is watching before you draw!
        </p>
        <Button
          className="w-full py-5 text-lg bg-purple-600 hover:bg-purple-500 text-white shadow-lg"
          onClick={onReveal}
        >
          <Eye className="h-5 w-5 mr-2" /> It&apos;s My Turn
        </Button>
      </motion.div>
    </div>
  );
}

// ─── Playing Screen ───────────────────────────────────────────────────────────
function PlayingScreen({
  gs,
  player,
  onDraw,
  onOutcome,
  onPlayShield,
  onDrawForfeit,
  onForfeitOutcome,
}: {
  gs: LocalGameState;
  player: LocalPlayer;
  onDraw: () => void;
  onOutcome: (outcome: "complete" | "fail" | "decline") => void;
  onPlayShield: () => void;
  onDrawForfeit: () => void;
  onForfeitOutcome: (outcome: "forfeit_complete" | "forfeit_refuse") => void;
}) {
  const { selected: bg } = useBackground();
  const card = gs.currentCard;
  const cardStyle = card ? CARD_STYLES[card.type] : null;
  const opponents = gs.players.filter(
    (p) => p.id !== player.id && !p.isEliminated,
  );

  return (
    <div
      className="min-h-screen flex flex-col overflow-hidden relative"
      style={
        !bg.src
          ? {
              background:
                "radial-gradient(ellipse at 30% 20%, #1a0a3e 0%, #0d0621 50%, #050312 100%)",
            }
          : undefined
      }
    >
      {bg.src && (
        <div
          className="fixed inset-0"
          style={{
            backgroundImage: `url(${bg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
          }}
        />
      )}
      {bg.overlay && (
        <div
          className="absolute inset-0"
          style={{ background: bg.overlay, zIndex: 0 }}
        />
      )}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
          zIndex: 0,
        }}
      />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <span className="text-sm font-bold text-white">🎴 Stripped Down</span>
        <span className="text-[10px] text-white/40 uppercase tracking-widest">
          Round {gs.roundNumber} · {gs.deckMode.toUpperCase()}
        </span>
      </header>

      <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
        {/* Opponents strip */}
        {opponents.length > 0 && (
          <div className="flex justify-center gap-3 pt-3 pb-1 px-4 flex-wrap">
            {opponents.map((opp) => (
              <div
                key={opp.id}
                className="flex flex-col items-center gap-1 p-2 rounded-xl border border-white/10 bg-black/25 backdrop-blur-sm"
              >
                <span className="text-xs text-white/70 font-semibold">
                  {opp.name}
                </span>
                <LivesBar lives={opp.lives} max={STARTING_LIVES} />
                <ClothingBar count={opp.clothing} />
              </div>
            ))}
          </div>
        )}

        {/* Last action ticker */}
        <AnimatePresence mode="wait">
          <motion.div
            key={gs.lastAction}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="text-xs text-center px-4 py-2 mx-4 mt-2 rounded-xl border border-white/10 bg-black/25 backdrop-blur-sm text-white/60 truncate"
          >
            {gs.lastAction}
          </motion.div>
        </AnimatePresence>

        <div className="flex-1" />

        {/* Card display */}
        <AnimatePresence mode="wait">
          {card && cardStyle && (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`mx-4 mb-4 p-5 rounded-3xl border-2 bg-gradient-to-br ${cardStyle.bg} ${cardStyle.border}`}
              style={{ boxShadow: `0 0 40px ${cardStyle.accent}40` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{
                    background: `${cardStyle.accent}30`,
                    color: cardStyle.accent,
                    border: `1px solid ${cardStyle.accent}50`,
                  }}
                >
                  {card.emoji} {cardStyle.label}
                  {card.category && ` · ${card.category.toUpperCase()}`}
                </span>
                {card.type === "forfeit" && (
                  <span className="text-[10px] text-red-400/80">
                    Complete or be eliminated!
                  </span>
                )}
              </div>
              <p className="text-white font-semibold text-base leading-relaxed mb-4">
                {card.text}
              </p>

              {/* Outcome buttons */}
              {gs.phase === "challenge" && (
                <div className="flex gap-2 flex-wrap">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onOutcome("complete")}
                    className="flex-1 py-3 rounded-2xl bg-emerald-900/60 border border-emerald-500/40 text-emerald-200 font-bold text-sm hover:bg-emerald-900/80 transition-all"
                  >
                    ✅ Done it!
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onOutcome("fail")}
                    className="flex-1 py-3 rounded-2xl bg-orange-900/60 border border-orange-500/40 text-orange-200 font-bold text-sm hover:bg-orange-900/80 transition-all"
                  >
                    💥 Failed (-{FAIL_COST} lives)
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onOutcome("decline")}
                    className="w-full py-2.5 rounded-2xl bg-purple-900/60 border border-purple-500/40 text-purple-200 font-semibold text-sm hover:bg-purple-900/80 transition-all"
                  >
                    🚫 Decline (remove clothing)
                  </motion.button>
                </div>
              )}

              {/* Forfeit outcome buttons */}
              {gs.phase === "forfeit_challenge" && (
                <div className="flex gap-2">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onForfeitOutcome("forfeit_complete")}
                    className="flex-1 py-3 rounded-2xl bg-emerald-900/60 border border-emerald-500/40 text-emerald-200 font-bold text-sm hover:bg-emerald-900/80 transition-all"
                  >
                    ✅ Done! (+{FORFEIT_RESTORE} lives)
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onForfeitOutcome("forfeit_refuse")}
                    className="flex-1 py-3 rounded-2xl bg-red-900/60 border border-red-500/40 text-red-200 font-bold text-sm hover:bg-red-900/80 transition-all"
                  >
                    ❌ Refuse (Out)
                  </motion.button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Forfeit draw prompt */}
        {gs.phase === "forfeit_draw" && !card && (
          <div className="mx-4 mb-4 p-5 rounded-3xl border-2 border-gray-500/60 bg-gradient-to-br from-gray-900/80 to-gray-800/60 text-center">
            <p className="text-white font-semibold mb-2">
              💀 {player.name} hit 0 Lives!
            </p>
            <p className="text-white/50 text-xs mb-4">
              Strip fully, then draw a Forfeit card. Complete it to re-enter
              with {FORFEIT_RESTORE} lives.
            </p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onDrawForfeit}
              className="w-full py-4 rounded-2xl bg-gray-700/80 border border-gray-500/40 text-white font-bold text-base hover:bg-gray-600/80 transition-all"
            >
              💀 Draw Forfeit Card
            </motion.button>
          </div>
        )}

        {/* My panel */}
        <div
          className="relative border-t border-white/10 bg-black/40 backdrop-blur-md px-4 pt-3 pb-4"
          style={{ boxShadow: "0 -8px 32px rgba(0,0,0,0.5)" }}
        >
          {/* Turn indicator */}
          {gs.phase === "draw" && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-2xl border text-sm font-bold mb-2"
              style={{
                background: "rgba(168,85,247,0.2)",
                borderColor: "#a855f7",
                color: "#d8b4fe",
                boxShadow: "0 0 24px rgba(168,85,247,0.4)",
              }}
            >
              <motion.span
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              >
                🎴
              </motion.span>
              {player.name}&apos;s turn — draw a card!
            </motion.div>
          )}

          {/* My stats row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/35">
                {player.name}
              </span>
              <LivesBar lives={player.lives} max={STARTING_LIVES} />
              <ClothingBar count={player.clothing} />
            </div>
            <div className="flex items-center gap-2">
              {/* Shield button */}
              {player.heldShield && (
                <motion.button
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  onClick={onPlayShield}
                  className="flex items-center gap-1 text-[10px] px-2 py-1.5 rounded-xl border border-emerald-500/40 bg-emerald-900/40 text-emerald-300"
                >
                  <Shield size={11} /> Play Shield
                </motion.button>
              )}
              {/* Draw button */}
              {gs.phase === "draw" && (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={onDraw}
                  className="px-6 py-3 rounded-2xl font-black text-base transition-all"
                  style={{
                    background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                    boxShadow: "0 0 30px rgba(168,85,247,0.5)",
                    color: "white",
                  }}
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(168,85,247,0.4)",
                      "0 0 40px rgba(168,85,247,0.7)",
                      "0 0 20px rgba(168,85,247,0.4)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🎴 Draw
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Round Result Screen ──────────────────────────────────────────────────────
function RoundResultScreen({
  gs,
  result,
  onContinue,
}: {
  gs: LocalGameState;
  result: RoundResult;
  onContinue: () => void;
}) {
  const player = gs.players.find((p) => p.id === result.playerId)!;
  const outcomeEmoji =
    result.outcome === "complete"
      ? "✅"
      : result.outcome === "fail"
        ? "💥"
        : result.outcome === "decline"
          ? "🚫"
          : result.outcome === "forfeit_complete"
            ? "🎉"
            : result.outcome === "forfeit_refuse"
              ? "❌"
              : "🎴";

  const outcomeText =
    result.outcome === "complete"
      ? `${player.name} completed the challenge!`
      : result.outcome === "fail"
        ? `${player.name} failed! -${FAIL_COST} lives`
        : result.outcome === "decline"
          ? `${player.name} declined — clothing removed`
          : result.outcome === "forfeit_complete"
            ? `${player.name} completed the forfeit! +${FORFEIT_RESTORE} lives`
            : result.outcome === "forfeit_refuse"
              ? `${player.name} refused the forfeit — ELIMINATED`
              : "";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-indigo-950 px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="w-full max-w-md text-center"
      >
        <motion.div
          className="text-6xl mb-4"
          animate={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {outcomeEmoji}
        </motion.div>

        <h1 className="text-2xl font-black text-white mb-1">{outcomeText}</h1>
        <p className="text-white/40 text-xs mb-5">Round {gs.roundNumber}</p>

        {/* Card that was drawn */}
        {result.card && (
          <div
            className={`mx-auto max-w-xs p-4 rounded-2xl border-2 bg-gradient-to-br mb-5 ${CARD_STYLES[result.card.type].bg} ${CARD_STYLES[result.card.type].border}`}
          >
            <p className="text-white/60 text-[10px] uppercase tracking-wider mb-1">
              {result.card.emoji} {result.card.type.toUpperCase()}
            </p>
            <p className="text-white text-sm font-semibold leading-relaxed">
              {result.card.text}
            </p>
          </div>
        )}

        {/* Standings */}
        <div className="p-4 rounded-2xl border border-purple-800 bg-purple-950/40 mb-5 text-left">
          <div className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-3">
            Standings
          </div>
          <div className="space-y-2">
            {[...gs.players]
              .sort((a, b) => b.lives - a.lives)
              .map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={
                        p.isEliminated
                          ? "text-red-400/60 line-through"
                          : p.id === result.playerId
                            ? "text-white font-semibold"
                            : "text-white/65"
                      }
                    >
                      {p.isEliminated ? "❌ " : ""}
                      {p.name}
                    </span>
                    {p.heldShield && (
                      <span className="text-[9px] text-emerald-400">🛡️</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <LivesBar lives={p.lives} max={STARTING_LIVES} />
                    <ClothingBar count={p.clothing} />
                  </div>
                </div>
              ))}
          </div>
        </div>

        <Button
          className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-5 text-base"
          onClick={onContinue}
        >
          <RotateCcw size={15} className="mr-2" /> Next Turn
        </Button>
      </motion.div>
    </div>
  );
}

// ─── Game Over Screen ─────────────────────────────────────────────────────────
function GameOverScreen({
  winner,
  all,
  onRestart,
}: {
  winner: LocalPlayer;
  all: LocalPlayer[];
  onRestart: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-indigo-950 px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <div className="text-7xl mb-4">🏆</div>
        <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
          {winner.name} Wins!
        </h1>
        <p className="text-purple-300 mb-6">
          Last player standing with lives remaining 🎴
        </p>
        <div className="p-4 rounded-2xl border border-purple-800 bg-purple-950/40 mb-6 text-left max-w-xs mx-auto">
          {[...all]
            .sort((a, b) => b.lives - a.lives)
            .map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between text-sm py-1.5 border-b border-white/5 last:border-0"
              >
                <span
                  className={
                    p.id === winner.id
                      ? "text-amber-300 font-semibold"
                      : "text-white/60"
                  }
                >
                  {p.id === winner.id ? "🏆 " : p.isEliminated ? "❌ " : ""}
                  {p.name}
                </span>
                <div className="flex items-center gap-2">
                  <LivesBar lives={p.lives} max={STARTING_LIVES} />
                </div>
              </div>
            ))}
        </div>
        <Button
          className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-5 text-base"
          onClick={onRestart}
        >
          New Game
        </Button>
      </motion.div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function LocalPlayPage() {
  const [status, setStatus] = useState<GameStatus>("setup");
  const [gs, setGs] = useState<LocalGameState | null>(null);
  const { play } = useSoundManager();

  // ── Init game ──────────────────────────────────────────────────────────────
  const initGame = useCallback(
    (names: string[], mode: DeckMode) => {
      const players: LocalPlayer[] = names.map((name, id) => ({
        id,
        name,
        lives: STARTING_LIVES,
        clothing: STARTING_CLOTHING,
        isEliminated: false,
        heldShield: false,
      }));
      play("gameStart");
      setGs({
        players,
        deck: buildDeck(mode),
        forfeitDeck: buildForfeitDeck(),
        currentPlayerIndex: 0,
        roundNumber: 1,
        deckMode: mode,
        currentCard: null,
        phase: "draw",
        lastAction: `Game started! ${players[0].name} goes first. 🎴`,
        roundResult: null,
      });
      setStatus("handoff");
    },
    [play],
  );

  // ── Draw card ──────────────────────────────────────────────────────────────
  const handleDraw = useCallback(() => {
    if (!gs) return;
    play("cardDeal");

    let deck = [...gs.deck].filter((c) => c.type !== "forfeit");
    if (deck.length === 0)
      deck = buildDeck(gs.deckMode).filter((c) => c.type !== "forfeit");

    const card = deck[deck.length - 1];
    const remaining = deck.slice(0, -1);

    // Shield goes to hand silently, advance turn
    if (card.type === "special" && card.subtype === "shield") {
      const players = gs.players.map((p, i) =>
        i === gs.currentPlayerIndex ? { ...p, heldShield: true } : p,
      );
      const nextIdx = getNextActiveIndex(players, gs.currentPlayerIndex);
      setGs({
        ...gs,
        players,
        deck: remaining,
        currentCard: null,
        phase: "draw",
        currentPlayerIndex: nextIdx,
        roundNumber: gs.roundNumber + 1,
        lastAction: `🛡️ ${players[gs.currentPlayerIndex].name} drew a SHIELD — added to hand!`,
      });
      setStatus("handoff");
      return;
    }

    setGs({
      ...gs,
      deck: remaining,
      currentCard: card,
      phase: "challenge",
      lastAction: `🎴 ${gs.players[gs.currentPlayerIndex].name} drew a card...`,
    });
  }, [gs, play]);

  // ── Resolve challenge ──────────────────────────────────────────────────────
  const handleOutcome = useCallback(
    (outcome: "complete" | "fail" | "decline") => {
      if (!gs) return;
      play(outcome === "complete" ? "win" : "lose");

      const players = gs.players.map((p, i) => {
        if (i !== gs.currentPlayerIndex) return p;
        if (outcome === "fail")
          return { ...p, lives: Math.max(0, p.lives - FAIL_COST) };
        if (outcome === "decline")
          return { ...p, clothing: Math.max(0, p.clothing - 1) };
        return p;
      });

      const current = players[gs.currentPlayerIndex];
      const roundResult: RoundResult = {
        playerId: current.id,
        card: gs.currentCard!,
        outcome,
      };

      // Hit 0 lives from fail → forfeit phase
      if (outcome === "fail" && current.lives <= 0) {
        setGs({
          ...gs,
          players,
          currentCard: null,
          phase: "forfeit_draw",
          roundResult,
          lastAction: `💀 ${current.name} hit 0 lives! Strip fully and draw a Forfeit...`,
        });
        setStatus("roundResult");
        return;
      }

      setGs({
        ...gs,
        players,
        currentCard: null,
        phase: "draw",
        roundResult,
        lastAction: buildActionMsg(current.name, outcome),
      });
      setStatus("roundResult");
    },
    [gs, play],
  );

  // ── Play Shield ────────────────────────────────────────────────────────────
  const handlePlayShield = useCallback(() => {
    if (!gs) return;
    const players = gs.players.map((p, i) =>
      i === gs.currentPlayerIndex
        ? {
            ...p,
            heldShield: false,
            lives: Math.min(STARTING_LIVES, p.lives + FAIL_COST),
          }
        : p,
    );
    setGs({
      ...gs,
      players,
      lastAction: `🛡️ ${players[gs.currentPlayerIndex].name} used their Shield — life loss blocked!`,
    });
  }, [gs]);

  // ── Draw forfeit ───────────────────────────────────────────────────────────
  const handleDrawForfeit = useCallback(() => {
    if (!gs) return;
    play("cardDeal");
    let forfeitDeck = [...gs.forfeitDeck];
    if (forfeitDeck.length === 0) forfeitDeck = buildForfeitDeck();
    const card = forfeitDeck[forfeitDeck.length - 1];
    setGs({
      ...gs,
      forfeitDeck: forfeitDeck.slice(0, -1),
      currentCard: card,
      phase: "forfeit_challenge",
    });
    setStatus("playing");
  }, [gs, play]);

  // ── Forfeit outcome ────────────────────────────────────────────────────────
  const handleForfeitOutcome = useCallback(
    (outcome: "forfeit_complete" | "forfeit_refuse") => {
      if (!gs) return;
      play(outcome === "forfeit_complete" ? "win" : "lose");

      const players = gs.players.map((p, i) => {
        if (i !== gs.currentPlayerIndex) return p;
        if (outcome === "forfeit_complete")
          return { ...p, lives: FORFEIT_RESTORE, isEliminated: false };
        return { ...p, isEliminated: true };
      });

      const current = players[gs.currentPlayerIndex];
      const roundResult: RoundResult = {
        playerId: current.id,
        card: gs.currentCard!,
        outcome,
      };
      setGs({
        ...gs,
        players,
        currentCard: null,
        phase: "draw",
        roundResult,
        lastAction:
          outcome === "forfeit_complete"
            ? `🎉 ${current.name} completed the forfeit! Re-entering with ${FORFEIT_RESTORE} lives.`
            : `❌ ${current.name} refused — eliminated!`,
      });
      setStatus("roundResult");
    },
    [gs, play],
  );

  // ── Continue after round result ────────────────────────────────────────────
  const handleContinue = useCallback(() => {
    if (!gs) return;

    const active = gs.players.filter((p) => !p.isEliminated && p.lives > 0);
    if (active.length <= 1) {
      setStatus("gameOver");
      return;
    }

    const nextIdx = getNextActiveIndex(gs.players, gs.currentPlayerIndex);
    const nextPlayer = gs.players[nextIdx];
    const phase =
      !nextPlayer.isEliminated && nextPlayer.lives <= 0
        ? "forfeit_draw"
        : "draw";

    setGs({
      ...gs,
      currentPlayerIndex: nextIdx,
      roundNumber: gs.roundNumber + 1,
      currentCard: null,
      roundResult: null,
      phase,
    });
    setStatus("handoff");
  }, [gs]);

  // ── Render ─────────────────────────────────────────────────────────────────
  if (status === "setup") return <SetupScreen onStart={initGame} />;
  if (!gs) return null;

  const activePlayers = gs.players.filter((p) => !p.isEliminated);
  const winner =
    activePlayers.length === 1
      ? activePlayers[0]
      : gs.players.reduce((a, b) => (a.lives > b.lives ? a : b));

  if (status === "gameOver") {
    return (
      <GameOverScreen
        winner={winner}
        all={gs.players}
        onRestart={() => {
          setGs(null);
          setStatus("setup");
        }}
      />
    );
  }

  const currentPlayer = gs.players[gs.currentPlayerIndex];

  if (status === "roundResult" && gs.roundResult) {
    if (gs.phase === "forfeit_draw") {
      return (
        <PlayingScreen
          gs={gs}
          player={currentPlayer}
          onDraw={handleDraw}
          onOutcome={handleOutcome}
          onPlayShield={handlePlayShield}
          onDrawForfeit={handleDrawForfeit}
          onForfeitOutcome={handleForfeitOutcome}
        />
      );
    }
    return (
      <RoundResultScreen
        gs={gs}
        result={gs.roundResult}
        onContinue={handleContinue}
      />
    );
  }

  if (status === "handoff") {
    return (
      <HandoffScreen
        player={currentPlayer}
        onReveal={() => {
          play("yourTurn");
          setStatus("playing");
        }}
      />
    );
  }

  return (
    <PlayingScreen
      gs={gs}
      player={currentPlayer}
      onDraw={handleDraw}
      onOutcome={handleOutcome}
      onPlayShield={handlePlayShield}
      onDrawForfeit={handleDrawForfeit}
      onForfeitOutcome={handleForfeitOutcome}
    />
  );
}
