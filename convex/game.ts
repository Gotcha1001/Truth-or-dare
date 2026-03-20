/* eslint-disable @typescript-eslint/no-explicit-any */
import { v } from "convex/values";
import { mutation, query, internalMutation } from "./_generated/server";
import { internal } from "./_generated/api";
import { Id } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { buildDeck, buildForfeitDeck, GameCard } from "./cards";

// ─────────────────────────────────────────────────────────────────────
// 🎴  STRIPPED DOWN — Truth or Dare Game Engine
// ─────────────────────────────────────────────────────────────────────

const STARTING_LIVES = 10;
const STARTING_CLOTHING = 7;
const FAIL_LIVES_COST = 2;
const FORFEIT_LIVES_RESTORE = 3;

// ── Queries ──────────────────────────────────────────────────────────

export const getGame = query({
  args: { roomId: v.id("rooms") },
  handler: async (ctx, { roomId }) =>
    ctx.db
      .query("games")
      .withIndex("by_room", (q) => q.eq("roomId", roomId))
      .order("desc")
      .first(),
});

export const getFinishedGames = query({
  handler: async (ctx) =>
    ctx.db
      .query("games")
      .filter((q) => q.eq(q.field("status"), "finished"))
      .order("desc")
      .take(100),
});

export const getFinishedGamesForUser = query({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const all = await ctx.db
      .query("games")
      .filter((q) => q.eq(q.field("status"), "finished"))
      .order("desc")
      .take(300);
    return all.filter((g) => g.playerOrder.includes(userId));
  },
});

// ── Start game ───────────────────────────────────────────────────────

export const startGame = mutation({
  args: { roomId: v.id("rooms"), requesterId: v.string() },
  handler: async (ctx, { roomId, requesterId }) => {
    const room = await ctx.db.get(roomId);
    if (!room) throw new Error("Room not found");
    if (room.hostId !== requesterId) throw new Error("Only host can start");
    if (room.playerIds.length < 2) throw new Error("Need at least 2 players");

    const players = await ctx.db
      .query("players")
      .withIndex("by_room", (q) => q.eq("roomId", roomId))
      .collect();

    const sorted = players.sort((a, b) => a.seatIndex - b.seatIndex);
    const playerOrder = sorted.map((p) => p.userId);
    const playerStates: Record<string, string> = {};
    sorted.forEach((p) => {
      playerStates[p.userId] = "active";
    });

    const deck = buildDeck(room.deckMode ?? "mixed");
    const forfeitDeck = buildForfeitDeck();

    await ctx.db.insert("games", {
      roomId,
      deck: JSON.stringify(deck),
      discardPile: JSON.stringify(forfeitDeck), // forfeits stored in discard field w/ type="forfeit"
      phase: "draw",
      currentPlayerIndex: 0,
      playerOrder,
      turnDirection: "clockwise",
      currentCard: undefined,
      playerStates: JSON.stringify(playerStates),
      pendingVote: undefined,
      pendingLightning: undefined,
      doubleDrawActive: false,
      lastAction: `Game started! ${sorted[0].name} goes first. 🎴`,
      actionLog: JSON.stringify([]),
      winnerId: undefined,
      status: "active",
      roundNumber: 1,
      createdAt: Date.now(),
    });

    await ctx.db.patch(roomId, { status: "playing" });
  },
});

// ── Draw card ────────────────────────────────────────────────────────

export const drawCard = mutation({
  args: { roomId: v.id("rooms"), userId: v.string() },
  handler: async (ctx, { roomId, userId }) => {
    const game = await getLatestGame(ctx, roomId);
    if (!game || game.status !== "active") throw new Error("No active game");
    if (game.phase !== "draw") throw new Error("Not draw phase");

    const currentPlayerId = game.playerOrder[game.currentPlayerIndex];
    if (currentPlayerId !== userId) throw new Error("Not your turn");

    const deck = JSON.parse(game.deck) as GameCard[];
    const discard = JSON.parse(game.discardPile) as GameCard[];
    const playerStates = JSON.parse(game.playerStates) as Record<
      string,
      string
    >;

    if (playerStates[userId] === "eliminated")
      throw new Error("You are eliminated");

    // Reshuffle if needed (excluding forfeits)
    let mainDeck = deck.filter((c) => c.type !== "forfeit");
    if (mainDeck.length === 0) {
      const discardedMain = discard.filter((c) => c.type !== "forfeit");
      mainDeck = shuffle(discardedMain);
    }

    const drawnCard = mainDeck.pop()!;
    const remainingDeck = [
      ...mainDeck,
      ...deck.filter((c) => c.type === "forfeit"),
    ];

    const player = await getPlayerDoc(ctx, userId, roomId);

    // Shield cards → go to hand, not table
    if (drawnCard.type === "special" && drawnCard.subtype === "shield") {
      const held: string[] = JSON.parse(player?.heldCards ?? "[]");
      held.push("shield");
      if (player)
        await ctx.db.patch(player._id, { heldCards: JSON.stringify(held) });

      await ctx.db.patch(game._id, {
        deck: JSON.stringify(remainingDeck),
        lastAction: `🛡️ ${getPlayerName(ctx, userId, roomId)} drew a SHIELD card — added to hand secretly!`,
        currentCard: undefined,
      });

      // Advance turn since shield goes to hand
      await advanceTurn(
        ctx,
        game._id,
        game.playerOrder,
        game.currentPlayerIndex,
        game.turnDirection,
        playerStates,
      );
      return;
    }

    await ctx.db.patch(game._id, {
      deck: JSON.stringify(remainingDeck),
      phase: "challenge",
      currentCard: JSON.stringify(drawnCard),
      lastAction: `🎴 Card drawn...`,
    });
  },
});

