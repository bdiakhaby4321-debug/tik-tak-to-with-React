import React, { useState } from "react";



function Square({ value, onClick, highlight }) {
  return (
    <button
      onClick={onClick}
      className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center text-2xl md:text-3xl font-semibold rounded-lg shadow-sm border ${
        highlight ? "ring-4 ring-offset-2 ring-green-300" : "hover:bg-gray-100"
      }`}
    >
      {value}
    </button>
  );
}

function Board({ squares, onPlay, winningSquares }) {
  const renderSquare = (i) => (
    <Square
      key={i}
      value={squares[i]}
      onClick={() => onPlay(i)}
      highlight={winningSquares && winningSquares.includes(i)}
    />
  );

  return (
    <div className="grid grid-cols-3 gap-3">
      {Array.from({ length: 9 }).map((_, i) => renderSquare(i))}
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

export default function TicTacToe() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);

  const currentSquares = history[currentMove];
  const xIsNext = currentMove % 2 === 0;

  const result = calculateWinner(currentSquares);
  const winner = result ? result.winner : null;
  const winningSquares = result ? result.line : null;

  function handlePlay(i) {
    // ignore if already filled or game finished
    if (currentSquares[i] || winner) return;

    const nextSquares = currentSquares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";

    const nextHistory = history.slice(0, currentMove + 1).concat([nextSquares]);
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const moves = history.map((squares, move) => {
    const desc = move === 0 ? "Go to game start" : `Go to move #${move}`;
    const isCurrent = move === currentMove;

    return (
      <li key={move} className="mb-1">
        <button
          onClick={() => jumpTo(move)}
          className={`px-3 py-1 rounded-md text-sm border ${isCurrent ? "bg-green-100" : "hover:bg-gray-100"}`}
        >
          {desc}
        </button>
      </li>
    );
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h1 className="text-2xl md:text-3xl font-bold mb-4">Tic Tac Toe</h1>

        <div className="md:flex md:gap-8">
          <div className="mb-6 md:mb-0">
            <Board squares={currentSquares} onPlay={handlePlay} winningSquares={winningSquares} />

            <div className="mt-4 flex items-center gap-4">
              <div className="text-lg">
                {winner ? (
                  <span className="font-semibold">Winner: {winner}</span>
                ) : currentSquares.every(Boolean) ? (
                  <span className="font-semibold">Draw</span>
                ) : (
                  <span>Next: <span className="font-semibold">{xIsNext ? "X" : "O"}</span></span>
                )}
              </div>

              <button
                onClick={resetGame}
                className="ml-auto px-3 py-2 rounded-md bg-black text-white hover:opacity-90"
              >
                Restart
              </button>
            </div>
          </div>

          <aside className="mt-6 md:mt-0 md:w-72">
            <h2 className="text-lg font-semibold mb-2">History</h2>
            <ul className="max-h-64 overflow-auto pr-2">{moves}</ul>
          </aside>
        </div>

        <footer className="mt-6 text-sm text-gray-500">Built with React — tutorial-style implementation</footer>
      </div>
    </div>
  );
}
