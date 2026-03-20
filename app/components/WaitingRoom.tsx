"use client";
// ─────────────────────────────────────────────────────────────────────
// WaitingRoom.tsx  —  Updated for Stripped Down (Truth or Dare)
// Key changes vs poker version:
//   • Shows deck mode selector (Mild / Spicy / Mixed)
//   • Shows life count instead of clothing pieces
//   • Updated room info copy
// ─────────────────────────────────────────────────────────────────────

import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Bot,
  UserRound,
  Crown,
  Play,
  LogOut,
  Copy,
  Heart,
  Flame,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import { useSoundManager } from "@/hooks/useSoundManager";

const CLOTHING_EMOJI = ["👟", "👟", "🧦", "🧦", "👖", "👔", "👙"];

function LivesMini({ lives, max }: { lives: number; max: number }) {
  return (
    <div className="flex items-center gap-1">
      <Heart size={10} className="text-red-400" />
      <span className="text-xs font-bold text-white/70">
        {lives}/{max}
      </span>
    </div>
  );
}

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
  seatIndex: number;
}

interface Props {
  room: Room;
  players: Player[];
  currentUserId: string;
}

const DECK_MODES = [
  {
    value: "mild",
    label: "Mild",
    emoji: "😊",
    desc: "Safe for all groups",
    color: "emerald",
  },
  {
    value: "spicy",
    label: "Spicy",
    emoji: "🌶️",
    desc: "18+ adults only",
    color: "red",
  },
  {
    value: "mixed",
    label: "Mixed",
    emoji: "🎲",
    desc: "Best of both worlds",
    color: "purple",
  },
] as const;

