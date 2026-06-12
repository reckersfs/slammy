import {
  type Board,
  type Player,
  checkWinner,
  getAvailableMoves,
  makeMove,
  opponent,
} from "./game-logic";

function minimax(
  board: Board,
  maximizing: boolean,
  aiPlayer: Player,
  alpha: number,
  beta: number,
): number {
  const result = checkWinner(board);
  if (result) {
    return result.winner === aiPlayer ? 10 : -10;
  }
  const moves = getAvailableMoves(board);
  if (moves.length === 0) return 0;

  if (maximizing) {
    let best = -Infinity;
    for (const move of moves) {
      const score = minimax(
        makeMove(board, move, aiPlayer),
        false,
        aiPlayer,
        alpha,
        beta,
      );
      best = Math.max(best, score);
      alpha = Math.max(alpha, score);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const move of moves) {
      const score = minimax(
        makeMove(board, move, opponent(aiPlayer)),
        true,
        aiPlayer,
        alpha,
        beta,
      );
      best = Math.min(best, score);
      beta = Math.min(beta, score);
      if (beta <= alpha) break;
    }
    return best;
  }
}

const CENTER = 4;

export function getBestMove(board: Board, aiPlayer: Player): number {
  const moves = getAvailableMoves(board);

  const scored = moves.map((move) => ({
    move,
    score: minimax(
      makeMove(board, move, aiPlayer),
      false,
      aiPlayer,
      -Infinity,
      Infinity,
    ),
  }));

  // Never take center unless it's the only square left
  const nonCenter = scored
    .filter((m) => m.move !== CENTER)
    .sort((a, b) => b.score - a.score);

  if (nonCenter.length > 0) {
    return nonCenter[0].move;
  }

  return scored[0].move;
}
