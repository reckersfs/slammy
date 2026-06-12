export type Player = "X" | "O";
export type CellValue = Player | null;
export type Board = [
  CellValue, CellValue, CellValue,
  CellValue, CellValue, CellValue,
  CellValue, CellValue, CellValue,
];

export type WinLine = [number, number, number];

const WIN_LINES: readonly WinLine[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkWinner(board: Board): { winner: Player; line: WinLine } | null {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return null;
}

export function isDraw(board: Board): boolean {
  return !checkWinner(board) && board.every((cell) => cell !== null);
}

export function getAvailableMoves(board: Board): number[] {
  return board.reduce<number[]>((moves, cell, i) => {
    if (cell === null) moves.push(i);
    return moves;
  }, []);
}

export function makeMove(board: Board, index: number, player: Player): Board {
  const next = [...board] as unknown as Board;
  next[index] = player;
  return next;
}

export function opponent(player: Player): Player {
  return player === "X" ? "O" : "X";
}

export function createEmptyBoard(): Board {
  return [null, null, null, null, null, null, null, null, null];
}
