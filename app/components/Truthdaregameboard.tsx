// "use client";

// // ─────────────────────────────────────────────────────────────────────
// // TruthDareGameBoard.tsx
// // Drop-in replacement for components/Gameboard.tsx
// // ─────────────────────────────────────────────────────────────────────

// import { useMutation, useQuery } from "convex/react";
// import { api } from "@/convex/_generated/api";
// import { motion, AnimatePresence } from "framer-motion";
// import { useState, useEffect, useRef } from "react";
// import { toast } from "sonner";
// import { useRouter } from "next/navigation";
// import { ArrowLeft, Volume2, VolumeX, Shield, Heart } from "lucide-react";
// import { Id } from "@/convex/_generated/dataModel";
// import { useSoundManager } from "@/hooks/useSoundManager";
// import { useBackground } from "../context/BackgroundContext";
// import type { GameCard, SpecialSubtype } from "@/convex/cards";

// // ── Types ─────────────────────────────────────────────────────────────
// interface Room {
//   _id: Id<"rooms">;
//   name: string;
//   hostId: string;
//   startingLives: number;
//   playerIds: string[];
//   deckMode: "mild" | "spicy" | "mixed";
// }

// interface Player {
//   _id: Id<"players">;
//   userId: string;
//   name: string;
//   avatarUrl?: string;
//   isBot: boolean;
//   lives: number;
//   clothingCount: number;
//   isEliminated: boolean;
//   seatIndex: number;
//   heldCards: string;
// }

// interface Game {
//   _id: Id<"games">;
//   phase:
//     | "draw"
//     | "challenge"
//     | "consequence"
//     | "special"
//     | "forfeit"
//     | "finished";
//   currentPlayerIndex: number;
//   playerOrder: string[];
//   turnDirection: "clockwise" | "counter";
//   currentCard?: string;
//   playerStates: string;
//   lastAction?: string;
//   winnerId?: string;
//   status: "active" | "finished";
//   roundNumber: number;
// }

// interface Props {
//   room: Room;
//   game: Game;
//   players: Player[];
//   currentUserId: string;
// }

// // ── Card display colors ───────────────────────────────────────────────
// const CARD_STYLES = {
//   truth: {
//     bg: "from-red-900/80 to-red-800/60",
//     border: "border-red-500/60",
//     accent: "#ef4444",
//     label: "TRUTH",
//   },
//   dare: {
//     bg: "from-blue-900/80 to-blue-800/60",
//     border: "border-blue-500/60",
//     accent: "#3b82f6",
//     label: "DARE",
//   },
//   special: {
//     bg: "from-purple-900/80 to-purple-800/60",
//     border: "border-purple-500/60",
//     accent: "#a855f7",
//     label: "SPECIAL",
//   },
//   forfeit: {
//     bg: "from-gray-900/80 to-gray-800/60",
//     border: "border-gray-400/60",
//     accent: "#9ca3af",
//     label: "FORFEIT",
//   },
// };

// const CLOTHING_EMOJI = ["👟", "👟", "🧦", "🧦", "👖", "👔", "👙"];

// function LivesBar({ lives, max }: { lives: number; max: number }) {
//   const pct = (lives / max) * 100;
//   const color = pct > 60 ? "#22c55e" : pct > 30 ? "#f59e0b" : "#ef4444";
//   return (
//     <div className="flex items-center gap-1.5">
//       <Heart size={10} style={{ color }} />
//       <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
//         <motion.div
//           className="h-full rounded-full"
//           style={{ background: color }}
//           animate={{ width: `${pct}%` }}
//           transition={{ type: "spring", stiffness: 200 }}
//         />
//       </div>
//       <span className="text-[10px] font-bold" style={{ color }}>
//         {lives}
//       </span>
//     </div>
//   );
// }

// function ClothingBar({ count }: { count: number }) {
//   return (
//     <div className="flex gap-0.5">
//       {CLOTHING_EMOJI.map((e, i) => (
//         <span
//           key={i}
//           style={{ opacity: i < count ? 1 : 0.15, fontSize: "0.65rem" }}
//         >
//           {e}
//         </span>
//       ))}
//     </div>
//   );
// }

// // ── Main component ────────────────────────────────────────────────────
// export function TruthDareGameBoard({
//   room,
//   game,
//   players,
//   currentUserId,
// }: Props) {
//   const router = useRouter();
//   const drawCard = useMutation(api.game.drawCard);
//   const resolveChallenge = useMutation(api.game.resolveChallenge);
//   const resolveSpecial = useMutation(api.game.resolveSpecial);
//   const resolveForfeit = useMutation(api.game.resolveForfeit);
//   const drawForfeit = useMutation(api.game.drawForfeit);
//   const playShield = useMutation(api.game.playShield);

//   const [loading, setLoading] = useState(false);
//   const [targetPlayer, setTargetPlayer] = useState<string | null>(null);
//   const [muted, setMutedState] = useState(false);
//   const [reactions, setReactions] = useState<
//     { id: number; text: string; x: number }[]
//   >([]);
//   const prevAction = useRef<string | undefined>(undefined);
//   const { play, setMuted } = useSoundManager();
//   const { selected: bg } = useBackground();

//   const playerStates = JSON.parse(game.playerStates) as Record<string, string>;
//   const currentPlayerId = game.playerOrder[game.currentPlayerIndex];
//   const isMyTurn =
//     currentPlayerId === currentUserId && game.status === "active";
//   const currentCard: GameCard | null = game.currentCard
//     ? JSON.parse(game.currentCard)
//     : null;
//   const myPlayer = players.find((p) => p.userId === currentUserId);
//   const myHeld: string[] = JSON.parse(myPlayer?.heldCards ?? "[]");
//   const hasShield = myHeld.includes("shield");
//   const opponents = players.filter((p) => p.userId !== currentUserId);

//   // Card needs a target player?
//   const needsTarget =
//     currentCard?.type === "special" &&
//     ["strip_bomb", "life_steal", "swap_cards"].includes(
//       currentCard.subtype ?? "",
//     );

