"use client";

import { useEffect, useRef, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useSoundManager } from "@/hooks/useSoundManager";
import { TruthDareGameBoard } from "../components/Truthdaregameboard";
import { WaitingRoom } from "../components/WaitingRoom";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Room {
  _id: Id<"rooms">;
  name: string;
  hostId: string;
  hostName: string;
  status: "waiting" | "playing" | "finished";
  maxPlayers: number;
  playerIds: string[];
  startingLives: number;
  deckMode: "mild" | "spicy" | "mixed";
  createdAt: number;
}

interface Player {
  _id: Id<"players">;
  userId: string;
  name: string;
  avatarUrl?: string;
  isBot: boolean;
  isReady: boolean;
  isConnected: boolean;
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
  doubleDrawActive: boolean;
}

type Stage = "creating" | "ready" | "error";

// ─── Bot weights ─────────────────────────────────────────────────────────────
// 60% complete · 25% fail · 15% decline
const BOT_WEIGHTS = { complete: 0.6, fail: 0.25, decline: 0.15 };

function botDecide(): "complete" | "fail" | "decline" {
  const r = Math.random();
  if (r < BOT_WEIGHTS.complete) return "complete";
  if (r < BOT_WEIGHTS.complete + BOT_WEIGHTS.fail) return "fail";
  return "decline";
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function PlayPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const createRoom = useMutation(api.rooms.createRoom);
  const addBot = useMutation(api.rooms.addBot);
  const startGame = useMutation(api.game.startGame);
  const drawCard = useMutation(api.game.drawCard);
  const resolveChallenge = useMutation(api.game.resolveChallenge);
  const resolveForfeit = useMutation(api.game.resolveForfeit);
  const drawForfeit = useMutation(api.game.drawForfeit);
  const resolveSpecial = useMutation(api.game.resolveSpecial);

  const [roomId, setRoomId] = useState<Id<"rooms"> | null>(null);
  const [stage, setStage] = useState<Stage>("creating");
  const [errorMsg, setErrorMsg] = useState("");
  const didRun = useRef(false);
  const prevStatus = useRef<string>("active");
  const botActing = useRef(false);

  const { play } = useSoundManager();

  const roomRaw = useQuery(api.rooms.getRoom, roomId ? { roomId } : "skip");
  const playersRaw = useQuery(
    api.rooms.getRoomPlayers,
    roomId ? { roomId } : "skip",
  );
  const gameRaw = useQuery(api.game.getGame, roomId ? { roomId } : "skip");

  const room = roomRaw as Room | null | undefined;
  const players = playersRaw as Player[] | undefined;
  const game = gameRaw as Game | null | undefined;

  // ── Auto-create room vs bot on mount ──────────────────────────────────────
  useEffect(() => {
    if (!isLoaded || !user || didRun.current) return;
    didRun.current = true;

    async function setup() {
      try {
        const newRoomId = await createRoom({
          name: `${user!.firstName ?? "Player"}'s Game`,
          hostId: user!.id,
          hostName: user!.firstName ?? user!.username ?? "Player",
          avatarUrl: user!.imageUrl,
          maxPlayers: 2,
          startingLives: 10,
          deckMode: "mixed",
        } as Parameters<typeof createRoom>[0]);
        await addBot({ roomId: newRoomId, requesterId: user!.id });
        await startGame({ roomId: newRoomId, requesterId: user!.id });
        setRoomId(newRoomId);
        setStage("ready");
      } catch (e: unknown) {
        setErrorMsg(e instanceof Error ? e.message : "Something went wrong");
        setStage("error");
      }
    }

    setup();
  }, [isLoaded, user, createRoom, addBot, startGame]);

  // ── Sound on game finish ──────────────────────────────────────────────────
  useEffect(() => {
    if (!game || !user) return;
    if (prevStatus.current !== "finished" && game.status === "finished") {
      play(game.winnerId === user.id ? "win" : "lose");
    }
    prevStatus.current = game.status ?? "active";
  }, [game?.status, game?.winnerId, user?.id, play]);

  // ── Bot AI — fires whenever it's the bot's turn ───────────────────────────
  useEffect(() => {
    if (!game || !players || !roomId) return;
    if (game.status !== "active") return;
    if (botActing.current) return;

    const currentPlayerId = game.playerOrder[game.currentPlayerIndex];
    const botPlayer = players.find(
      (p) => p.isBot && p.userId === currentPlayerId,
    );
    if (!botPlayer) return;

    botActing.current = true;

    const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

    async function botTurn() {
      try {
        if (!game || !roomId || !players) return;

        // ── Draw phase ────────────────────────────────────────────────────
        if (game.phase === "draw") {
          await delay(1200);
          await drawCard({ roomId, userId: botPlayer!.userId });
          return;
        }

        // ── Forfeit draw phase ────────────────────────────────────────────
        if (game.phase === "forfeit") {
          await delay(1500);
          await drawForfeit({ roomId, userId: botPlayer!.userId });
          return;
        }

        // ── Challenge phase — card type determines action ──────────────────
        if (game.phase === "challenge" && game.currentCard) {
          await delay(2000); // pause so player can read the card first
          const card = JSON.parse(game.currentCard);

          // Forfeit card — bot always completes (bots have no shame)
          if (card.type === "forfeit") {
            await resolveForfeit({
              roomId,
              userId: botPlayer!.userId,
              outcome: "complete",
            });
            return;
          }

          // Special card — bot activates, targets human for offensive specials
          if (card.type === "special") {
            const humanPlayer = players.find((p) => !p.isBot);
            const needsTarget = [
              "strip_bomb",
              "life_steal",
              "swap_cards",
            ].includes(card.subtype ?? "");
            await resolveSpecial({
              roomId,
              userId: botPlayer!.userId,
              targetUserId: needsTarget ? humanPlayer?.userId : undefined,
            });
            return;
          }

          // Truth or Dare — weighted random outcome
          const outcome = botDecide();
          await resolveChallenge({
            roomId,
            userId: botPlayer!.userId,
            outcome,
          });
          return;
        }
      } catch {
        // Silently ignore — game state will correct on next render
      } finally {
        botActing.current = false;
      }
    }

    botTurn();
  }, [game?.phase, game?.currentPlayerIndex, game?.currentCard, game?.status]);

  // ── Reset botActing ref when turn advances ────────────────────────────────
  useEffect(() => {
    botActing.current = false;
  }, [game?.currentPlayerIndex]);

  // ── Guards ────────────────────────────────────────────────────────────────
  if (isLoaded && !user) {
    router.push("/");
    return null;
  }

  if (stage === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <div className="text-5xl">⚠️</div>
        <p className="text-xl font-semibold text-black dark:text-white">
          Couldn&apos;t start the game
        </p>
        <p className="text-gray-500 dark:text-purple-300 text-sm">{errorMsg}</p>
        <button
          onClick={() => {
            didRun.current = false;
            setStage("creating");
          }}
          className="mt-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (stage === "creating" || !room || !players || !game || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <motion.div
          className="flex gap-3"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          {["🎴", "🎴", "🎴", "🎴"].map((s, i) => (
            <motion.span
              key={i}
              className="text-4xl"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }}
            >
              {s}
            </motion.span>
          ))}
        </motion.div>
        <p className="text-gray-500 dark:text-purple-300 text-lg font-medium">
          Setting up your game...
        </p>
      </div>
    );
  }

  if (room.status === "playing") {
    return (
      <TruthDareGameBoard
        room={room}
        game={game}
        players={players}
        currentUserId={user.id}
      />
    );
  }

  return <WaitingRoom room={room} players={players} currentUserId={user.id} />;
}