export function WaitingRoom({ room, players, currentUserId }: Props) {
  const router = useRouter();
  const startGame = useMutation(api.game.startGame);
  const addBot = useMutation(api.rooms.addBot);
  const leaveRoom = useMutation(api.rooms.leaveRoom);
  const setReady = useMutation(api.rooms.setReady);
  const { play } = useSoundManager();

  const isHost = room.hostId === currentUserId;
  const myPlayer = players.find((p) => p.userId === currentUserId);
  const canStart = isHost && players.length >= 2;
  const prevPlayerCount = useRef(players.length);

  useEffect(() => {
    if (players.length > prevPlayerCount.current) play("roomJoin");
    prevPlayerCount.current = players.length;
  }, [players.length, play]);

  const handleStart = async () => {
    try {
      play("gameStart");
      await startGame({ roomId: room._id, requesterId: currentUserId });
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to start");
    }
  };

  const handleAddBot = async () => {
    try {
      play("buttonClick");
      await addBot({ roomId: room._id, requesterId: currentUserId });
      toast.success("Bot added!");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Failed to add bot");
    }
  };

  const handleLeave = async () => {
    await leaveRoom({ roomId: room._id, userId: currentUserId });
    router.push("/lobby");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    play("buttonClick");
    toast.success("Room link copied!");
  };

  const handleToggleReady = async () => {
    play("buttonClick");
    await setReady({
      roomId: room._id,
      userId: currentUserId,
      isReady: !myPlayer?.isReady,
    });
  };

  const modeInfo =
    DECK_MODES.find((m) => m.value === room.deckMode) ?? DECK_MODES[2];

  return (
    <div className="max-w-md mx-auto py-8 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-black dark:text-white">
            {room.name}
          </h1>
          <p className="text-sm text-gray-500 dark:text-emerald-400 mt-0.5">
            🎴 Stripped Down — Truth or Dare
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-1"
          onClick={handleLeave}
        >
          <LogOut size={14} /> Leave
        </Button>
      </div>

      {/* Room settings */}
      <motion.div
        className="p-4 rounded-2xl border border-gray-200 dark:border-purple-800 bg-white dark:bg-purple-950/40 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Deck mode badge */}
        <div
          className="flex items-center justify-center gap-2 mb-4 p-2.5 rounded-xl"
          style={{
            background:
              modeInfo.value === "mild"
                ? "rgba(16,185,129,0.15)"
                : modeInfo.value === "spicy"
                  ? "rgba(239,68,68,0.15)"
                  : "rgba(168,85,247,0.15)",
          }}
        >
          <span className="text-xl">{modeInfo.emoji}</span>
          <div className="text-center">
            <div className="text-sm font-bold text-white">
              {modeInfo.label} Mode
            </div>
            <div className="text-[10px] text-white/50">{modeInfo.desc}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm mb-3">
          <div className="text-center">
            <div className="text-gray-500 dark:text-purple-400 text-xs uppercase tracking-wider mb-1">
              Starting Lives
            </div>
            <div className="font-bold text-black dark:text-white text-lg flex items-center justify-center gap-1">
              {room.startingLives} <Heart size={14} className="text-red-400" />
            </div>
          </div>
          <div className="text-center">
            <div className="text-gray-500 dark:text-purple-400 text-xs uppercase tracking-wider mb-1">
              Max Players
            </div>
            <div className="font-bold text-black dark:text-white text-lg">
              {room.maxPlayers}
            </div>
          </div>
        </div>

        <p className="text-gray-500 dark:text-purple-300 text-sm text-center mb-3">
          Waiting for players... ({players.length}/{room.maxPlayers})
        </p>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-2 mx-auto"
          onClick={handleCopyLink}
        >
          <Copy size={14} /> Share Room Link
        </Button>
      </motion.div>

      {/* Players list */}
      <div className="p-4 rounded-2xl border border-gray-200 dark:border-purple-800 bg-white dark:bg-purple-950/40 mb-4 space-y-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-purple-300 mb-3">
          Players
        </h2>

        {players.map((player, i) => (
          <motion.div
            key={player._id}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-purple-900/30"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0"
              style={{
                background: player.isBot
                  ? "#4a4a6a"
                  : "linear-gradient(135deg, #7c3aed, #5b21b6)",
              }}
            >
              {player.isBot ? <Bot size={18} /> : <UserRound size={18} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm text-black dark:text-white truncate">
                  {player.name}
                </span>
                {player.userId === room.hostId && (
                  <Crown size={12} className="text-yellow-500 flex-shrink-0" />
                )}
                {player.isBot && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 dark:bg-purple-800 text-gray-600 dark:text-purple-300">
                    BOT
                  </span>
                )}
              </div>
              <div className="text-xs text-gray-500 dark:text-purple-400 flex items-center gap-2 mt-0.5">
                <span>Seat {player.seatIndex + 1}</span>
                <span>·</span>
                <LivesMini lives={player.lives} max={room.startingLives} />
              </div>
            </div>
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{
                background:
                  player.isReady || player.isBot ? "#22c55e" : "#d1d5db",
              }}
            />
          </motion.div>
        ))}

        {/* Empty slots */}
        {Array.from({ length: room.maxPlayers - players.length }).map(
          (_, i) => (
            <div
              key={`empty-${i}`}
              className="flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-gray-200 dark:border-purple-800"
            >
              <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-purple-900" />
              <span className="text-sm text-gray-400 dark:text-purple-400">
                Waiting for player...
              </span>
            </div>
          ),
        )}
      </div>

      {/* Rule reminder */}
      <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 mb-4">
        <p className="text-xs text-amber-700 dark:text-amber-300 font-semibold">
          🎴 Draw a card each turn. Complete challenges to keep your Lives. Fail
          = -2 Lives. Decline = remove clothing. Hit 0 Lives = strip + Forfeit
          card. Last player standing wins!
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {isHost ? (
          <>
            {players.length < room.maxPlayers && (
              <Button
                variant="outline"
                className="w-full flex items-center justify-center gap-2"
                onClick={handleAddBot}
              >
                <Bot size={16} /> Add AI Bot
              </Button>
            )}
            <Button
              className={`w-full py-6 text-lg flex items-center justify-center gap-2 ${canStart ? "bg-purple-600 hover:bg-purple-500 text-white" : "bg-gray-200 dark:bg-purple-900/30 text-gray-400 cursor-not-allowed"}`}
              onClick={canStart ? handleStart : undefined}
              disabled={!canStart}
            >
              <Play size={20} />
              {players.length < 2 ? "Need 2+ Players" : "Start Game 🎴"}
            </Button>
          </>
        ) : (
          <Button
            variant="outline"
            className="w-full py-6 text-lg"
            onClick={handleToggleReady}
          >
            {myPlayer?.isReady
              ? "✓ Ready! (click to unready)"
              : "Mark as Ready"}
          </Button>
        )}
      </div>

      {!isHost && (
        <p className="text-center text-sm mt-4 text-gray-500 dark:text-purple-400">
          Waiting for host to start the game...
        </p>
      )}
    </div>
  );
}
