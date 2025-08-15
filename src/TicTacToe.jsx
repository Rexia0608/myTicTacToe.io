import React, { useMemo, useState } from "react";

// ---------------------------------------------------------
// React + Bootstrap Tic Tac Toe
// ---------------------------------------------------------
// Features
// - Clean Bootstrap UI
// - Win/draw detection + highlights winning line
// - Scoreboard across rounds (X wins / O wins / Draws)
// - Move history with time-travel (undo to any move)
// - Responsive and keyboard-accessible
// ---------------------------------------------------------

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calcWinner(squares) {
  for (const [a, b, c] of WIN_LINES) {
    const v = squares[a];
    if (v && v === squares[b] && v === squares[c]) {
      return { player: v, line: [a, b, c] };
    }
  }
  if (squares.every(Boolean)) return { player: null, line: [] }; // draw
  return null; // game ongoing
}

function Square({ value, onClick, highlight, index, disabled }) {
  const aria = value
    ? `Square ${index + 1} is ${value}`
    : `Place mark at square ${index + 1}`;
  const classes = [
    "btn",
    value
      ? value === "X"
        ? "btn-outline-primary"
        : "btn-outline-danger"
      : "btn-outline-secondary",
    "w-100",
    "h-100",
    "fw-bold",
  ];
  if (highlight) classes.push("btn-success", "text-white");

  return (
    <button
      type="button"
      className={classes.join(" ")}
      aria-label={aria}
      onClick={onClick}
      disabled={disabled}
      style={{ fontSize: "2rem", aspectRatio: "1 / 1", borderWidth: 2 }}
    >
      {value}
    </button>
  );
}

function Board({ squares, onPlay, winningLine, isOver }) {
  const renderSquare = (i) => (
    <div className="col-4 p-1" key={i}>
      <Square
        value={squares[i]}
        onClick={() => onPlay(i)}
        highlight={winningLine?.includes(i)}
        disabled={isOver || Boolean(squares[i])}
        index={i}
      />
    </div>
  );

  return (
    <div className="container p-0" style={{ maxWidth: 420 }}>
      <div className="row g-0">{[0, 1, 2].map(renderSquare)}</div>
      <div className="row g-0">{[3, 4, 5].map(renderSquare)}</div>
      <div className="row g-0">{[6, 7, 8].map(renderSquare)}</div>
    </div>
  );
}

export default function TicTacToe() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [scores, setScores] = useState({ X: 0, O: 0, D: 0 });

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const result = useMemo(() => calcWinner(currentSquares), [currentSquares]);
  const isDraw = result && result.player === null;
  const winner = result?.player ?? null;
  const winningLine = result?.line ?? [];
  const isOver = Boolean(result);

  const status = isOver
    ? isDraw
      ? "It's a draw!"
      : `Winner: ${winner}`
    : `Next player: ${xIsNext ? "X" : "O"}`;

  function handlePlay(i) {
    if (isOver || currentSquares[i]) return;
    const next = currentSquares.slice();
    next[i] = xIsNext ? "X" : "O";

    const nextHistory = [...history.slice(0, currentMove + 1), next];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(moveIndex) {
    setCurrentMove(moveIndex);
  }

  function resetBoard(newRound = false) {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
    if (newRound) {
      // Update scoreboard at the end of a finished round
      if (winner) setScores((s) => ({ ...s, [winner]: s[winner] + 1 }));
      else if (isDraw) setScores((s) => ({ ...s, D: s.D + 1 }));
    }
  }

  function fullReset() {
    resetBoard(false);
    setScores({ X: 0, O: 0, D: 0 });
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="card shadow-sm border-0 overflow-hidden">
            <div className="card-body p-4">
              <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-3">
                <h1 className="h3 m-0">
                  Tic Tac Toe{" "}
                  <span className="text-muted fs-6">(React + Bootstrap)</span>
                </h1>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => resetBoard(true)}
                    disabled={!isOver}
                  >
                    New Round
                  </button>
                  <button
                    className="btn btn-outline-danger"
                    onClick={fullReset}
                  >
                    Reset All
                  </button>
                </div>
              </div>

              {/* Status & Scoreboard */}
              <div className="row g-3 align-items-stretch mb-3">
                <div className="col-12 col-md-6">
                  <div
                    className="alert alert-light border d-flex align-items-center justify-content-between m-0"
                    role="status"
                  >
                    <div className="fw-semibold">{status}</div>
                    {!isOver && (
                      <span className="badge bg-dark-subtle text-dark">
                        {xIsNext ? "X" : "O"}'s turn
                      </span>
                    )}
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="row g-2 m-0">
                    <div className="col">
                      <div className="border rounded-3 text-center py-2">
                        <div className="text-muted small">X Wins</div>
                        <div className="fs-4 fw-bold">{scores.X}</div>
                      </div>
                    </div>
                    <div className="col">
                      <div className="border rounded-3 text-center py-2">
                        <div className="text-muted small">O Wins</div>
                        <div className="fs-4 fw-bold">{scores.O}</div>
                      </div>
                    </div>
                    <div className="col">
                      <div className="border rounded-3 text-center py-2">
                        <div className="text-muted small">Draws</div>
                        <div className="fs-4 fw-bold">{scores.D}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Game Area */}
              <div className="row g-4">
                <div className="col-12 col-lg-7 d-flex justify-content-center">
                  <Board
                    squares={currentSquares}
                    onPlay={handlePlay}
                    winningLine={winningLine}
                    isOver={isOver}
                  />
                </div>
                <div className="col-12 col-lg-5">
                  <div className="card border-0 bg-light h-100">
                    <div className="card-body">
                      <h2 className="h6 text-uppercase text-muted">
                        Move History
                      </h2>
                      <ul className="list-group list-group-flush">
                        {history.map((sqs, move) => {
                          const isCurrent = move === currentMove;
                          const label =
                            move === 0 ? "Go to start" : `Go to move #${move}`;
                          return (
                            <li
                              className="list-group-item d-flex align-items-center justify-content-between"
                              key={move}
                            >
                              <span className={isCurrent ? "fw-bold" : ""}>
                                {isCurrent ? "Current" : `Move ${move}`}
                              </span>
                              <button
                                className={`btn btn-sm ${
                                  isCurrent ? "btn-dark" : "btn-outline-dark"
                                }`}
                                onClick={() => jumpTo(move)}
                                disabled={isCurrent}
                              >
                                {label}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Round Controls (mobile-friendly duplicate) */}
              <div className="d-md-none d-flex gap-2 mt-4">
                <button
                  className="btn btn-outline-secondary w-50"
                  onClick={() => resetBoard(true)}
                  disabled={!isOver}
                >
                  New Round
                </button>
                <button
                  className="btn btn-outline-danger w-50"
                  onClick={fullReset}
                >
                  Reset All
                </button>
              </div>
            </div>

            {isOver && (
              <div
                className={`card-footer text-center fw-semibold ${
                  winner ? "bg-success-subtle" : "bg-warning-subtle"
                }`}
              >
                {winner
                  ? `🎉 ${winner} wins this round! Click "New Round" to continue.`
                  : '🤝 It\'s a draw. Click "New Round" to continue.'}
              </div>
            )}
          </div>

          <p className="text-center text-muted small mt-3 mb-0">
            Developed by: John Rey G. Cejas | follow me{" "}
            <a href="https://github.com/Rexia0608">@gitHub</a>
          </p>
        </div>
      </div>
    </div>
  );
}
