"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { SignInButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// ─── Feature cards ────────────────────────────────────────────────────────────
const FEATURES = [
  {
    title: "Real-Time Multiplayer",
    description:
      "Play live Truth or Dare with friends anywhere in the world. Instant updates, private rooms, and up to 8 players per game.",
    icon: "🌍",
  },
  {
    title: "Lives & Forfeits",
    description:
      "Start with 10 Lives. Fail challenges and lose them. Hit 0 and you strip fully before drawing a Forfeit card. Last one standing wins.",
    icon: "❤️",
  },
  {
    title: "Special Cards",
    description:
      "Skip, Reverse, Life Steal, Strip Bomb, Shield and more. Wildcard chaos that keeps every round unpredictable.",
    icon: "⭐",
  },
];

// ─── Floating card demo ───────────────────────────────────────────────────────
const DEMO_CARDS = [
  {
    emoji: "🟥",
    label: "TRUTH",
    color: "#ef4444",
    rotate: -16,
    x: -120,
    y: 12,
  },
  { emoji: "🌶️", label: "SPICY", color: "#f97316", rotate: -5, x: -58, y: -14 },
  { emoji: "⭐", label: "SPECIAL", color: "#a855f7", rotate: 3, x: 0, y: 6 },
  { emoji: "🟦", label: "DARE", color: "#3b82f6", rotate: 13, x: 58, y: -10 },
  {
    emoji: "💀",
    label: "FORFEIT",
    color: "#6b7280",
    rotate: 22,
    x: 120,
    y: 12,
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function Home() {
  const { isSignedIn } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn) router.prefetch("/lobby");
  }, [isSignedIn, router]);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden bg-white dark:bg-purple-950">
      {/* Animated blobs — dark mode only */}
      <div className="hidden dark:block absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[-250px] left-[-250px] w-[700px] h-[700px] rounded-full bg-purple-900 opacity-40"
          animate={{ scale: [1, 1.3, 1], x: [0, 120, 0], y: [0, -80, 0] }}
          transition={{ duration: 25, repeat: Infinity, repeatType: "mirror" }}
        />
        <motion.div
          className="absolute bottom-[-300px] right-[-300px] w-[800px] h-[800px] rounded-full bg-violet-950 opacity-30"
          animate={{ scale: [1, 1.25, 1], x: [0, -100, 0], y: [0, 100, 0] }}
          transition={{ duration: 30, repeat: Infinity, repeatType: "mirror" }}
        />
      </div>

      {/* Floating demo cards */}
      <div className="relative h-52 w-full max-w-sm mb-10">
        {DEMO_CARDS.map((card, i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-24 rounded-2xl shadow-xl border-2 border-gray-200 dark:border-white/20 bg-white dark:bg-purple-900/60 flex flex-col items-center justify-center gap-1"
            style={{
              left: "50%",
              top: "50%",
              marginLeft: card.x - 32,
              marginTop: card.y - 48,
              rotate: card.rotate,
              zIndex: i,
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              delay: i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="text-2xl leading-none">{card.emoji}</span>
            <span
              className="text-[8px] font-black uppercase tracking-widest leading-none"
              style={{ color: card.color }}
            >
              {card.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Hero text */}
      <motion.h1
        className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl text-black dark:text-white drop-shadow-lg relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Stripped Down
        <span className="block text-purple-600 dark:text-purple-400 mt-2">
          Truth or Dare
        </span>
      </motion.h1>

      <motion.p
        className="mt-5 text-gray-600 dark:text-purple-200 text-lg max-w-xl relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        Real-time multiplayer Truth or Dare with a lives system, special
        wildcard cards, and forfeits. Play online or pass-and-play locally. No
        downloads required.
      </motion.p>

      {/* CTAs */}
      <motion.div
        className="mt-8 flex flex-wrap gap-4 justify-center relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
      >
        {isSignedIn ? (
          <Button
            size="lg"
            className="text-lg px-10 py-6 bg-purple-600 hover:bg-purple-500 dark:bg-purple-700 dark:hover:bg-purple-600 text-white shadow-lg"
            onClick={() => router.push("/lobby")}
          >
            Enter Lobby →
          </Button>
        ) : (
          <>
            <SignInButton mode="modal" forceRedirectUrl="/lobby">
              <Button
                size="lg"
                className="text-lg px-10 py-6 bg-purple-600 hover:bg-purple-500 text-white shadow-lg"
              >
                Sign In to Play
              </Button>
            </SignInButton>
            <Link href="/sign-up">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-10 py-6 border-purple-500 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30"
              >
                Create Account
              </Button>
            </Link>
          </>
        )}
      </motion.div>

      {/* Deck mode pill badges */}
      <motion.div
        className="mt-6 flex gap-3 justify-center flex-wrap relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        {[
          {
            emoji: "😊",
            label: "Mild Mode",
            color:
              "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300",
          },
          {
            emoji: "🎲",
            label: "Mixed Mode",
            color:
              "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
          },
          {
            emoji: "🌶️",
            label: "Spicy Mode",
            color:
              "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
          },
        ].map((m) => (
          <span
            key={m.label}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 ${m.color}`}
          >
            {m.emoji} {m.label}
          </span>
        ))}
      </motion.div>

      {/* Feature cards */}
      <motion.div
        className="grid md:grid-cols-3 gap-6 mt-20 max-w-5xl w-full relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        {FEATURES.map((feature, index) => (
          <motion.div
            key={index}
            className="p-6 rounded-2xl border border-purple-200 dark:border-purple-800 bg-white/70 dark:bg-purple-950/50 shadow-lg backdrop-blur-sm text-left"
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-4xl mb-3">{feature.icon}</div>
            <h3 className="text-lg font-semibold mb-2 text-purple-700 dark:text-purple-300">
              {feature.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-purple-200">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer CTA */}
      <motion.div
        className="mt-20 mb-12 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold mb-4 text-black dark:text-white">
          Ready to Play?
        </h2>
        <Link href={isSignedIn ? "/lobby" : "/sign-up"}>
          <Button
            size="lg"
            className="bg-purple-600 hover:bg-purple-500 text-white px-12 py-6 text-lg shadow-xl"
          >
            Start a Game →
          </Button>
        </Link>
      </motion.div>
    </main>
  );
}
