// // ─────────────────────────────────────────────────────────────────────
// // cards.ts  —  Full card deck for Stripped Down
// // Import this wherever you need to build / shuffle the deck
// // ─────────────────────────────────────────────────────────────────────

// export type CardType = "truth" | "dare" | "special" | "forfeit";
// export type CardCategory = "mild" | "spicy";
// export type SpecialSubtype =
//   | "skip"
//   | "reverse"
//   | "double_down"
//   | "shield"
//   | "strip_bomb"
//   | "life_steal"
//   | "swap_cards"
//   | "group_vote"
//   | "wild"
//   | "lightning";

// export interface GameCard {
//   id: string;
//   type: CardType;
//   category?: CardCategory; // only for truth/dare
//   subtype?: SpecialSubtype; // only for special
//   text: string;
//   emoji: string;
// }

// // ── Mild Truths ────────────────────────────────────────────────────
// const MILD_TRUTHS: Omit<GameCard, "id">[] = [
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the most embarrassing thing you've Googled?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the worst fashion choice you ever made?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "Have you ever lied to get out of plans?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the most childish thing you still do?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's your most bizarre nickname and where did it come from?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the weirdest food combination you actually enjoy?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "Have you ever fallen asleep somewhere really embarrassing?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's your most embarrassing autocorrect fail?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's one habit you have that you'd hate someone to see?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "Have you ever pretended to be busy to avoid someone?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the longest you've gone without showering?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the most useless talent you have?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "Have you ever blamed someone else for something you did?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the most embarrassing song on your playlist right now?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "Have you ever walked into a glass door or window?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's something you've never told your family about yourself?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the most recent lie you told, and who did you tell it to?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's one thing you pretend to like just to fit in?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "Have you ever sent a text to the wrong person? What did it say?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the dumbest dare you've ever accepted in your life?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What was your most embarrassing moment at school or work?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's one thing you own that you're secretly ashamed of?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "Have you ever laughed at an inappropriate moment? What happened?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's a rumour you've heard about yourself?",
//   },
//   {
//     type: "truth",
//     category: "mild",
//     emoji: "🟥",
//     text: "What's the pettiest thing you've ever done to get back at someone?",
//   },
// ];

// // ── Spicy Truths ───────────────────────────────────────────────────
// const SPICY_TRUTHS: Omit<GameCard, "id">[] = [
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Have you ever had a crush on someone in this room?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's the most embarrassing thing you've done to impress someone you liked?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "If you had to kiss one person in this room, who would it be?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's something you find attractive but would never admit in public?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Have you ever snooped through someone else's phone or messages?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's the most scandalous secret you're keeping right now?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's your wildest first-date story?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Have you ever pretended to be in a relationship to get out of an awkward situation?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's the most jealous you've ever been?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Have you ever liked someone's old photos just to get their attention?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's the boldest move you've ever made on someone you liked?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's one thing you've done that you'd be mortified if your family found out?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Have you ever told a really convincing lie that you're still proud of?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's the most you've ever drunk, and what happened?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What is your biggest ick in a partner?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's your most controversial opinion about relationships?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's the most rebellious thing you've ever done?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Have you ever been attracted to someone you shouldn't have been?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's the worst thing you've done when nobody was watching?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Have you ever ghosted someone? Do you regret it?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's something you've done that you've never confessed to anyone?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "If your search history was shown to everyone right now, what would be most shocking?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's your relationship dealbreaker?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Have you ever caught yourself falling for a friend? What happened?",
//   },
//   {
//     type: "truth",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "What's the most embarrassing thing you've done for attention?",
//   },
// ];

