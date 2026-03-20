// ─────────────────────────────────────────────────────────────────────
// cards.ts  —  Full card deck for Stripped Down
// Import this wherever you need to build / shuffle the deck
// ─────────────────────────────────────────────────────────────────────

export type CardType = "truth" | "dare" | "special" | "forfeit";
export type CardCategory = "mild" | "spicy";
export type SpecialSubtype =
  | "skip"
  | "reverse"
  | "double_down"
  | "shield"
  | "strip_bomb"
  | "life_steal"
  | "swap_cards"
  | "group_vote"
  | "wild"
  | "lightning";

export interface GameCard {
  id: string;
  type: CardType;
  category?: CardCategory; // only for truth/dare
  subtype?: SpecialSubtype; // only for special
  text: string;
  emoji: string;
}

// ── Mild Truths ────────────────────────────────────────────────────
const MILD_TRUTHS: Omit<GameCard, "id">[] = [
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most embarrassing thing you've Googled?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the worst fashion choice you ever made?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever lied to get out of plans?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most childish thing you still do?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's your most bizarre nickname and where did it come from?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the weirdest food combination you actually enjoy?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever fallen asleep somewhere really embarrassing?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's your most embarrassing autocorrect fail?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's one habit you have that you'd hate someone to see?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever pretended to be busy to avoid someone?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the longest you've gone without showering?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most useless talent you have?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever blamed someone else for something you did?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most embarrassing song on your playlist right now?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever walked into a glass door or window?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's something you've never told your family about yourself?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most recent lie you told, and who did you tell it to?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's one thing you pretend to like just to fit in?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever sent a text to the wrong person? What did it say?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the dumbest dare you've ever accepted in your life?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What was your most embarrassing moment at school or work?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's one thing you own that you're secretly ashamed of?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever laughed at an inappropriate moment? What happened?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's a rumour you've heard about yourself?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the pettiest thing you've ever done to get back at someone?",
  },
];

// ── Spicy Truths ───────────────────────────────────────────────────
const SPICY_TRUTHS: Omit<GameCard, "id">[] = [
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever had a crush on someone in this room?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most embarrassing thing you've done to impress someone you liked?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "If you had to kiss one person in this room, who would it be?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's something you find attractive but would never admit in public?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever snooped through someone else's phone or messages?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most scandalous secret you're keeping right now?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's your wildest first-date story?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever pretended to be in a relationship to get out of an awkward situation?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most jealous you've ever been?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever liked someone's old photos just to get their attention?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the boldest move you've ever made on someone you liked?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's one thing you've done that you'd be mortified if your family found out?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever told a really convincing lie that you're still proud of?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most you've ever drunk, and what happened?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What is your biggest ick in a partner?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's your most controversial opinion about relationships?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most rebellious thing you've ever done?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever been attracted to someone you shouldn't have been?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the worst thing you've done when nobody was watching?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever ghosted someone? Do you regret it?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's something you've done that you've never confessed to anyone?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "If your search history was shown to everyone right now, what would be most shocking?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's your relationship dealbreaker?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever caught yourself falling for a friend? What happened?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most embarrassing thing you've done for attention?",
  },
];

// ── Mild Dares ─────────────────────────────────────────────────────
const MILD_DARES: Omit<GameCard, "id">[] = [
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do your best impression of someone in the room — they have to guess who.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Let the group choose an accent — speak in it for the next 3 rounds.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Call the last person you texted and sing Happy Birthday — no explanation.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Post a cryptic 'I have something to say...' story on Instagram with no follow-up.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Eat a spoonful of the spiciest sauce available.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do 15 press-ups right now.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Let the group go through your camera roll for 30 seconds.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do your best celebrity impression — group votes if it passes.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Send a GIF of your choice to your mum or dad right now.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Allow someone to post one Instagram story from your account.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Mimic the person to your left for the next 2 rounds.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Try to lick your elbow for 10 seconds.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Tell the group an embarrassing story about yourself in under 60 seconds.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do the worm (or attempt it) on the floor.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Let the group pick a profile photo for your WhatsApp for the rest of the night.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Talk in third person for the next 3 rounds.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do your best catwalk strut across the room.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Read your last 3 WhatsApp messages aloud to the group.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Let someone draw a moustache on your face with eyeliner.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Call a friend and convince them you've just seen a celebrity.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Eat something from the kitchen with eyes closed — group chooses what.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Act out a full movie scene using only sound effects.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do the floss for 30 seconds — no stopping.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Swap an item of clothing with the person to your right for 2 rounds.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Make a funny face and hold it for 1 minute if the group votes yes.",
  },
];

// ── Spicy Dares ────────────────────────────────────────────────────
const SPICY_DARES: Omit<GameCard, "id">[] = [
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Give someone in the room a 30-second shoulder massage.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Let the person to your left scroll through your texts for 20 seconds.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Text your most recent ex exactly: 'I keep thinking about you lately.'",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Do your most seductive walk across the room.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Whisper something genuinely flattering in the ear of the person to your right.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Trade an item of clothing with anyone in the room for the rest of the game.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Sit on someone's lap of the group's choosing for the next 2 rounds.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Give someone a 60-second hand or foot massage.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Match with someone on a dating app and send one message — live, in front of everyone.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Let the group go through your sent messages for 30 seconds.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Do a 60-second stand-up comedy set about a relationship — true stories only.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Text someone in your contacts 'I miss you' without saying who you are.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Demonstrate your best flirting technique on an inanimate object.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Read your most cringe-worthy sent text aloud to the whole group.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Allow the group to set your dating app bio for the night.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Dance with no music for 45 seconds like nobody is watching — but everyone is.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Reveal your most used emoji and explain what it really means in your chats.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Send a voice note to someone in the group saying something genuinely kind.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Go around the room and give every person a brutally honest one-word description.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Text the 5th contact in your phone 'We need to talk' — no context.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Pretend you're confessing something scandalous to a priest — improvise the whole thing.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Do a 30-second scene: you've just found out your partner has a secret.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Let the group pose you for a photo and post it wherever they choose.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Demonstrate the worst kiss you've ever experienced (on your hand).",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Do your best 'walk of shame' impression from the front door to your seat.",
  },
];

