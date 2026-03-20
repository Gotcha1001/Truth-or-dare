import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// ─────────────────────────────────────────────────────────────────────
// 🎴 STRIPPED DOWN — Truth or Dare Card Game
//
// Rules:
//   • Each player starts with 10 Lives
//   • On your turn: draw a card (Truth / Dare / Special)
//   • Complete challenge → no consequence
//   • Fail → -2 Lives
//   • Decline → remove 1 clothing item
//   • Reach 0 Lives → strip fully + draw Forfeit card
//   • Refuse Forfeit → eliminated
//   • Complete Forfeit → re-enter with 3 Lives
//   • Last player remaining wins
//
// Card types: truth | dare | special | forfeit
// Special subtypes: skip | reverse | double_down | shield | strip_bomb |
//                   life_steal | swap_cards | group_vote | wild | lightning
// ─────────────────────────────────────────────────────────────────────

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    imageUrl: v.optional(v.string()),
    role: v.union(v.literal("admin"), v.literal("user")),
    createdAt: v.number(),
  }).index("by_clerk_id", ["clerkId"]),

  rooms: defineTable({
    name: v.string(),
    hostId: v.string(),
    hostName: v.string(),
    status: v.union(
      v.literal("waiting"),
      v.literal("playing"),
      v.literal("finished"),
    ),
    maxPlayers: v.number(),
    playerIds: v.array(v.string()),
    startingLives: v.number(), // default 10
    deckMode: v.union(
      v.literal("mild"),
      v.literal("spicy"),
      v.literal("mixed"),
    ),
    createdAt: v.number(),
  }).index("by_status", ["status"]),

  players: defineTable({
    roomId: v.id("rooms"),
    userId: v.string(),
    name: v.string(),
    avatarUrl: v.optional(v.string()),
    isBot: v.boolean(),
    isReady: v.boolean(),
    isConnected: v.boolean(),
    lives: v.number(),
    clothingCount: v.number(), // items remaining (starts 7)
    isEliminated: v.boolean(),
    seatIndex: v.number(),
    // JSON: array of special card subtypes held in hand e.g. ["shield","skip"]
    heldCards: v.string(),
  })
    .index("by_room", ["roomId"])
    .index("by_user_room", ["userId", "roomId"]),

  games: defineTable({
    roomId: v.id("rooms"),

    // ── Deck state ───────────────────────────────────────────────────
    // JSON: shuffled array of card objects { id, type, subtype?, category?, text }
    deck: v.string(),
    // JSON: cards that have been played/discarded
    discardPile: v.string(),

    // ── Current turn ─────────────────────────────────────────────────
    phase: v.union(
      v.literal("draw"), // waiting for current player to draw
      v.literal("challenge"), // card drawn, player must respond
      v.literal("consequence"), // player chose outcome (complete/fail/decline)
      v.literal("special"), // special card effect resolving
      v.literal("forfeit"), // player at 0 lives drawing forfeit
      v.literal("finished"), // game over
    ),
    currentPlayerIndex: v.number(),
    playerOrder: v.array(v.string()),
    turnDirection: v.union(v.literal("clockwise"), v.literal("counter")),

    // JSON: current card on the table { id, type, subtype?, category, text }
    currentCard: v.optional(v.string()),

    // JSON: { [playerId]: "active" | "eliminated" }
    playerStates: v.string(),

    // ── Special card resolution ───────────────────────────────────────
    // For group_vote: JSON { votes: { [playerId]: string }, targetOptions: string[] }
    pendingVote: v.optional(v.string()),
    // For lightning: JSON { responses: { [playerId]: boolean } }
    pendingLightning: v.optional(v.string()),
    // For double_down: whether the current player must draw 2
    doubleDrawActive: v.boolean(),

    // ── Log ──────────────────────────────────────────────────────────
    lastAction: v.optional(v.string()),
    actionLog: v.string(), // JSON array of last 10 actions

    // ── Results ──────────────────────────────────────────────────────
    winnerId: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("finished")),
    roundNumber: v.number(),
    createdAt: v.number(),
  }).index("by_room", ["roomId"]),

  messages: defineTable({
    roomId: v.id("rooms"),
    userId: v.string(),
    userName: v.string(),
    text: v.string(),
    createdAt: v.number(),
  }).index("by_room", ["roomId"]),
});