//   // ── Reactions ──────────────────────────────────────────────────────
//   useEffect(() => {
//     if (!game.lastAction || game.lastAction === prevAction.current) return;
//     prevAction.current = game.lastAction;
//     const la = game.lastAction;
//     if (la.includes("completed") || la.includes("wins")) {
//       spawnReaction("🎉 " + la.split("!")[0] + "!");
//       play("win");
//     } else if (
//       la.includes("failed") ||
//       la.includes("STRIP") ||
//       la.includes("ELIMINATED")
//     ) {
//       spawnReaction("💀 Ouch!");
//       play("lose");
//     } else if (la.includes("declined")) {
//       spawnReaction("👀 Bold move!");
//     }
//   }, [game.lastAction]);

//   useEffect(() => {
//     if (isMyTurn && game.phase === "draw") play("yourTurn");
//   }, [isMyTurn, game.phase]);

//   function spawnReaction(text: string) {
//     const id = Date.now() + Math.random();
//     setReactions((r) => [...r, { id, text, x: 15 + Math.random() * 70 }]);
//     setTimeout(() => setReactions((r) => r.filter((rx) => rx.id !== id)), 2800);
//   }

//   async function act<T>(fn: () => Promise<T>) {
//     if (loading) return;
//     setLoading(true);
//     try {
//       await fn();
//     } catch (e: unknown) {
//       toast.error(e instanceof Error ? e.message : "Action failed");
//     } finally {
//       setLoading(false);
//     }
//   }

//   const toggleMute = () => {
//     const n = !muted;
//     setMutedState(n);
//     setMuted(n);
//   };

//   // ── Win screen ────────────────────────────────────────────────────
//   if (game.status === "finished" && game.winnerId) {
//     const winner = players.find((p) => p.userId === game.winnerId);
//     const iWon = game.winnerId === currentUserId;
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-indigo-950 px-4 py-8">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.85 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ type: "spring", stiffness: 200 }}
//           className="w-full max-w-md text-center"
//         >
//           <motion.div
//             className="text-7xl mb-4"
//             animate={{ rotate: [0, -10, 10, -10, 0] }}
//             transition={{ duration: 0.6, delay: 0.3 }}
//           >
//             {iWon ? "🏆" : "🎴"}
//           </motion.div>
//           <h1 className="text-4xl font-black text-white mb-2">
//             {iWon ? "You Win!" : `${winner?.name ?? "Unknown"} Wins!`}
//           </h1>
//           <p className="text-purple-300 mb-6">
//             Last player standing with Lives remaining!
//           </p>

//           {/* Standings */}
//           <div className="p-4 rounded-2xl border border-purple-800 bg-purple-950/40 mb-6 text-left">
//             <div className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-3">
//               Final Standings
//             </div>
//             <div className="space-y-2">
//               {[...players]
//                 .sort((a, b) => b.lives - a.lives)
//                 .map((p) => (
//                   <div
//                     key={p.userId}
//                     className="flex items-center justify-between text-sm"
//                   >
//                     <span
//                       className={
//                         p.userId === game.winnerId
//                           ? "text-amber-300 font-semibold"
//                           : "text-white/65"
//                       }
//                     >
//                       {p.userId === game.winnerId
//                         ? "🏆 "
//                         : p.isEliminated
//                           ? "❌ "
//                           : ""}
//                       {p.name}
//                     </span>
//                     <LivesBar lives={p.lives} max={room.startingLives} />
//                   </div>
//                 ))}
//             </div>
//           </div>

//           <button
//             onClick={() => router.push("/lobby")}
//             className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-4 rounded-2xl font-semibold text-base transition-all"
//           >
//             Back to Lobby
//           </button>
//         </motion.div>
//       </div>
//     );
//   }

//   // ── Main board ────────────────────────────────────────────────────
//   const cardStyle = currentCard ? CARD_STYLES[currentCard.type] : null;

//   return (
//     <div
//       className="min-h-screen flex flex-col overflow-hidden relative"
//       style={
//         !bg.src
//           ? {
//               background:
//                 "radial-gradient(ellipse at 30% 20%, #1a0a3e 0%, #0d0621 50%, #050312 100%)",
//             }
//           : undefined
//       }
//     >
//       {bg.src && (
//         <div
//           className="fixed inset-0"
//           style={{
//             backgroundImage: `url(${bg.src})`,
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//             zIndex: 0,
//           }}
//         />
//       )}
//       {bg.overlay && (
//         <div
//           className="absolute inset-0"
//           style={{ background: bg.overlay, zIndex: 0 }}
//         />
//       )}

//       {/* Noise texture */}
//       <div
//         className="absolute inset-0 pointer-events-none opacity-30"
//         style={{
//           backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
//           backgroundSize: "200px 200px",
//           zIndex: 0,
//         }}
//       />

//       {/* Floating reactions */}
//       <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
//         <AnimatePresence>
//           {reactions.map((r) => (
//             <motion.div
//               key={r.id}
//               initial={{ y: "85%", opacity: 0, scale: 0.8 }}
//               animate={{ y: "15%", opacity: 1, scale: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 1.8, ease: "easeOut" }}
//               className="absolute px-3 py-1.5 bg-black/70 backdrop-blur-sm rounded-full text-white text-xs font-semibold border border-white/20 whitespace-nowrap"
//               style={{ left: `${r.x}%` }}
//             >
//               {r.text}
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </div>