// ── Special Cards (3 copies each) ─────────────────────────────────
const SPECIAL_DEFS: Array<{
  subtype: SpecialSubtype;
  emoji: string;
  text: string;
}> = [
  {
    subtype: "skip",
    emoji: "⏭️",
    text: "SKIP — Play on any player before their turn. They lose their turn this round.",
  },
  {
    subtype: "reverse",
    emoji: "🔄",
    text: "REVERSE — Instantly flip the play direction (clockwise ↔ counter-clockwise).",
  },
  {
    subtype: "double_down",
    emoji: "🃏",
    text: "DOUBLE DOWN — Target any player. They must draw 2 cards next turn and complete both.",
  },
  {
    subtype: "shield",
    emoji: "🛡️",
    text: "SHIELD — Keep secret. Play at any time to block one Life loss. Single use.",
  },
  {
    subtype: "strip_bomb",
    emoji: "💀",
    text: "STRIP BOMB — Target any player. They remove 1 clothing item OR complete a blind Dare.",
  },
  {
    subtype: "life_steal",
    emoji: "💡",
    text: "LIFE STEAL — Steal 2 Lives from any player and add them to your total.",
  },
  {
    subtype: "swap_cards",
    emoji: "🔀",
    text: "SWAP CARDS — Choose any two players. Their drawn card types are swapped.",
  },
  {
    subtype: "group_vote",
    emoji: "🎯",
    text: "GROUP VOTE — Draw a Dare. The group votes on who has to do it instead of you.",
  },
  {
    subtype: "wild",
    emoji: "❓",
    text: "WILD CARD — You pick: Truth, Dare, or Forfeit. Make it up or draw from any pile.",
  },
  {
    subtype: "lightning",
    emoji: "⚡",
    text: "LIGHTNING — Everyone answers the same Truth or attempts the same Dare. Bravest gets 1 Life back.",
  },
];

// ── Forfeits ───────────────────────────────────────────────────────
const FORFEITS: Omit<GameCard, "id">[] = [
  {
    type: "forfeit",
    emoji: "💀",
    text: "Down your drink in one — the group fills it.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Allow the group to post one story on your Instagram with no vetoing.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Text your most recent ex a voice note. The group decides what you say.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Eat the hottest thing available — no milk allowed for 5 minutes.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Stand up and give a 2-minute speech about why you're the best person here.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Let the group give you a complete makeover with whatever is available.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Call any contact and confess a fake (but believable) scandal.",
  },
  { type: "forfeit", emoji: "💀", text: "Lick the sole of your own shoe." },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Perform a 60-second dramatic monologue about tonight's events so far.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Sit in silence for the next 3 full rounds — no reactions, no playing cards.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Wear something ridiculous as a hat for the rest of the game.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Let the group write a message on your arm with marker that must stay until the end.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Do 20 jumping jacks while singing a song the group picks.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Confess something you've never told anyone in this room before — no lies.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Let the group add and send one tweet or post from your account.",
  },
];

// ── Build deck function ────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildDeck(mode: "mild" | "spicy" | "mixed"): GameCard[] {
  const truths =
    mode === "mild"
      ? MILD_TRUTHS
      : mode === "spicy"
        ? SPICY_TRUTHS
        : [...MILD_TRUTHS, ...SPICY_TRUTHS];

  const dares =
    mode === "mild"
      ? MILD_DARES
      : mode === "spicy"
        ? SPICY_DARES
        : [...MILD_DARES, ...SPICY_DARES];

  // 3 copies of each special card
  const specials: Omit<GameCard, "id">[] = SPECIAL_DEFS.flatMap((s) =>
    Array(3).fill({
      type: "special" as const,
      subtype: s.subtype,
      emoji: s.emoji,
      text: s.text,
    }),
  );

  const rawDeck = [...truths, ...dares, ...specials];
  return shuffle(rawDeck).map((card, i) => ({
    ...card,
    id: `card_${i}_${Date.now()}`,
  }));
}

export function buildForfeitDeck(): GameCard[] {
  return shuffle(FORFEITS).map((card, i) => ({
    ...card,
    id: `forfeit_${i}_${Date.now()}`,
  }));
}

export const SPECIAL_META: Record<
  SpecialSubtype,
  { color: string; label: string; holdable: boolean }
> = {
  skip: { color: "#B7950B", label: "Skip", holdable: true },
  reverse: { color: "#1E8449", label: "Reverse", holdable: false },
  double_down: { color: "#1A5276", label: "Double Down", holdable: false },
  shield: { color: "#566573", label: "Shield", holdable: true },
  strip_bomb: { color: "#C0392B", label: "Strip Bomb", holdable: false },
  life_steal: { color: "#6C3483", label: "Life Steal", holdable: false },
  swap_cards: { color: "#CA6F1E", label: "Swap Cards", holdable: false },
  group_vote: { color: "#B7950B", label: "Group Vote", holdable: false },
  wild: { color: "#1E8449", label: "Wild Card", holdable: false },
  lightning: { color: "#1A5276", label: "Lightning", holdable: false },
};