// ── Resolve challenge (complete / fail / decline) ────────────────────

export const resolveChallenge = mutation({
  args: {
    roomId: v.id("rooms"),
    userId: v.string(),
    outcome: v.union(
      v.literal("complete"),
      v.literal("fail"),
      v.literal("decline"),
    ),
  },
  handler: async (ctx, { roomId, userId, outcome }) => {
    const game = await getLatestGame(ctx, roomId);
    if (!game || game.status !== "active") throw new Error("No active game");
    if (game.phase !== "challenge") throw new Error("No active challenge");

    const currentPlayerId = game.playerOrder[game.currentPlayerIndex];
    if (currentPlayerId !== userId) throw new Error("Not your turn");

    const player = await getPlayerDoc(ctx, userId, roomId);
    if (!player) throw new Error("Player not found");

    const playerStates = JSON.parse(game.playerStates) as Record<
      string,
      string
    >;

    let newLives = player.lives;
    let newClothing = player.clothingCount;
    let msg = "";

    if (outcome === "complete") {
      msg = `✅ ${player.name} completed the challenge!`;
    } else if (outcome === "fail") {
      newLives = Math.max(0, player.lives - FAIL_LIVES_COST);
      msg = `💥 ${player.name} failed! -${FAIL_LIVES_COST} Lives (${newLives} remaining)`;
    } else {
      // decline → lose clothing
      newClothing = Math.max(0, player.clothingCount - 1);
      msg = `👀 ${player.name} declined! Removed 1 clothing item (${newClothing} remaining)`;
    }

    await ctx.db.patch(player._id, {
      lives: newLives,
      clothingCount: newClothing,
    });

    const discard = JSON.parse(game.discardPile) as GameCard[];
    const drawnCard = JSON.parse(game.currentCard!) as GameCard;
    discard.push(drawnCard);

    // Check if player hit 0 lives
    if (newLives <= 0 && outcome === "fail") {
      // Must strip fully first, then draw forfeit
      await ctx.db.patch(player._id, { clothingCount: 0 });
      await ctx.db.patch(game._id, {
        discardPile: JSON.stringify(discard),
        phase: "forfeit",
        currentCard: undefined,
        lastAction: `💀 ${player.name} hit 0 Lives! Strip fully and draw a Forfeit card...`,
      });
      return;
    }

    await ctx.db.patch(game._id, {
      discardPile: JSON.stringify(discard),
      phase: "consequence",
      currentCard: undefined,
      lastAction: msg,
    });

    await ctx.scheduler.runAfter(800, internal.game.advanceAfterConsequence, {
      roomId,
    });
  },
});

// ── Draw forfeit ─────────────────────────────────────────────────────

export const drawForfeit = mutation({
  args: { roomId: v.id("rooms"), userId: v.string() },
  handler: async (ctx, { roomId, userId }) => {
    const game = await getLatestGame(ctx, roomId);
    if (!game || game.phase !== "forfeit") throw new Error("Not forfeit phase");

    const currentPlayerId = game.playerOrder[game.currentPlayerIndex];
    if (currentPlayerId !== userId) throw new Error("Not your turn");

    const deck = JSON.parse(game.deck) as GameCard[];
    const discard = JSON.parse(game.discardPile) as GameCard[];

    let forfeits = deck.filter((c) => c.type === "forfeit");
    if (forfeits.length === 0) {
      forfeits = shuffle(discard.filter((c) => c.type === "forfeit"));
    }

    const forfeitCard = forfeits.pop()!;
    const remainingDeck = [
      ...deck.filter((c) => c.type !== "forfeit"),
      ...forfeits,
    ];

    await ctx.db.patch(game._id, {
      deck: JSON.stringify(remainingDeck),
      phase: "challenge",
      currentCard: JSON.stringify(forfeitCard),
      lastAction: `💀 Forfeit drawn...`,
    });
  },
});

// ── Resolve forfeit ──────────────────────────────────────────────────