//       {/* Header */}
//       <header className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20 backdrop-blur-sm">
//         <button
//           onClick={() => router.push("/lobby")}
//           className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border border-white/20 text-white/70 hover:text-white hover:bg-white/10 transition-all"
//         >
//           <ArrowLeft size={13} /> Lobby
//         </button>
//         <div className="flex flex-col items-center">
//           <span className="text-sm font-bold text-white">🎴 {room.name}</span>
//           <span className="text-[10px] text-white/40">
//             Round {game.roundNumber} · {room.deckMode?.toUpperCase() ?? "MIXED"}
//           </span>
//         </div>
//         <div className="flex items-center gap-2">
//           {hasShield && (
//             <motion.button
//               animate={{ scale: [1, 1.1, 1] }}
//               transition={{ duration: 2, repeat: Infinity }}
//               onClick={() =>
//                 act(() =>
//                   playShield({ roomId: room._id, userId: currentUserId }),
//                 )
//               }
//               className="flex items-center gap-1 text-[10px] px-2 py-1.5 rounded-xl border border-emerald-500/40 bg-emerald-900/40 text-emerald-300"
//               title="Play Shield"
//             >
//               <Shield size={11} /> Shield
//             </motion.button>
//           )}
//           <button
//             onClick={toggleMute}
//             className="p-2 rounded-xl border border-white/20 text-white/70 hover:text-white hover:bg-white/10 transition-all"
//           >
//             {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
//           </button>
//         </div>
//       </header>

//       <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
//         {/* Opponents */}
//         <div className="flex justify-center gap-3 pt-4 pb-2 px-4 flex-wrap">
//           {opponents.map((opp) => {
//             const isTheirTurn =
//               currentPlayerId === opp.userId && game.status === "active";
//             const oppState = playerStates[opp.userId];
//             return (
//               <motion.div
//                 key={opp.userId}
//                 className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border backdrop-blur-sm transition-all ${
//                   isTheirTurn
//                     ? "border-purple-500/60 bg-purple-900/30"
//                     : "border-white/10 bg-black/25"
//                 } ${oppState === "eliminated" ? "opacity-40" : ""} ${
//                   needsTarget &&
//                   oppState !== "eliminated" &&
//                   opp.userId !== currentUserId
//                     ? "cursor-pointer hover:border-red-400/60 hover:bg-red-900/20 ring-1 ring-red-500/30"
//                     : ""
//                 }`}
//                 onClick={() =>
//                   needsTarget &&
//                   oppState !== "eliminated" &&
//                   setTargetPlayer(
//                     opp.userId === targetPlayer ? null : opp.userId,
//                   )
//                 }
//                 animate={isTheirTurn ? { scale: [1, 1.02, 1] } : {}}
//                 transition={{
//                   duration: 1.5,
//                   repeat: isTheirTurn ? Infinity : 0,
//                 }}
//               >
//                 {targetPlayer === opp.userId && (
//                   <div className="text-[9px] text-red-300 font-bold uppercase tracking-wider">
//                     🎯 Targeted
//                   </div>
//                 )}
//                 <span className="text-xs font-semibold text-white flex items-center gap-1">
//                   {isTheirTurn && (
//                     <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
//                   )}
//                   {opp.isBot ? "🤖" : "👤"} {opp.name}
//                   {oppState === "eliminated" && (
//                     <span className="text-[9px] text-red-400 ml-1">OUT</span>
//                   )}
//                 </span>
//                 <LivesBar lives={opp.lives} max={room.startingLives} />
//                 <ClothingBar count={opp.clothingCount} />
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* Last action ticker */}
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={game.lastAction ?? "start"}
//             initial={{ opacity: 0, y: -6 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 6 }}
//             className="text-xs text-center px-4 py-2 mx-4 mt-2 rounded-xl border border-white/10 bg-black/25 backdrop-blur-sm text-white/60 truncate"
//           >
//             {game.lastAction ?? "Game started — draw a card!"}
//           </motion.div>
//         </AnimatePresence>

//         <div className="flex-1" />

//         {/* Current card display */}
//         <AnimatePresence mode="wait">
//           {currentCard && cardStyle && (
//             <motion.div
//               key={currentCard.id}
//               initial={{ opacity: 0, scale: 0.8, y: 30 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9, y: -20 }}
//               transition={{ type: "spring", stiffness: 300, damping: 25 }}
//               className={`mx-4 mb-4 p-5 rounded-3xl border-2 bg-gradient-to-br ${cardStyle.bg} ${cardStyle.border}`}
//               style={{ boxShadow: `0 0 40px ${cardStyle.accent}40` }}
//             >
//               {/* Card type badge */}
//               <div className="flex items-center justify-between mb-3">
//                 <span
//                   className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full"
//                   style={{
//                     background: `${cardStyle.accent}30`,
//                     color: cardStyle.accent,
//                     border: `1px solid ${cardStyle.accent}50`,
//                   }}
//                 >
//                   {currentCard.emoji} {cardStyle.label}
//                   {currentCard.category &&
//                     ` · ${currentCard.category.toUpperCase()}`}
//                 </span>
//                 {currentCard.type === "truth" && (
//                   <span className="text-[10px] text-white/40">
//                     Answer honestly or lose 2 lives
//                   </span>
//                 )}
//                 {currentCard.type === "dare" && (
//                   <span className="text-[10px] text-white/40">
//                     Complete it or lose 2 lives
//                   </span>
//                 )}
//                 {currentCard.type === "forfeit" && (
//                   <span className="text-[10px] text-red-400/80">
//                     Complete or be eliminated!
//                   </span>
//                 )}
//               </div>

//               {/* Card text */}
//               <p className="text-white font-semibold text-base leading-relaxed mb-4">
//                 {currentCard.text}
//               </p>

//               {/* Target selector for special cards */}
//               {needsTarget && isMyTurn && (
//                 <div className="mb-3 p-2 rounded-xl bg-white/5 border border-white/10">
//                   <p className="text-[10px] text-white/50 mb-1">
//                     Tap a player above to target them
//                   </p>
//                   {targetPlayer && (
//                     <p className="text-[11px] text-red-300 font-semibold">
//                       🎯 Targeting:{" "}
//                       {players.find((p) => p.userId === targetPlayer)?.name}
//                     </p>
//                   )}
//                 </div>
//               )}

