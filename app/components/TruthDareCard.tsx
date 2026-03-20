"use client";

// ─────────────────────────────────────────────────────────────────────
// TruthDareCard.tsx
//
// A physical playing card with:
//   • Face-down back  — dark purple with hatch pattern + pulsing 🎴
//   • Face-up front   — colour-coded per card type
//   • 3D flip animation on reveal
//   • DeckStack — three stacked ghost cards shown before any card is drawn
//
// POSITIONING RULES (critical):
//   • TruthDareCard is a PURE VISUAL component — NO absolute/relative positioning
//   • It renders at whatever size/position the parent gives it
//   • The parent (Truthdaregameboard.tsx) is responsible for centering it
//
// Usage:
//   <TruthDareCard card={currentCard} isRevealed={isRevealed} ... />
//   <DeckStack />
// ─────────────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import type { GameCard } from "@/convex/cards";

// ── Card type visual config ───────────────────────────────────────────────────
export const CARD_CONFIG: Record<
  "truth" | "dare" | "special" | "forfeit",
  {
    accent: string;
    glow: string;
    label: string;
    bgFrom: string;
    bgTo: string;
    pattern: string;
  }
> = {
  truth: {
    accent: "#ef4444",
    glow: "rgba(239,68,68,0.55)",
    label: "TRUTH",
    bgFrom: "#1f0505",
    bgTo: "#0a0000",
    pattern: "rgba(239,68,68,0.07)",
  },
  dare: {
    accent: "#3b82f6",
    glow: "rgba(59,130,246,0.55)",
    label: "DARE",
    bgFrom: "#01101f",
    bgTo: "#00070f",
    pattern: "rgba(59,130,246,0.07)",
  },
  special: {
    accent: "#a855f7",
    glow: "rgba(168,85,247,0.55)",
    label: "SPECIAL",
    bgFrom: "#0e0120",
    bgTo: "#060010",
    pattern: "rgba(168,85,247,0.07)",
  },
  forfeit: {
    accent: "#9ca3af",
    glow: "rgba(156,163,175,0.45)",
    label: "FORFEIT",
    bgFrom: "#0d0d0d",
    bgTo: "#050505",
    pattern: "rgba(156,163,175,0.06)",
  },
};

// ── Card rule hint ────────────────────────────────────────────────────────────
function ruleHint(type: GameCard["type"]): string {
  if (type === "truth") return "Answer honestly or lose 2 lives";
  if (type === "dare") return "Complete it or lose 2 lives";
  if (type === "forfeit") return "Complete or be eliminated!";
  return "Special card — activate below";
}