// // ── Mild Dares ─────────────────────────────────────────────────────
// const MILD_DARES: Omit<GameCard, "id">[] = [
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Do your best impression of someone in the room — they have to guess who.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Let the group choose an accent — speak in it for the next 3 rounds.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Call the last person you texted and sing Happy Birthday — no explanation.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Post a cryptic 'I have something to say...' story on Instagram with no follow-up.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Eat a spoonful of the spiciest sauce available.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Do 15 press-ups right now.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Let the group go through your camera roll for 30 seconds.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Do your best celebrity impression — group votes if it passes.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Send a GIF of your choice to your mum or dad right now.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Allow someone to post one Instagram story from your account.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Mimic the person to your left for the next 2 rounds.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Try to lick your elbow for 10 seconds.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Tell the group an embarrassing story about yourself in under 60 seconds.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Do the worm (or attempt it) on the floor.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Let the group pick a profile photo for your WhatsApp for the rest of the night.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Talk in third person for the next 3 rounds.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Do your best catwalk strut across the room.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Read your last 3 WhatsApp messages aloud to the group.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Let someone draw a moustache on your face with eyeliner.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Call a friend and convince them you've just seen a celebrity.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Eat something from the kitchen with eyes closed — group chooses what.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Act out a full movie scene using only sound effects.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Do the floss for 30 seconds — no stopping.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Swap an item of clothing with the person to your right for 2 rounds.",
//   },
//   {
//     type: "dare",
//     category: "mild",
//     emoji: "🟦",
//     text: "Make a funny face and hold it for 1 minute if the group votes yes.",
//   },
// ];

// // ── Spicy Dares ────────────────────────────────────────────────────
// const SPICY_DARES: Omit<GameCard, "id">[] = [
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Give someone in the room a 30-second shoulder massage.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Let the person to your left scroll through your texts for 20 seconds.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Text your most recent ex exactly: 'I keep thinking about you lately.'",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Do your most seductive walk across the room.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Whisper something genuinely flattering in the ear of the person to your right.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Trade an item of clothing with anyone in the room for the rest of the game.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Sit on someone's lap of the group's choosing for the next 2 rounds.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Give someone a 60-second hand or foot massage.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Match with someone on a dating app and send one message — live, in front of everyone.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Let the group go through your sent messages for 30 seconds.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Do a 60-second stand-up comedy set about a relationship — true stories only.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Text someone in your contacts 'I miss you' without saying who you are.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Demonstrate your best flirting technique on an inanimate object.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Read your most cringe-worthy sent text aloud to the whole group.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Allow the group to set your dating app bio for the night.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Dance with no music for 45 seconds like nobody is watching — but everyone is.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Reveal your most used emoji and explain what it really means in your chats.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Send a voice note to someone in the group saying something genuinely kind.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Go around the room and give every person a brutally honest one-word description.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Text the 5th contact in your phone 'We need to talk' — no context.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Pretend you're confessing something scandalous to a priest — improvise the whole thing.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Do a 30-second scene: you've just found out your partner has a secret.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Let the group pose you for a photo and post it wherever they choose.",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Demonstrate the worst kiss you've ever experienced (on your hand).",
//   },
//   {
//     type: "dare",
//     category: "spicy",
//     emoji: "🌶️",
//     text: "Do your best 'walk of shame' impression from the front door to your seat.",
//   },
// ];

// // ── Special Cards (3 copies each) ─────────────────────────────────
// const SPECIAL_DEFS: Array<{
//   subtype: SpecialSubtype;
//   emoji: string;
//   text: string;
// }> = [
//   {
//     subtype: "skip",
//     emoji: "⏭️",
//     text: "SKIP — Play on any player before their turn. They lose their turn this round.",
//   },
//   {
//     subtype: "reverse",
//     emoji: "🔄",
//     text: "REVERSE — Instantly flip the play direction (clockwise ↔ counter-clockwise).",
//   },
//   {
//     subtype: "double_down",
//     emoji: "🃏",
//     text: "DOUBLE DOWN — Target any player. They must draw 2 cards next turn and complete both.",
//   },
//   {
//     subtype: "shield",
//     emoji: "🛡️",
//     text: "SHIELD — Keep secret. Play at any time to block one Life loss. Single use.",
//   },
//   {
//     subtype: "strip_bomb",
//     emoji: "💀",
//     text: "STRIP BOMB — Target any player. They remove 1 clothing item OR complete a blind Dare.",
//   },
//   {
//     subtype: "life_steal",
//     emoji: "💡",
//     text: "LIFE STEAL — Steal 2 Lives from any player and add them to your total.",
//   },
//   {
//     subtype: "swap_cards",
//     emoji: "🔀",
//     text: "SWAP CARDS — Choose any two players. Their drawn card types are swapped.",
//   },
//   {
//     subtype: "group_vote",
//     emoji: "🎯",
//     text: "GROUP VOTE — Draw a Dare. The group votes on who has to do it instead of you.",
//   },
//   {
//     subtype: "wild",
//     emoji: "❓",
//     text: "WILD CARD — You pick: Truth, Dare, or Forfeit. Make it up or draw from any pile.",
//   },
//   {
//     subtype: "lightning",
//     emoji: "⚡",
//     text: "LIGHTNING — Everyone answers the same Truth or attempts the same Dare. Bravest gets 1 Life back.",
//   },
// ];