//               {/* Action buttons */}
//               {isMyTurn && (
//                 <div className="flex gap-2 flex-wrap">
//                   {currentCard.type === "special" ? (
//                     <motion.button
//                       whileTap={{ scale: 0.95 }}
//                       onClick={() =>
//                         act(() =>
//                           resolveSpecial({
//                             roomId: room._id,
//                             userId: currentUserId,
//                             targetUserId: targetPlayer ?? undefined,
//                           }),
//                         )
//                       }
//                       disabled={loading || (needsTarget && !targetPlayer)}
//                       className="flex-1 py-3 rounded-2xl font-bold text-sm transition-all disabled:opacity-40"
//                       style={{
//                         background: `${cardStyle.accent}30`,
//                         border: `1px solid ${cardStyle.accent}60`,
//                         color: cardStyle.accent,
//                       }}
//                     >
//                       ⭐ Activate!
//                     </motion.button>
//                   ) : currentCard.type === "forfeit" ? (
//                     <>
//                       <motion.button
//                         whileTap={{ scale: 0.95 }}
//                         onClick={() =>
//                           act(() =>
//                             resolveForfeit({
//                               roomId: room._id,
//                               userId: currentUserId,
//                               outcome: "complete",
//                             }),
//                           )
//                         }
//                         disabled={loading}
//                         className="flex-1 py-3 rounded-2xl bg-emerald-900/60 border border-emerald-500/40 text-emerald-200 font-bold text-sm hover:bg-emerald-900/80 disabled:opacity-40 transition-all"
//                       >
//                         ✅ Forfeit Done! (+{3} lives)
//                       </motion.button>
//                       <motion.button
//                         whileTap={{ scale: 0.95 }}
//                         onClick={() =>
//                           act(() =>
//                             resolveForfeit({
//                               roomId: room._id,
//                               userId: currentUserId,
//                               outcome: "refuse",
//                             }),
//                           )
//                         }
//                         disabled={loading}
//                         className="flex-1 py-3 rounded-2xl bg-red-900/60 border border-red-500/40 text-red-200 font-bold text-sm hover:bg-red-900/80 disabled:opacity-40 transition-all"
//                       >
//                         ❌ Refuse (Eliminated)
//                       </motion.button>
//                     </>
//                   ) : (
//                     <>
//                       <motion.button
//                         whileTap={{ scale: 0.95 }}
//                         onClick={() =>
//                           act(() =>
//                             resolveChallenge({
//                               roomId: room._id,
//                               userId: currentUserId,
//                               outcome: "complete",
//                             }),
//                           )
//                         }
//                         disabled={loading}
//                         className="flex-1 py-3 rounded-2xl bg-emerald-900/60 border border-emerald-500/40 text-emerald-200 font-bold text-sm hover:bg-emerald-900/80 disabled:opacity-40 transition-all"
//                       >
//                         ✅ Done it!
//                       </motion.button>
//                       <motion.button
//                         whileTap={{ scale: 0.95 }}
//                         onClick={() =>
//                           act(() =>
//                             resolveChallenge({
//                               roomId: room._id,
//                               userId: currentUserId,
//                               outcome: "fail",
//                             }),
//                           )
//                         }
//                         disabled={loading}
//                         className="flex-1 py-3 rounded-2xl bg-orange-900/60 border border-orange-500/40 text-orange-200 font-bold text-sm hover:bg-orange-900/80 disabled:opacity-40 transition-all"
//                       >
//                         💥 Failed (-2 lives)
//                       </motion.button>
//                       <motion.button
//                         whileTap={{ scale: 0.95 }}
//                         onClick={() =>
//                           act(() =>
//                             resolveChallenge({
//                               roomId: room._id,
//                               userId: currentUserId,
//                               outcome: "decline",
//                             }),
//                           )
//                         }
//                         disabled={loading}
//                         className="w-full py-2.5 rounded-2xl bg-purple-900/60 border border-purple-500/40 text-purple-200 font-semibold text-sm hover:bg-purple-900/80 disabled:opacity-40 transition-all"
//                       >
//                         🚫 Decline (remove clothing)
//                       </motion.button>
//                     </>
//                   )}
//                 </div>
//               )}

//               {!isMyTurn && currentCard && (
//                 <div className="text-center text-white/40 text-xs py-2">
//                   Waiting for{" "}
//                   {players.find((p) => p.userId === currentPlayerId)?.name ??
//                     "player"}
//                   ...
//                 </div>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Forfeit phase — draw button */}
//         {game.phase === "forfeit" && isMyTurn && !currentCard && (
//           <div className="mx-4 mb-4 p-5 rounded-3xl border-2 border-gray-500/60 bg-gradient-to-br from-gray-900/80 to-gray-800/60 text-center">
//             <p className="text-white font-semibold mb-2">
//               💀 You hit 0 Lives — draw your Forfeit!
//             </p>
//             <p className="text-white/50 text-xs mb-4">
//               Complete it to re-enter with 3 lives. Refuse and you&apos;re out.
//             </p>
//             <motion.button
//               whileTap={{ scale: 0.95 }}
//               onClick={() =>
//                 act(() =>
//                   drawForfeit({ roomId: room._id, userId: currentUserId }),
//                 )
//               }
//               disabled={loading}
//               className="w-full py-4 rounded-2xl bg-gray-700/80 border border-gray-500/40 text-white font-bold text-base hover:bg-gray-600/80 transition-all"
//             >
//               💀 Draw Forfeit Card
//             </motion.button>
//           </div>
//         )}

//         {/* My panel */}
//         <div
//           className="relative border-t border-white/10 bg-black/40 backdrop-blur-md px-4 pt-3 pb-4"
//           style={{ boxShadow: "0 -8px 32px rgba(0,0,0,0.5)" }}
//         >
//           {/* Turn indicator */}
//           <AnimatePresence mode="wait">
//             {isMyTurn && game.phase === "draw" ? (
//               <motion.div
//                 key="myturn"
//                 initial={{ opacity: 0, y: 6 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0 }}
//                 className="flex items-center justify-center gap-2 px-4 py-2 rounded-2xl border text-sm font-bold mb-2"
//                 style={{
//                   background: "rgba(168,85,247,0.2)",
//                   borderColor: "#a855f7",
//                   color: "#d8b4fe",
//                   boxShadow: "0 0 24px rgba(168,85,247,0.4)",
//                 }}
//               >
//                 <motion.span
//                   animate={{ rotate: [0, -10, 10, 0] }}
//                   transition={{
//                     duration: 0.5,
//                     repeat: Infinity,
//                     repeatDelay: 2,
//                   }}
//                 >
//                   🎴
//                 </motion.span>
//                 Your turn — draw a card!
//               </motion.div>
//             ) : !isMyTurn ? (
//               <motion.div
//                 key="wait"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="text-xs text-center text-white/35 mb-2"
//               >
//                 Waiting for{" "}
//                 {players.find((p) => p.userId === currentPlayerId)?.name ??
//                   "player"}
//                 ...
//               </motion.div>
//             ) : null}
//           </AnimatePresence>