export const resolveForfeit = mutation({
  args: {
    roomId: v.id("rooms"),
    userId: v.string(),
    outcome: v.union(v.literal("complete"), v.literal("refuse")),
  },
  handler: async (ctx, { roomId, userId, outcome }) => {
    const game = await getLatestGame(ctx, roomId);
    if (!game || game.status !== "active") throw new Error("No active game");

    const player = await getPlayerDoc(ctx, userId, roomId);
    if (!player) throw new Error("Player not found");

    const playerStates = JSON.parse(game.playerStates) as Record<
      string,
      string
    >;
    const discard = JSON.parse(game.discardPile) as GameCard[];
    const currentCard = JSON.parse(game.currentCard!) as GameCard;
    discard.push(currentCard);

    if (outcome === "refuse") {
      // Eliminated
      playerStates[userId] = "eliminated";
      await ctx.db.patch(player._id, { isEliminated: true });
      await ctx.db.patch(game._id, {
        playerStates: JSON.stringify(playerStates),
        discardPile: JSON.stringify(discard),
        currentCard: undefined,
        lastAction: `❌ ${player.name} refused the forfeit and is ELIMINATED from the game!`,
      });
    } else {
      // Restore lives
      await ctx.db.patch(player._id, {
        lives: FORFEIT_LIVES_RESTORE,
        isEliminated: false,
      });
      await ctx.db.patch(game._id, {
        discardPile: JSON.stringify(discard),
        currentCard: undefined,
        lastAction: `🎉 ${player.name} completed the forfeit! Re-entering with ${FORFEIT_LIVES_RESTORE} Lives!`,
      });
    }

    await ctx.scheduler.runAfter(800, internal.game.advanceAfterConsequence, {
      roomId,
    });
  },
});

// ── Play special card ────────────────────────────────────────────────

export const resolveSpecial = mutation({
  args: {
    roomId: v.id("rooms"),
    userId: v.string(),
    targetUserId: v.optional(v.string()),
  },
  handler: async (ctx, { roomId, userId, targetUserId }) => {
    const game = await getLatestGame(ctx, roomId);
    if (!game || game.status !== "active") throw new Error("No active game");
    if (game.phase !== "challenge") throw new Error("No active card");

    const currentPlayerId = game.playerOrder[game.currentPlayerIndex];
    if (currentPlayerId !== userId) throw new Error("Not your turn");

    const card = JSON.parse(game.currentCard!) as GameCard;
    const playerStates = JSON.parse(game.playerStates) as Record<
      string,
      string
    >;
    const discard = JSON.parse(game.discardPile) as GameCard[];
    discard.push(card);

    const player = await getPlayerDoc(ctx, userId, roomId);
    if (!player) throw new Error("Player not found");

    let msg = "";

    switch (card.subtype) {
      case "skip": {
        const nextIdx = getNextActiveIndex(
          game.playerOrder,
          game.currentPlayerIndex,
          playerStates,
        );
        const nextPlayerId = game.playerOrder[nextIdx];
        const nextPlayer = await getPlayerDoc(ctx, nextPlayerId, roomId);
        const skipIdx = getNextActiveIndex(
          game.playerOrder,
          nextIdx,
          playerStates,
        );
        msg = `⏭️ ${player.name} played SKIP — ${nextPlayer?.name ?? "next player"} loses their turn!`;
        await ctx.db.patch(game._id, {
          discardPile: JSON.stringify(discard),
          phase: "draw",
          currentCard: undefined,
          currentPlayerIndex: skipIdx,
          lastAction: msg,
        });
        return;
      }

      case "reverse": {
        const newDir =
          game.turnDirection === "clockwise" ? "counter" : "clockwise";
        msg = `🔄 ${player.name} played REVERSE — direction flipped to ${newDir}!`;
        await ctx.db.patch(game._id, {
          discardPile: JSON.stringify(discard),
          phase: "draw",
          currentCard: undefined,
          turnDirection: newDir,
          lastAction: msg,
        });
        await advanceTurn(
          ctx,
          game._id,
          game.playerOrder,
          game.currentPlayerIndex,
          newDir,
          playerStates,
        );
        return;
      }

      case "life_steal": {
        if (!targetUserId) throw new Error("Target required");
        const target = await getPlayerDoc(ctx, targetUserId, roomId);
        if (!target) throw new Error("Target not found");
        const stolen = Math.min(2, target.lives);
        const newTargetLives = Math.max(0, target.lives - stolen);
        const newPlayerLives = Math.min(STARTING_LIVES, player.lives + stolen);
        await ctx.db.patch(target._id, { lives: newTargetLives });
        await ctx.db.patch(player._id, { lives: newPlayerLives });
        msg = `💡 ${player.name} stole ${stolen} Lives from ${target.name}!`;
        break;
      }

      case "strip_bomb": {
        if (!targetUserId) throw new Error("Target required");
        const target = await getPlayerDoc(ctx, targetUserId, roomId);
        if (!target) throw new Error("Target not found");
        msg = `💀 ${player.name} launched a STRIP BOMB at ${target.name}! They must strip 1 item OR complete a blind Dare!`;
        // Target's choice resolved client-side via resolveChallenge
        break;
      }

      default:
        msg = `⭐ ${player.name} played ${card.subtype?.toUpperCase() ?? "SPECIAL"}!`;
    }

    await ctx.db.patch(game._id, {
      discardPile: JSON.stringify(discard),
      phase: "consequence",
      currentCard: undefined,
      lastAction: msg,
    });

    await ctx.scheduler.runAfter(800, internal.game.advanceAfterConsequence, {
      roomId,
    });
  },
});