// // ── Forfeits ───────────────────────────────────────────────────────
// const FORFEITS: Omit<GameCard, "id">[] = [
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Down your drink in one — the group fills it.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Allow the group to post one story on your Instagram with no vetoing.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Text your most recent ex a voice note. The group decides what you say.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Eat the hottest thing available — no milk allowed for 5 minutes.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Stand up and give a 2-minute speech about why you're the best person here.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Let the group give you a complete makeover with whatever is available.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Call any contact and confess a fake (but believable) scandal.",
//   },
//   { type: "forfeit", emoji: "💀", text: "Lick the sole of your own shoe." },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Perform a 60-second dramatic monologue about tonight's events so far.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Sit in silence for the next 3 full rounds — no reactions, no playing cards.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Wear something ridiculous as a hat for the rest of the game.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Let the group write a message on your arm with marker that must stay until the end.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Do 20 jumping jacks while singing a song the group picks.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Confess something you've never told anyone in this room before — no lies.",
//   },
//   {
//     type: "forfeit",
//     emoji: "💀",
//     text: "Let the group add and send one tweet or post from your account.",
//   },
// ];

// // ── Build deck function ────────────────────────────────────────────
// function shuffle<T>(arr: T[]): T[] {
//   const a = [...arr];
//   for (let i = a.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [a[i], a[j]] = [a[j], a[i]];
//   }
//   return a;
// }

// export function buildDeck(mode: "mild" | "spicy" | "mixed"): GameCard[] {
//   const truths =
//     mode === "mild"
//       ? MILD_TRUTHS
//       : mode === "spicy"
//         ? SPICY_TRUTHS
//         : [...MILD_TRUTHS, ...SPICY_TRUTHS];

//   const dares =
//     mode === "mild"
//       ? MILD_DARES
//       : mode === "spicy"
//         ? SPICY_DARES
//         : [...MILD_DARES, ...SPICY_DARES];

//   // 3 copies of each special card
//   const specials: Omit<GameCard, "id">[] = SPECIAL_DEFS.flatMap((s) =>
//     Array(3).fill({
//       type: "special" as const,
//       subtype: s.subtype,
//       emoji: s.emoji,
//       text: s.text,
//     }),
//   );

//   const rawDeck = [...truths, ...dares, ...specials];
//   return shuffle(rawDeck).map((card, i) => ({
//     ...card,
//     id: `card_${i}_${Date.now()}`,
//   }));
// }

// export function buildForfeitDeck(): GameCard[] {
//   return shuffle(FORFEITS).map((card, i) => ({
//     ...card,
//     id: `forfeit_${i}_${Date.now()}`,
//   }));
// }

// export const SPECIAL_META: Record<
//   SpecialSubtype,
//   { color: string; label: string; holdable: boolean }
// > = {
//   skip: { color: "#B7950B", label: "Skip", holdable: true },
//   reverse: { color: "#1E8449", label: "Reverse", holdable: false },
//   double_down: { color: "#1A5276", label: "Double Down", holdable: false },
//   shield: { color: "#566573", label: "Shield", holdable: true },
//   strip_bomb: { color: "#C0392B", label: "Strip Bomb", holdable: false },
//   life_steal: { color: "#6C3483", label: "Life Steal", holdable: false },
//   swap_cards: { color: "#CA6F1E", label: "Swap Cards", holdable: false },
//   group_vote: { color: "#B7950B", label: "Group Vote", holdable: false },
//   wild: { color: "#1E8449", label: "Wild Card", holdable: false },
//   lightning: { color: "#1A5276", label: "Lightning", holdable: false },
// };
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