//           {/* My stats */}
//           <div className="flex items-center justify-between mb-3">
//             <div className="flex flex-col gap-1">
//               <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/35">
//                 {myPlayer?.name ?? "You"}
//               </span>
//               <LivesBar lives={myPlayer?.lives ?? 0} max={room.startingLives} />
//               <ClothingBar count={myPlayer?.clothingCount ?? 0} />
//             </div>

//             {/* Draw button */}
//             {isMyTurn && game.phase === "draw" && (
//               <motion.button
//                 whileTap={{ scale: 0.95 }}
//                 onClick={() =>
//                   act(() =>
//                     drawCard({ roomId: room._id, userId: currentUserId }),
//                   )
//                 }
//                 disabled={loading}
//                 className="px-6 py-3 rounded-2xl font-black text-base transition-all disabled:opacity-40"
//                 style={{
//                   background: "linear-gradient(135deg, #a855f7, #7c3aed)",
//                   boxShadow: "0 0 30px rgba(168,85,247,0.5)",
//                   color: "white",
//                 }}
//                 animate={{
//                   boxShadow: [
//                     "0 0 20px rgba(168,85,247,0.4)",
//                     "0 0 40px rgba(168,85,247,0.7)",
//                     "0 0 20px rgba(168,85,247,0.4)",
//                   ],
//                 }}
//                 transition={{ duration: 2, repeat: Infinity }}
//               >
//                 🎴 Draw
//               </motion.button>
//             )}
//           </div>

//           {/* Held cards in hand */}
//           {myHeld.length > 0 && (
//             <div className="flex gap-2 flex-wrap">
//               {myHeld.map((card, i) => (
//                 <div
//                   key={i}
//                   className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-xl bg-emerald-900/40 border border-emerald-500/30 text-emerald-300"
//                 >
//                   🛡️ {card.toUpperCase()} (held)
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

// ─────────────────────────────────────────────────────────────────────
// TruthDareGameBoard.tsx
//
// POSITIONING ARCHITECTURE (fixed):
//
//   The card table area uses:
//     • position: relative  ← anchors everything inside it
//     • flex + items-center + justify-center  ← perfect center
//
//   TruthDareCard / DeckStack are pure-visual blocks (200×280).
//   They sit inside the flex center and are NOT absolutely positioned.
//
//   The ambient glow overlay uses position:absolute WITHIN the
//   relative card-table div — so it expands around the centered card
//   without shifting anything.
// ─────────────────────────────────────────────────────────────────────

import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ArrowLeft, Volume2, VolumeX, Shield, Heart } from "lucide-react";
import { Id } from "@/convex/_generated/dataModel";
import { useSoundManager } from "@/hooks/useSoundManager";
import { useBackground } from "../context/BackgroundContext";
import type { GameCard } from "@/convex/cards";
import { TruthDareCard, DeckStack, CARD_CONFIG } from "./TruthDareCard";

// ─────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────
interface Room {
  _id: Id<"rooms">;
  name: string;
  hostId: string;
  startingLives: number;
  playerIds: string[];
  deckMode: "mild" | "spicy" | "mixed";
}

interface Player {
  _id: Id<"players">;
  userId: string;
  name: string;
  avatarUrl?: string;
  isBot: boolean;
  lives: number;
  clothingCount: number;
  isEliminated: boolean;
  seatIndex: number;
  heldCards: string;
}

interface Game {
  _id: Id<"games">;
  phase:
    | "draw"
    | "challenge"
    | "consequence"
    | "special"
    | "forfeit"
    | "finished";
  currentPlayerIndex: number;
  playerOrder: string[];
  turnDirection: "clockwise" | "counter";
  currentCard?: string;
  playerStates: string;
  lastAction?: string;
  winnerId?: string;
  status: "active" | "finished";
  roundNumber: number;
}

interface Props {
  room: Room;
  game: Game;
  players: Player[];
  currentUserId: string;
}

// ─────────────────────────────────────────────────────────────────────
// Small UI helpers
// ─────────────────────────────────────────────────────────────────────
const CLOTHING_EMOJI = ["👟", "👟", "🧦", "🧦", "👖", "👔", "👙"];

