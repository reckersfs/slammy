"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useCallback, useEffect, useRef, Suspense } from "react";
import { type Board, type Player, type WinLine, checkWinner, isDraw, createEmptyBoard } from "@/lib/game-logic";
import { getBestMove } from "@/lib/ai";
import { getTrashTalk, resetTrashTalkHistory, type TrashTalkEvent } from "@/lib/trash-talk";
import { GameBoard } from "@/components/board";
import { ScoreBoard } from "@/components/score-board";
import { ResultModal } from "@/components/result-modal";
import { TrashTalk } from "@/components/trash-talk";

function GameContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const mode = (searchParams.get("mode") === "ai" ? "ai" : "local") as "local" | "ai";

  const [board, setBoard] = useState<Board>(createEmptyBoard);
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [winner, setWinner] = useState<Player | "draw" | null>(null);
  const [winLine, setWinLine] = useState<WinLine | null>(null);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [trashTalkMsg, setTrashTalkMsg] = useState("");
  const [aiThinking, setAiThinking] = useState(false);
  const [bgClass, setBgClass] = useState("");
  const moveTimerRef = useRef<ReturnType<typeof Date.now>>(Date.now());
  const slowMoveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moveCountRef = useRef(0);

  const talk = useCallback((event: TrashTalkEvent) => {
    setTrashTalkMsg(getTrashTalk(event));
  }, []);

  const startSlowMoveTimer = useCallback(() => {
    if (slowMoveTimerRef.current) clearTimeout(slowMoveTimerRef.current);
    slowMoveTimerRef.current = setTimeout(() => {
      talk("slow_move");
    }, 3000);
  }, [talk]);

  const clearSlowMoveTimer = useCallback(() => {
    if (slowMoveTimerRef.current) {
      clearTimeout(slowMoveTimerRef.current);
      slowMoveTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    resetTrashTalkHistory();
    talk("game_start");
    moveTimerRef.current = Date.now();
    startSlowMoveTimer();
    return clearSlowMoveTimer;
  }, [talk, startSlowMoveTimer, clearSlowMoveTimer]);

  const processMove = useCallback((newBoard: Board, player: Player, moveIndex: number) => {
    clearSlowMoveTimer();
    moveCountRef.current += 1;

    const result = checkWinner(newBoard);
    if (result) {
      setWinLine(result.line);
      setWinner(result.winner);
      setScores((prev) => ({ ...prev, [result.winner]: prev[result.winner] + 1 }));
      setBgClass(result.winner === "X" ? "winner-x" : "winner-o");

      if (mode === "ai") {
        talk(result.winner === "X" ? "player_wins_vs_ai" : "ai_wins");
      } else {
        talk("player_wins_local");
      }
      return true;
    }

    if (isDraw(newBoard)) {
      setWinner("draw");
      talk("draw");
      return true;
    }

    if (mode === "ai" && player === "O") {
      // AI just blocked? Check if the human had a winning threat
      if (moveCountRef.current >= 4) {
        const randomTaunt = Math.random();
        if (randomTaunt < 0.3) {
          talk("ai_blocks");
        } else if (randomTaunt < 0.5) {
          talk("mid_game");
        }
      }
    } else {
      // Human move commentary
      if (moveCountRef.current <= 2) {
        if (moveIndex === 4) talk("player_center");
        else if ([0, 2, 6, 8].includes(moveIndex)) talk("player_corner");
        else talk("player_edge");
      } else if (Math.random() < 0.35) {
        talk("mid_game");
      }
    }

    return false;
  }, [mode, talk, clearSlowMoveTimer]);

  const handleCellClick = useCallback((index: number) => {
    if (board[index] !== null || winner || aiThinking) return;

    const newBoard = [...board] as unknown as Board;
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameOver = processMove(newBoard, currentPlayer, index);
    if (gameOver) return;

    const nextPlayer = currentPlayer === "X" ? "O" : "X";
    setCurrentPlayer(nextPlayer);
    moveTimerRef.current = Date.now();

    if (mode === "ai" && nextPlayer === "O") {
      setAiThinking(true);
      setTimeout(() => {
        const aiMove = getBestMove(newBoard, "O");
        const aiBoard = [...newBoard] as unknown as Board;
        aiBoard[aiMove] = "O";
        setBoard(aiBoard);
        setAiThinking(false);

        const aiGameOver = processMove(aiBoard, "O", aiMove);
        if (!aiGameOver) {
          setCurrentPlayer("X");
          moveTimerRef.current = Date.now();
          startSlowMoveTimer();
        }
      }, 350 + Math.random() * 250);
    } else {
      startSlowMoveTimer();
    }
  }, [board, currentPlayer, winner, aiThinking, mode, processMove, startSlowMoveTimer]);

  const handlePlayAgain = useCallback(() => {
    setBoard(createEmptyBoard());
    setCurrentPlayer("X");
    setWinner(null);
    setWinLine(null);
    setBgClass("");
    moveCountRef.current = 0;
    resetTrashTalkHistory();
    talk("game_start");
    moveTimerRef.current = Date.now();
    startSlowMoveTimer();
  }, [talk, startSlowMoveTimer]);

  const handleHome = useCallback(() => {
    router.push("/");
  }, [router]);

  return (
    <>
      <div className={`bg-mesh ${bgClass}`} />
      <main className="relative z-10 min-h-dvh flex flex-col items-center justify-center p-4 gap-4 sm:gap-6">
        <TrashTalk message={trashTalkMsg} />

        <ScoreBoard currentPlayer={currentPlayer} scores={scores} mode={mode} />

        <div className="relative">
          <GameBoard
            board={board}
            winLine={winLine}
            onCellClick={handleCellClick}
            disabled={!!winner || aiThinking}
          />
        </div>

        <div className="h-8 flex items-center">
          {aiThinking && (
            <p className="text-white/40 text-sm animate-pulse">AI is thinking...</p>
          )}
        </div>

        <button
          onClick={handleHome}
          className="text-white/30 hover:text-white/60 transition-colors text-sm cursor-pointer"
        >
          ← Back to Home
        </button>

        <ResultModal
          winner={winner}
          mode={mode}
          onPlayAgain={handlePlayAgain}
          onHome={handleHome}
        />
      </main>
    </>
  );
}

export default function GamePage() {
  return (
    <Suspense fallback={
      <>
        <div className="bg-mesh" />
        <main className="relative z-10 min-h-dvh flex items-center justify-center">
          <p className="text-white/40 animate-pulse">Loading...</p>
        </main>
      </>
    }>
      <GameContent />
    </Suspense>
  );
}