// ── Mild Truths (50) ───────────────────────────────────────────────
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
  // New mild truths (25 more)
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most embarrassing thing you've done in front of a stranger?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What movie or TV show have you rewatched an embarrassing number of times?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever pretended to know something you had absolutely no clue about?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most ridiculous thing you've ever bought online at 2am?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's a totally irrational fear you have?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever snooped through someone's bathroom cabinet when visiting?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the worst excuse you've ever used to leave somewhere early?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What food could you eat every single day and never get bored of?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever laughed so hard something came out of your nose?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the worst gift you've ever received and what did you do with it?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's one thing you do when you're home alone that you'd never do in public?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most embarrassing thing a parent has said in front of your friends?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever been caught talking to yourself?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the worst haircut you've ever had?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's a weird superstition or ritual you actually follow?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever tripped or fallen in public? What happened next?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What subject were you absolutely terrible at in school?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the longest you've avoided doing something you really should have done?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever pretended not to see someone in public to avoid saying hello?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most embarrassing thing you've accidentally liked on social media?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most money you've wasted on something completely pointless?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "Have you ever cried at something totally embarrassing — an advert, a game show, a cartoon?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's your most embarrassing singing-in-the-car moment?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the funniest thing that's ever happened to you in a restaurant?",
  },
  {
    type: "truth",
    category: "mild",
    emoji: "🟥",
    text: "What's the most embarrassing thing you ever put on a CV or job application?",
  },
];

// ── Spicy Truths (50) ──────────────────────────────────────────────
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
  // New spicy truths (25 more)
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Who in this room would you most trust with a secret, and who would you trust least?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most extreme thing you've ever done to avoid an awkward conversation?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever pursued someone even after they weren't interested? How far did it go?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most private thing someone has accidentally found out about you?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most embarrassing thing that's ever happened on a night out?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever done something just to make an ex jealous?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most awkward situation you've ever been in with someone's parents?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most money you've spent trying to impress someone?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever faked an illness or emergency to get out of a date?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most dramatic breakup you've ever witnessed or been part of?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever said 'I love you' and not meant it?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most embarrassing voicemail or message you've ever left someone?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the worst thing someone has said about you that turned out to be true?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever kept talking to someone you knew wasn't right for you? Why?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most savage thing you've ever said in an argument?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever stolen something — even something tiny? What was it?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's a red flag in yourself that you know you have but haven't fixed?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Who was your worst kiss ever and what made it so bad?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever been the reason a friendship group fell apart?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most embarrassing thing you've done while drunk that you still cringe about?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the biggest lie you've told on a first date?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever read someone's diary, journal, or private notes without permission?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most childish thing you've done in a relationship?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "Have you ever told a secret you were sworn to keep? What happened?",
  },
  {
    type: "truth",
    category: "spicy",
    emoji: "🌶️",
    text: "What's the most cringe thing you've done on social media that you've since deleted?",
  },
];

// ── Mild Dares (50) ────────────────────────────────────────────────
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
  // New mild dares (25 more)
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do 20 star jumps while counting out loud in a fake accent.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Let the group write your next Instagram caption — post it now.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Narrate everything you do for the next 2 rounds like a nature documentary.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Attempt to moonwalk across the room. Group scores it out of 10.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Send a voice note to someone not in the room doing your best robot impression.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Sit with your arms crossed for the next 3 rounds — no uncrossing allowed.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Sing the next thing anyone says to you as if it's an opera.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Let the group rearrange your hair however they want and keep it that way for 3 rounds.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Text someone 'we need to talk' and then immediately follow up with a compliment.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do an impression of your favourite teacher or boss — group has to guess who.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Try to fit as many marshmallows (or grapes) in your mouth as possible.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Call someone random from your contacts and ask them what their favourite animal is.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do a 1-minute stand-up comedy routine about the room you're currently in.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Speak only in questions for the next 2 rounds — statements are not allowed.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Let someone in the group change your ringtone to whatever they want.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do your best impression of a news reporter breaking an urgent story about this game.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Eat a raw lemon slice without making a face. Group judges harshly.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Repeat everything the person to your left says for the next round.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do 10 squats while reciting the alphabet backwards.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Let someone choose a word you're not allowed to say for the next 3 rounds.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Draw a self-portrait in 60 seconds and show the group.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Do your best impression of a film trailer for tonight.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Go outside and shout 'I love Thursdays!' at full volume — even if it's not Thursday.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Let the group choose your phone wallpaper for the rest of the evening.",
  },
  {
    type: "dare",
    category: "mild",
    emoji: "🟦",
    text: "Balance something on your head and keep it there for the next full round.",
  },
];