function LivesBar({ lives, max }: { lives: number; max: number }) {
  const pct = (lives / max) * 100;
  const color = pct > 60 ? "#22c55e" : pct > 30 ? "#f59e0b" : "#ef4444";
  return (
    <div className="flex items-center gap-1.5">
      <Heart size={10} style={{ color }} />
      <div className="w-14 h-1.5 rounded-full bg-white/10 overflow-hidden">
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
          style={{ opacity: i < count ? 1 : 0.15, fontSize: "0.6rem" }}
        >
          {e}
        </span>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────
export function TruthDareGameBoard({
  room,
  game,
  players,
  currentUserId,
}: Props) {
  const router = useRouter();

  // Mutations
  const drawCardMut = useMutation(api.game.drawCard);
  const resolveChallenge = useMutation(api.game.resolveChallenge);
  const resolveSpecial = useMutation(api.game.resolveSpecial);
  const resolveForfeit = useMutation(api.game.resolveForfeit);
  const drawForfeit = useMutation(api.game.drawForfeit);
  const playShield = useMutation(api.game.playShield);

  // Local state
  const [loading, setLoading] = useState(false);
  const [targetPlayer, setTargetPlayer] = useState<string | null>(null);
  const [muted, setMutedState] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [reactions, setReactions] = useState<
    { id: number; text: string; x: number }[]
  >([]);

  const prevAction = useRef<string | undefined>(undefined);
  const prevCard = useRef<string | undefined>(undefined);
  const { play, setMuted } = useSoundManager();
  const { selected: bg } = useBackground();

  // Derived state
  const playerStates = JSON.parse(game.playerStates) as Record<string, string>;
  const currentPlayerId = game.playerOrder[game.currentPlayerIndex];
  const isMyTurn =
    currentPlayerId === currentUserId && game.status === "active";
  const currentCard: GameCard | null = game.currentCard
    ? JSON.parse(game.currentCard)
    : null;
  const myPlayer = players.find((p) => p.userId === currentUserId);
  const myHeld: string[] = JSON.parse(myPlayer?.heldCards ?? "[]");
  const hasShield = myHeld.includes("shield");
  const opponents = players.filter((p) => p.userId !== currentUserId);
  const cfg = currentCard ? CARD_CONFIG[currentCard.type] : null;

  // Which special cards need a target?
  const needsTarget =
    currentCard?.type === "special" &&
    ["strip_bomb", "life_steal", "swap_cards"].includes(
      currentCard.subtype ?? "",
    );

  // ── Flip card when currentCard arrives ─────────────────────────────
  useEffect(() => {
    if (game.currentCard === prevCard.current) return;
    prevCard.current = game.currentCard;
    if (game.currentCard) {
      setTimeout(() => setIsRevealed(true), 150);
      play("cardFlip");
    } else {
      setIsRevealed(false);
    }
  }, [game.currentCard]);

  // Reset flip on draw phase
  useEffect(() => {
    if (game.phase === "draw") setIsRevealed(false);
  }, [game.phase]);

  // ── Reaction popups ─────────────────────────────────────────────────
  useEffect(() => {
    if (!game.lastAction || game.lastAction === prevAction.current) return;
    prevAction.current = game.lastAction;
    const la = game.lastAction;
    if (la.includes("completed") || la.includes("wins")) {
      spawnReaction("🎉 " + la.split("!")[0] + "!");
      play("win");
    } else if (la.includes("failed") || la.includes("ELIMINATED")) {
      spawnReaction("💀 Ouch!");
      play("lose");
    } else if (la.includes("declined")) {
      spawnReaction("👀 Bold move!");
    }
  }, [game.lastAction]);

  useEffect(() => {
    if (isMyTurn && game.phase === "draw") play("yourTurn");
  }, [isMyTurn, game.phase]);

  function spawnReaction(text: string) {
    const id = Date.now() + Math.random();
    setReactions((r) => [...r, { id, text, x: 15 + Math.random() * 70 }]);
    setTimeout(() => setReactions((r) => r.filter((rx) => rx.id !== id)), 2800);
  }

  async function act<T>(fn: () => Promise<T>) {
    if (loading) return;
    setLoading(true);
    try {
      await fn();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Action failed");
    } finally {
      setLoading(false);
    }
  }

  const toggleMute = () => {
    const n = !muted;
    setMutedState(n);
    setMuted(n);
  };

  // ─────────────────────────────────────────────────────────────────
  // Win screen
  // ─────────────────────────────────────────────────────────────────
  if (game.status === "finished" && game.winnerId) {
    const winner = players.find((p) => p.userId === game.winnerId);
    const iWon = game.winnerId === currentUserId;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-indigo-950 px-4 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="w-full max-w-md text-center"
        >
          <motion.div
            className="text-7xl mb-4"
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {iWon ? "🏆" : "🎴"}
          </motion.div>
          <h1 className="text-4xl font-black text-white mb-2">
            {iWon ? "You Win!" : `${winner?.name ?? "Unknown"} Wins!`}
          </h1>
          <p className="text-purple-300 mb-6">
            Last player standing with Lives remaining!
          </p>
          <div className="p-4 rounded-2xl border border-purple-800 bg-purple-950/40 mb-6 text-left">
            <div className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-3">
              Final Standings
            </div>
            <div className="space-y-2">
              {[...players]
                .sort((a, b) => b.lives - a.lives)
                .map((p) => (
                  <div
                    key={p.userId}
                    className="flex items-center justify-between text-sm"
                  >
                    <span
                      className={
                        p.userId === game.winnerId
                          ? "text-amber-300 font-semibold"
                          : "text-white/65"
                      }
                    >
                      {p.userId === game.winnerId
                        ? "🏆 "
                        : p.isEliminated
                          ? "❌ "
                          : ""}
                      {p.name}
                    </span>
                    <LivesBar lives={p.lives} max={room.startingLives} />
                  </div>
                ))}
            </div>
          </div>
          <button
            onClick={() => router.push("/lobby")}
            className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-4 rounded-2xl font-semibold text-base transition-all"
          >
            Back to Lobby
          </button>
        </motion.div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────
  // Main board
  // ─────────────────────────────────────────────────────────────────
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
      {/* Background image */}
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

      {/* Noise texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
          zIndex: 0,
        }}
      />

      {/* Floating reactions */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        <AnimatePresence>
          {reactions.map((r) => (
            <motion.div
              key={r.id}
              initial={{ y: "85%", opacity: 0, scale: 0.8 }}
              animate={{ y: "15%", opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="absolute px-3 py-1.5 bg-black/70 backdrop-blur-sm rounded-full text-white text-xs font-semibold border border-white/20 whitespace-nowrap"
              style={{ left: `${r.x}%` }}
            >
              {r.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ── Header ───────────────────────────────────────────────────── */}
      <header className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <button
          onClick={() => router.push("/lobby")}
          className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border border-white/20 text-white/70 hover:text-white hover:bg-white/10 transition-all"
        >
          <ArrowLeft size={13} /> Lobby
        </button>

        <div className="flex flex-col items-center">
          <span className="text-sm font-bold text-white">🎴 {room.name}</span>
          <span className="text-[10px] text-white/40">
            Round {game.roundNumber} · {room.deckMode?.toUpperCase() ?? "MIXED"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {hasShield && (
            <motion.button
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              onClick={() =>
                act(() =>
                  playShield({ roomId: room._id, userId: currentUserId }),
                )
              }
              className="flex items-center gap-1 text-[10px] px-2 py-1.5 rounded-xl border border-emerald-500/40 bg-emerald-900/40 text-emerald-300"
            >
              <Shield size={11} /> Shield
            </motion.button>
          )}
          <button
            onClick={toggleMute}
            className="p-2 rounded-xl border border-white/20 text-white/70 hover:text-white hover:bg-white/10 transition-all"
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </div>
      </header>

      {/* ── Main content (flex column, fills remaining height) ───────── */}
      <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
        {/* ── Opponents ────────────────────────────────────────────────── */}
        <div className="flex justify-center gap-3 pt-3 pb-1 px-4 flex-wrap">
          {opponents.map((opp) => {
            const isTheirTurn =
              currentPlayerId === opp.userId && game.status === "active";
            const oppState = playerStates[opp.userId];

            return (
              <motion.div
                key={opp.userId}
                className={`flex flex-col items-center gap-1 p-2 rounded-2xl border backdrop-blur-sm transition-all
                  ${isTheirTurn ? "border-purple-500/60 bg-purple-900/30" : "border-white/10 bg-black/25"}
                  ${oppState === "eliminated" ? "opacity-40" : ""}
                  ${
                    needsTarget &&
                    oppState !== "eliminated" &&
                    opp.userId !== currentUserId
                      ? "cursor-pointer hover:border-red-400/60 hover:bg-red-900/20 ring-1 ring-red-500/30"
                      : ""
                  }
                `}
                onClick={() =>
                  needsTarget &&
                  oppState !== "eliminated" &&
                  setTargetPlayer(
                    opp.userId === targetPlayer ? null : opp.userId,
                  )
                }
                animate={isTheirTurn ? { scale: [1, 1.02, 1] } : {}}
                transition={{
                  duration: 1.5,
                  repeat: isTheirTurn ? Infinity : 0,
                }}
              >
                {targetPlayer === opp.userId && (
                  <div className="text-[9px] text-red-300 font-bold uppercase tracking-wider">
                    🎯 Targeted
                  </div>
                )}
                <span className="text-xs font-semibold text-white flex items-center gap-1">
                  {isTheirTurn && (
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                  )}
                  {opp.isBot ? "🤖" : "👤"} {opp.name}
                  {oppState === "eliminated" && (
                    <span className="text-[9px] text-red-400 ml-1">OUT</span>
                  )}
                </span>
                <LivesBar lives={opp.lives} max={room.startingLives} />
                <ClothingBar count={opp.clothingCount} />
              </motion.div>
            );
          })}
        </div>

        {/* ── Last action ticker ────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={game.lastAction ?? "start"}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="text-xs text-center px-4 py-1.5 mx-4 mt-1 rounded-xl border border-white/10 bg-black/25 backdrop-blur-sm text-white/55 truncate"
          >
            {game.lastAction ?? "Game started — draw a card!"}
          </motion.div>
        </AnimatePresence>

        {/* ── Card table: flex-1, relative positioning context ─────────────
            This is the KEY fix:
              • flex-1         → takes up all remaining vertical space
              • flex flex-col  → lets children be centered vertically
              • items-center   → centers card horizontally
              • justify-center → centers card vertically
              • relative       → anchors the absolute glow overlay
            TruthDareCard and DeckStack are plain block elements (200×280)
            that sit naturally in this flex center — no absolute trickery.
        ──────────────────────────────────────────────────────────────────── */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-4 relative">
          {/* Turn prompt — shown ABOVE the card */}
          <AnimatePresence mode="wait">
            {isMyTurn && game.phase === "draw" && (
              <motion.div
                key="myturn"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm font-bold mb-4 px-5 py-1.5 rounded-full border"
                style={{
                  background: "rgba(168,85,247,0.2)",
                  borderColor: "#a855f7",
                  color: "#d8b4fe",
                  boxShadow: "0 0 20px rgba(168,85,247,0.3)",
                }}
              >
                ✨ Your turn — tap the card!
              </motion.div>
            )}
            {!isMyTurn && game.phase === "draw" && (
              <motion.div
                key="waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs text-white/40 mb-4"
              >
                Waiting for{" "}
                {players.find((p) => p.userId === currentPlayerId)?.name ??
                  "player"}
                ...
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Card spotlight area ───────────────────────────────────────
              position:relative here so the glow div (position:absolute)
              expands around the card without affecting layout.
              The card itself is a normal flex child — no absolute pos.
          ──────────────────────────────────────────────────────────────── */}
          <div className="relative flex items-center justify-center">
            {/* Ambient glow — absolutely positioned within this relative div */}
            {isRevealed && cfg && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  position: "absolute",
                  inset: -40,
                  borderRadius: 60,
                  zIndex: 0,
                  background: `radial-gradient(ellipse at center, ${cfg.glow} 0%, transparent 68%)`,
                  pointerEvents: "none",
                }}
              />
            )}

            {/* Deck stack ghost — shown behind when no card is drawn yet */}
            {game.phase === "draw" && !currentCard && (
              <div style={{ position: "absolute", zIndex: 0 }}>
                <DeckStack />
              </div>
            )}

            {/* The card — sits naturally in the flex center, z-index above glow */}
            <div style={{ position: "relative", zIndex: 1 }}>
              <TruthDareCard
                card={currentCard}
                isRevealed={isRevealed && !!currentCard}
                canDraw={isMyTurn && game.phase === "draw"}
                onDraw={() =>
                  act(() =>
                    drawCardMut({ roomId: room._id, userId: currentUserId }),
                  )
                }
                loading={loading}
              />
            </div>
          </div>

          {/* ── Forfeit draw prompt ───────────────────────────────────────── */}
          {game.phase === "forfeit" && isMyTurn && !currentCard && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 rounded-2xl border-2 border-gray-500/60 bg-gradient-to-br from-gray-900/80 to-gray-800/60 text-center w-full max-w-xs"
            >
              <p className="text-white font-semibold mb-1 text-sm">
                💀 Hit 0 Lives — draw your Forfeit!
              </p>
              <p className="text-white/50 text-xs mb-3">
                Complete it to re-enter with 3 lives.
              </p>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  act(() =>
                    drawForfeit({ roomId: room._id, userId: currentUserId }),
                  )
                }
                disabled={loading}
                className="w-full py-3 rounded-2xl bg-gray-700/80 border border-gray-500/40 text-white font-bold text-sm hover:bg-gray-600/80 disabled:opacity-40 transition-all"
              >
                💀 Draw Forfeit Card
              </motion.button>
            </motion.div>
          )}

          {/* ── Action buttons — slide up after flip ──────────────────────── */}
          <AnimatePresence>
            {isRevealed && currentCard && isMyTurn && (
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{
                  delay: 0.42,
                  type: "spring",
                  stiffness: 300,
                  damping: 28,
                }}
                className="w-full max-w-xs mt-4"
              >
                {/* Target hint for special cards */}
                {needsTarget && (
                  <div className="mb-2 p-2 rounded-xl bg-white/5 border border-white/10 text-center">
                    <p className="text-[10px] text-white/50">
                      {targetPlayer
                        ? `🎯 Targeting: ${players.find((p) => p.userId === targetPlayer)?.name}`
                        : "Tap a player above to target them"}
                    </p>
                  </div>
                )}

                {/* Special card */}
                {currentCard.type === "special" && (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      act(() =>
                        resolveSpecial({
                          roomId: room._id,
                          userId: currentUserId,
                          targetUserId: targetPlayer ?? undefined,
                        }),
                      )
                    }
                    disabled={loading || (needsTarget && !targetPlayer)}
                    className="w-full py-3.5 rounded-2xl font-bold text-sm transition-all disabled:opacity-40"
                    style={{
                      background: `${cfg?.accent}22`,
                      border: `1px solid ${cfg?.accent}55`,
                      color: cfg?.accent,
                    }}
                  >
                    ⭐ Activate Card!
                  </motion.button>
                )}

                {/* Forfeit card */}
                {currentCard.type === "forfeit" && (
                  <div className="flex gap-2">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        act(() =>
                          resolveForfeit({
                            roomId: room._id,
                            userId: currentUserId,
                            outcome: "complete",
                          }),
                        )
                      }
                      disabled={loading}
                      className="flex-1 py-3.5 rounded-2xl bg-emerald-900/60 border border-emerald-500/40 text-emerald-200 font-bold text-sm hover:bg-emerald-900/80 disabled:opacity-40 transition-all"
                    >
                      ✅ Done! (+3 lives)
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        act(() =>
                          resolveForfeit({
                            roomId: room._id,
                            userId: currentUserId,
                            outcome: "refuse",
                          }),
                        )
                      }
                      disabled={loading}
                      className="flex-1 py-3.5 rounded-2xl bg-red-900/60 border border-red-500/40 text-red-200 font-bold text-sm hover:bg-red-900/80 disabled:opacity-40 transition-all"
                    >
                      ❌ Refuse (Out)
                    </motion.button>
                  </div>
                )}

                {/* Truth or Dare */}
                {(currentCard.type === "truth" ||
                  currentCard.type === "dare") && (
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          act(() =>
                            resolveChallenge({
                              roomId: room._id,
                              userId: currentUserId,
                              outcome: "complete",
                            }),
                          )
                        }
                        disabled={loading}
                        className="flex-1 py-3.5 rounded-2xl bg-emerald-900/60 border border-emerald-500/40 text-emerald-200 font-bold text-sm hover:bg-emerald-900/80 disabled:opacity-40 transition-all"
                      >
                        ✅ Done it!
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          act(() =>
                            resolveChallenge({
                              roomId: room._id,
                              userId: currentUserId,
                              outcome: "fail",
                            }),
                          )
                        }
                        disabled={loading}
                        className="flex-1 py-3.5 rounded-2xl bg-orange-900/60 border border-orange-500/40 text-orange-200 font-bold text-sm hover:bg-orange-900/80 disabled:opacity-40 transition-all"
                      >
                        💥 Failed (-2)
                      </motion.button>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        act(() =>
                          resolveChallenge({
                            roomId: room._id,
                            userId: currentUserId,
                            outcome: "decline",
                          }),
                        )
                      }
                      disabled={loading}
                      className="w-full py-3 rounded-2xl bg-purple-900/60 border border-purple-500/40 text-purple-200 font-semibold text-sm hover:bg-purple-900/80 disabled:opacity-40 transition-all"
                    >
                      🚫 Decline (remove clothing)
                    </motion.button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Waiting message for other players when card is shown */}
            {isRevealed && currentCard && !isMyTurn && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-3 text-center text-white/40 text-xs"
              >
                Waiting for{" "}
                {players.find((p) => p.userId === currentPlayerId)?.name ??
                  "player"}
                ...
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── My stats panel ────────────────────────────────────────────── */}
        <div
          className="relative border-t border-white/10 bg-black/40 backdrop-blur-md px-4 pt-3 pb-4"
          style={{ boxShadow: "0 -8px 32px rgba(0,0,0,0.5)" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/35">
                {myPlayer?.name ?? "You"}
              </span>
              <LivesBar lives={myPlayer?.lives ?? 0} max={room.startingLives} />
              <ClothingBar count={myPlayer?.clothingCount ?? 0} />
            </div>

            {/* Held special cards */}
            {myHeld.length > 0 && (
              <div className="flex gap-1 flex-wrap justify-end">
                {myHeld.map((c, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1 text-[9px] px-1.5 py-1 rounded-lg bg-emerald-900/40 border border-emerald-500/30 text-emerald-300"
                  >
                    🛡️ {c.toUpperCase()}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
