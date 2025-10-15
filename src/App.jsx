import { useState } from "react";
import * as React from "react";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

function Square({ value, onSquareClick, bgColor = "white", textColor = "black" }) {
  return (
    <Button
      variant="contained"
      onClick={onSquareClick}
      sx={{
        width: 100,
        height: 100,
        fontSize: 50,
        minWidth: 0,
        margin: "2px",
        backgroundColor: bgColor,
        color: textColor,
        "&:hover": { opacity: 0.8 },
      }}
    >
      {value}
    </Button>
  );
}

function Board({
  xIsNext,
  squares,
  onPlay,
  boardBgColor = "white",
  squareColors = [],
  statusTextColor = "black",
}) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  const status = winner
    ? `Winner: ${winner}`
    : `Next player: ${xIsNext ? "X" : "O"}`;

  return (
    <Box sx={{ backgroundColor: boardBgColor, p: 2, borderRadius: 2 }}>
      <Typography variant="h5" align="center" sx={{ mb: 1, color: statusTextColor }}>
        三目並べ
      </Typography>
      <Typography sx={{ mb: 1, fontWeight: "bold", color: statusTextColor }}>
        {status}
      </Typography>

      {[0, 3, 6].map((row) => (
        <Box key={row} display="flex">
          {[0, 1, 2].map((col) => {
            const idx = row + col;
            return (
              <Square
                key={idx}
                value={squares[idx]}
                onSquareClick={() => handleClick(idx)}
                bgColor={squareColors[idx]?.bg || "white"}
                textColor={squareColors[idx]?.text || "black"}
              />
            );
          })}
        </Box>
      ))}
    </Box>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],[3, 4, 5],[6, 7, 8],
    [0, 3, 6],[1, 4, 7],[2, 5, 8],
    [0, 4, 8],[2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
      return squares[a];
  }
  return null;
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [lastWinner, setLastWinner] = useState(null); // 前回勝者
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  const gameBgColor = "lavenderblush";
  const boardBgColor = "lavender";
  const squareColors = Array(9).fill({ bg: "thistle", text: "white" });
  const statusTextColor = "purple";
  const alertBgColor = "lavender";
  const alertTextColor = "black";
  const moveButtonBg = "white";
  const moveButtonText = "black";

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);

    const winner = calculateWinner(nextSquares);
    if (winner) setLastWinner(winner); // 勝者が出たら lastWinner に保存
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const winner = calculateWinner(currentSquares);

  const moves = history.map((squares, move) => {
    const description = move ? `移動#${move}に移動` : "ゲーム開始へ移動";
    return (
      <li key={move} style={{ marginBottom: "4px" }}>
        <Button
          variant="contained"
          onClick={() => jumpTo(move)}
          sx={{
            backgroundColor: moveButtonBg,
            color: moveButtonText,
            "&:hover": { opacity: 0.8 },
          }}
        >
          {description}
        </Button>
      </li>
    );
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: gameBgColor,
        backgroundImage: "url('/kirby.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      {/* 前回勝者表示を上部に固定 */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" sx={{ color: "black" }}>
          {lastWinner ? `前回勝者: ${lastWinner}` : "まだ勝者なし"}
        </Typography>
      </Box>

      <Board
        xIsNext={xIsNext}
        squares={currentSquares}
        onPlay={handlePlay}
        boardBgColor={boardBgColor}
        squareColors={squareColors}
        statusTextColor={statusTextColor}
      />

      <Box sx={{ mt: 2 }}>
        <ol>{moves}</ol>
      </Box>

      {winner && (
        <Alert
          severity="success"
          sx={{
            mt: 2,
            width: 300,
            textAlign: "center",
            backgroundColor: alertBgColor,
            color: alertTextColor,
          }}
        >
          勝者: {winner}
        </Alert>
      )}
    </Box>
  );
}