// ── Spicy Dares (50) ───────────────────────────────────────────────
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
  // New spicy dares (25 more)
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Let the group read out your most recent DMs from any platform. They pick which ones.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Act out a dramatic argument with an imaginary ex — full emotion, full commitment.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Send a risky opening line to someone on a dating app — live and group-approved.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Give someone in the room an honest compliment that you'd normally be too embarrassed to say.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Let someone in the group send one text from your phone to whoever they choose.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Rank everyone in the room from most to least likely to get married first — out loud.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Reenact your worst date ever in under 90 seconds. Be as dramatic as you like.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Let someone in the group change your profile picture on any platform for one hour.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Call someone and tell them you've been thinking about them — say nothing else and hang up.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Go around the room and say one thing you genuinely respect about each person.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Describe your ideal partner — the group has 3 guesses at who you're secretly describing.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Demonstrate how you act when you're trying to impress someone you fancy.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Let the group pick any contact — you must send them a voice note right now.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Rate everyone in the room out of 10 for charisma. No equal scores allowed.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Do a dramatic reading of the last 5 messages in your most-used chat.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Text 'I think about you more than you know' to someone chosen by the group.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Let the group go through your Spotify or music app for 30 seconds — judge freely.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Impersonate each person in the room for 10 seconds each — harshest wins.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Send a 'wrong number?' text to someone the group picks, as if it was a mistake.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Act out a dramatic proposal to the person on your left. Make it convincing.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Tell the room who you'd couple up with if this were Love Island. Give reasons.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Let someone pick a contact and write your next text to them — you must send it.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Do your best impression of the person to your right trying to flirt.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Read out the last thing you searched on Google — then explain why.",
  },
  {
    type: "dare",
    category: "spicy",
    emoji: "🌶️",
    text: "Assign a Love Island role to everyone in the room (villain, romantic, comic relief, etc.).",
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

// ── Forfeits (30) ─────────────────────────────────────────────────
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
  {
    type: "forfeit",
    emoji: "💀",
    text: "Lick the sole of your own shoe.",
  },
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
  // New forfeits (15 more)
  {
    type: "forfeit",
    emoji: "💀",
    text: "Let the group give you a new name for the rest of the game. You must respond to it.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Call a family member and tell them you have 'big news' — then reveal it's that you love them.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Let the group go through your phone camera roll and show the most embarrassing photo to everyone.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Do your best impression of every person in the room, one after another, without stopping.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Let someone in the group send one message from your most-used chat app — they pick who and what.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Eat a full tablespoon of something unpleasant from the kitchen — group picks, you approve first.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Speak only in rhymes for the next 3 rounds. Any non-rhyming sentence costs you a life.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Let the group choreograph a 30-second dance and you must perform it perfectly right now.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Go live on any social media for 60 seconds — group decides what you do on it.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Write an apology text to someone you've wronged — not fake, not ironic. Group approves and you send it.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Let the group give you a dare that isn't on any card — you have 30 seconds to complete it.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Ring someone you haven't spoken to in over a year. You must talk for at least 60 seconds.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Do a full dramatic reading of your most embarrassing sent message — voices and all.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Let the group rate your dance moves live — you must dance for 90 seconds to whatever song they pick.",
  },
  {
    type: "forfeit",
    emoji: "💀",
    text: "Post a completely sincere, un-ironic compliment about each person in this room to your social media.",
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