// ─────────────────────────────────────────────────────────────────────────────
// DeckStack — three ghost cards stacked, shown in draw phase
// Pure visual, no positioning. Parent centers it.
// ─────────────────────────────────────────────────────────────────────────────
export function DeckStack() {
  return (
    // Outer wrapper: fixed 200×280, position:relative so the absolutely-placed
    // stack layers render correctly WITHIN this element — not the page.
    <div style={{ position: "relative", width: 200, height: 280 }}>
      {[3, 2, 1].map((offset) => (
        <div
          key={offset}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 16,
            background: "linear-gradient(135deg, #1a0a3e 0%, #0d0621 100%)",
            border: "2px solid rgba(168,85,247,0.18)",
            transform: `rotate(${offset * 1.8}deg) translateY(${offset * 2}px)`,
            opacity: 0.25 + offset * 0.12,
          }}
        />
      ))}

      {/* Top card of the stack — shows the 🎴 face-down design */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 16,
          background:
            "linear-gradient(135deg, #1e0b42 0%, #0d0621 55%, #1e0b42 100%)",
          border: "2px solid rgba(168,85,247,0.30)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        {/* Hatch pattern */}
        <div
          style={{
            position: "absolute",
            inset: 10,
            borderRadius: 10,
            border: "1px solid rgba(168,85,247,0.18)",
            background: `repeating-linear-gradient(
              45deg,
              transparent 0px, transparent 7px,
              rgba(168,85,247,0.05) 7px, rgba(168,85,247,0.05) 8px
            )`,
          }}
        />
        <motion.div
          style={{ fontSize: 36, lineHeight: 1, position: "relative" }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          🎴
        </motion.div>
        <span
          style={{
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: "0.16em",
            color: "rgba(168,85,247,0.55)",
            textTransform: "uppercase",
            position: "relative",
          }}
        >
          Tap to draw
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TruthDareCard
// Pure visual — width/height fixed at 200×280, NO self-positioning.
// ─────────────────────────────────────────────────────────────────────────────
interface TruthDareCardProps {
  card: GameCard | null;
  isRevealed: boolean;
  /** Show the "tap to draw" prompt and make back clickable */
  canDraw: boolean;
  onDraw: () => void;
  loading: boolean;
}

export function TruthDareCard({
  card,
  isRevealed,
  canDraw,
  onDraw,
  loading,
}: TruthDareCardProps) {
  const cfg = card ? CARD_CONFIG[card.type] : null;

  return (
    // perspective wrapper — fixed size, NO position:absolute or relative tricks
    <div style={{ perspective: "1200px", width: 200, height: 280 }}>
      {/* 3-D flip wrapper */}
      <motion.div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
        }}
        animate={{ rotateY: isRevealed ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* ── BACK FACE ─────────────────────────────────────────────── */}
        <div
          onClick={canDraw && !loading ? onDraw : undefined}
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            borderRadius: 16,
            background:
              "linear-gradient(135deg, #1e0b42 0%, #0d0621 55%, #1e0b42 100%)",
            border: canDraw
              ? "2px solid rgba(168,85,247,0.55)"
              : "2px solid rgba(168,85,247,0.28)",
            boxShadow: canDraw
              ? "0 0 36px rgba(168,85,247,0.55), 0 0 72px rgba(168,85,247,0.25), 0 24px 64px rgba(0,0,0,0.85)"
              : "0 24px 64px rgba(0,0,0,0.65)",
            cursor: canDraw && !loading ? "pointer" : "default",
            overflow: "hidden",
          }}
        >
          {/* Diagonal hatch pattern */}
          <div
            style={{
              position: "absolute",
              inset: 10,
              borderRadius: 10,
              border: "1px solid rgba(168,85,247,0.18)",
              background: `repeating-linear-gradient(
              45deg,
              transparent 0px, transparent 7px,
              rgba(168,85,247,0.05) 7px, rgba(168,85,247,0.05) 8px
            )`,
            }}
          />

          {/* Corner diamonds */}
          {(["4% 4%", "96% 4%", "4% 96%", "96% 96%"] as const).map((pos, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: pos.split(" ")[1],
                left: pos.split(" ")[0],
                transform: "translate(-50%, -50%) rotate(45deg)",
                width: 9,
                height: 9,
                background: "rgba(168,85,247,0.35)",
                borderRadius: 2,
              }}
            />
          ))}

          {/* Centre emoji + prompt */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <motion.div
              style={{ fontSize: 44, lineHeight: 1 }}
              animate={
                canDraw ? { scale: [1, 1.1, 1], rotate: [0, -6, 6, 0] } : {}
              }
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              🎴
            </motion.div>
            {canDraw && (
              <motion.span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: "rgba(168,85,247,0.85)",
                  textTransform: "uppercase",
                }}
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                Tap to draw
              </motion.span>
            )}
          </div>
        </div>

        {/* ── FRONT FACE ─────────────────────────────────────────────── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            borderRadius: 16,
            background: cfg
              ? `linear-gradient(150deg, ${cfg.bgFrom} 0%, ${cfg.bgTo} 100%)`
              : "#0a0a0a",
            border: cfg ? `2px solid ${cfg.accent}55` : "2px solid #444",
            boxShadow: cfg
              ? `0 0 36px ${cfg.glow}, 0 24px 64px rgba(0,0,0,0.85)`
              : "0 24px 64px rgba(0,0,0,0.7)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {cfg && card && (
            <>
              {/* Diagonal pattern overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `repeating-linear-gradient(
                  -45deg,
                  transparent 0px, transparent 11px,
                  ${cfg.pattern} 11px, ${cfg.pattern} 12px
                )`,
                  pointerEvents: "none",
                }}
              />

              {/* Type badge row */}
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  padding: "12px 14px 8px",
                  borderBottom: `1px solid ${cfg.accent}28`,
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "3px 10px",
                    borderRadius: 20,
                    background: `${cfg.accent}22`,
                    border: `1px solid ${cfg.accent}44`,
                  }}
                >
                  <span style={{ fontSize: 12 }}>{card.emoji}</span>
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 800,
                      letterSpacing: "0.2em",
                      color: cfg.accent,
                      textTransform: "uppercase",
                    }}
                  >
                    {cfg.label}
                    {card.category ? ` · ${card.category.toUpperCase()}` : ""}
                  </span>
                </div>
              </div>

              {/* Card text */}
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  flex: 1,
                  padding: "14px 14px 10px",
                  display: "flex",
                  alignItems: "center",
                  overflow: "hidden",
                }}
              >
                <p
                  style={{
                    color: "#ffffff",
                    fontSize:
                      card.text.length > 100
                        ? 11
                        : card.text.length > 70
                          ? 12
                          : 13,
                    fontWeight: 600,
                    lineHeight: 1.55,
                    margin: 0,
                  }}
                >
                  {card.text}
                </p>
              </div>

              {/* Rule hint footer */}
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  padding: "7px 14px 12px",
                  borderTop: `1px solid ${cfg.accent}18`,
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: 9,
                    color: `${cfg.accent}70`,
                    fontStyle: "italic",
                  }}
                >
                  {ruleHint(card.type)}
                </span>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
