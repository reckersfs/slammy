export type TrashTalkEvent =
  | "game_start"
  | "player_center"
  | "player_corner"
  | "ai_blocks"
  | "ai_wins"
  | "player_wins_vs_ai"
  | "player_wins_local"
  | "draw"
  | "slow_move"
  | "mid_game"
  | "first_move"
  | "player_edge";

const LINES: Record<TrashTalkEvent, readonly string[]> = {
  game_start: [
    "Oh, you think you can play? This is gonna be UGLY.",
    "Another victim walks in. Welcome to your FUNERAL.",
    "Sit down. Buckle up. You're about to get EMBARRASSED.",
    "Let me guess — you googled 'tic tac toe strategy' before this. CUTE.",
    "I've seen TOASTERS with better game sense than you.",
  ],
  player_center: [
    "WOW. Center square. Revolutionary. Did your grandma teach you that?",
    "Center? How BASIC. You probably also think water is wet.",
    "Ooh center, so STRATEGIC. I'm SHAKING. Not.",
    "Everyone picks center. You're not special. You're PREDICTABLE.",
  ],
  player_corner: [
    "A corner? How original. I've seen bots with more creativity.",
    "Corner play. Textbook. BORING. Try surprising me for once.",
    "Wow a corner. Next you'll tell me the earth is round. GROUNDBREAKING.",
    "You picked a corner like it's some galaxy brain move. IT'S NOT.",
  ],
  player_edge: [
    "An EDGE? Are you having a STROKE?",
    "Edge square. Bold strategy. By bold I mean TERRIBLE.",
    "Did you just... pick an edge? On PURPOSE? Wow. Just wow.",
    "An edge move. I'm not even mad, I'm just disappointed.",
  ],
  ai_blocks: [
    "DENIED. You thought I wouldn't see that? PATHETIC.",
    "Nice try, LOSER. Did you think I was sleeping?",
    "BLOCKED. Get that weak stuff OUT of here.",
    "You really thought that would work? EMBARRASSING.",
    "I SEE EVERYTHING. Your little plan is DEAD.",
    "SHUT. DOWN. Try harder. Actually, don't. You can't.",
  ],
  ai_wins: [
    "ABSOLUTELY DEMOLISHED. You never stood a chance. Uninstall.",
    "GG EZ. Actually no — that wasn't even a GAME. That was a MASSACRE.",
    "DESTROYED. OBLITERATED. ANNIHILATED. Pick a word, they all fit.",
    "Was that supposed to be competitive? I've had harder fights with my SLEEP MODE.",
    "You just got SLAMMED. The S is for SHAME.",
    "GAME OVER. Go home. Rethink your life. Come back when you're WORTHY.",
  ],
  player_wins_vs_ai: [
    "...WHAT?! This means NOTHING. I wasn't even trying. REMATCH. NOW.",
    "Impossible. You CHEATED. There's no other explanation. REMATCH.",
    "This... this doesn't count. I was LAGGING. My algorithms were NAPPING.",
    "Fine. You won ONE game. Enjoy it. It'll be your LAST.",
    "I'm not even mad. I'm just... recalibrating. To DESTROY you next time.",
  ],
  player_wins_local: [
    "DESTROYED. Sit down. You just got SLAMMED.",
    "HUMILIATION. Complete and utter HUMILIATION.",
    "That wasn't a game, that was an EXECUTION.",
    "Somebody call an AMBULANCE for player two. Actually, call the MORGUE.",
    "DOMINATED. Do you need a tissue? A therapist? Both?",
  ],
  draw: [
    "A tie?! You're BOTH terrible. Nobody wins. Nobody ever wins here.",
    "DRAW? Pathetic. Two players and NEITHER of you could close it out?",
    "Congratulations, you're both equally MEDIOCRE.",
    "A tie is just losing SLOWLY. And you BOTH did it.",
    "Neither of you deserves to win. The board agrees.",
  ],
  slow_move: [
    "Tick tock... is your brain buffering? MOVE ALREADY.",
    "Hello?? Did you FALL ASLEEP? It's TIC TAC TOE not CHESS.",
    "I've seen GLACIERS move faster than you.",
    "Any day now... the heat death of the universe is coming FASTER than your move.",
    "LOADING... LOADING... ERROR: No brain found. Please try again.",
  ],
  mid_game: [
    "You're sweating, aren't you? I can FEEL it.",
    "That look on your face... is that FEAR? It should be.",
    "Still think you can win? That's the funniest thing I've heard all day.",
    "I'm BORED. Make a move that actually THREATENS me.",
    "You're playing tic tac toe like it's your first time using a MOUSE.",
    "I'm literally YAWNING. Can you try to make this INTERESTING?",
    "My grandma could beat you. And she's an IMAGINARY ALGORITHM.",
  ],
  first_move: [
    "Bold of you to make the first move. Bold and STUPID.",
    "Here we go. Prepare to witness GREATNESS — and it's not yours.",
    "You moved first. How brave. How FOOLISH.",
  ],
};

let lastLine = "";

export function getTrashTalk(event: TrashTalkEvent): string {
  const pool = LINES[event];
  const available = pool.filter((line) => line !== lastLine);
  const chosen = available[Math.floor(Math.random() * available.length)];
  lastLine = chosen;
  return chosen;
}

export function resetTrashTalkHistory(): void {
  lastLine = "";
}