// ── Play shield from hand ────────────────────────────────────────────

export const playShield = mutation({
  args: { roomId: v.id("rooms"), userId: v.string() },
  handler: async (ctx, { roomId, userId }) => {
    const player = await getPlayerDoc(ctx, userId, roomId);
    if (!player) throw new Error("Player not found");

    const held: string[] = JSON.parse(player.heldCards);
    const idx = held.indexOf("shield");
    if (idx === -1) throw new Error("No shield to play");

    held.splice(idx, 1);
    // Restore 2 lives (shield blocks one loss)
    const newLives = Math.min(STARTING_LIVES, player.lives + FAIL_LIVES_COST);
    await ctx.db.patch(player._id, {
      heldCards: JSON.stringify(held),
      lives: newLives,
    });

    const game = await getLatestGame(ctx, roomId);
    if (game) {
      await ctx.db.patch(game._id, {
        lastAction: `🛡️ ${player.name} used their SHIELD — life loss blocked!`,
      });
    }
  },
});

// ── Internal: advance turn after consequence ─────────────────────────

export const advanceAfterConsequence = internalMutation({
  args: { roomId: v.id("rooms") },
  handler: async (ctx, { roomId }) => {
    const game = await getLatestGame(ctx, roomId);
    if (!game || game.status !== "active") return;

    const playerStates = JSON.parse(game.playerStates) as Record<
      string,
      string
    >;

    // Check win condition: ≤1 active player
    const activePlayers = game.playerOrder.filter(
      (id) => playerStates[id] === "active",
    );
    if (activePlayers.length <= 1) {
      const winnerId = activePlayers[0] ?? game.playerOrder[0];
      await ctx.db.patch(game._id, {
        phase: "finished",
        status: "finished",
        winnerId,
        lastAction: `🏆 Game over! ${winnerId} wins!`,
      });
      await ctx.db.patch(roomId, { status: "finished" });
      return;
    }

    await advanceTurn(
      ctx,
      game._id,
      game.playerOrder,
      game.currentPlayerIndex,
      game.turnDirection,
      playerStates,
    );
  },
});

// ── Helpers ──────────────────────────────────────────────────────────

async function getLatestGame(ctx: MutationCtx | QueryCtx, roomId: Id<"rooms">) {
  return ctx.db
    .query("games")
    .withIndex("by_room", (q) => q.eq("roomId", roomId))
    .order("desc")
    .first();
}

async function getPlayerDoc(
  ctx: MutationCtx,
  userId: string,
  roomId: Id<"rooms">,
) {
  return ctx.db
    .query("players")
    .withIndex("by_user_room", (q) =>
      q.eq("userId", userId).eq("roomId", roomId),
    )
    .first();
}

async function getPlayerName(
  ctx: MutationCtx,
  userId: string,
  roomId: Id<"rooms">,
): Promise<string> {
  const p = await getPlayerDoc(ctx, userId, roomId);
  return p?.name ?? userId.slice(0, 8);
}

function getNextActiveIndex(
  playerOrder: string[],
  current: number,
  states: Record<string, string>,
  direction: "clockwise" | "counter" = "clockwise",
): number {
  const n = playerOrder.length;
  let next =
    direction === "clockwise" ? (current + 1) % n : (current - 1 + n) % n;
  let tries = 0;
  while (states[playerOrder[next]] === "eliminated" && tries < n) {
    next = direction === "clockwise" ? (next + 1) % n : (next - 1 + n) % n;
    tries++;
  }
  return next;
}

async function advanceTurn(
  ctx: MutationCtx,
  gameId: Id<"games">,
  playerOrder: string[],
  currentIdx: number,
  direction: "clockwise" | "counter",
  playerStates: Record<string, string>,
) {
  const nextIdx = getNextActiveIndex(
    playerOrder,
    currentIdx,
    playerStates,
    direction,
  );
  await ctx.db.patch(gameId, {
    phase: "draw",
    currentPlayerIndex: nextIdx,
    currentCard: undefined,
  });
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
