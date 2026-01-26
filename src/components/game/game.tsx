import { useState } from "react";
import { Box, Button, Stack, Typography, Paper, Container } from "@mui/material";

const Hand = {
  Rock: "ぐー",
  Scissors: "ちょき",
  Paper: "ぱー",
} as const;

type Hand = typeof Hand[keyof typeof Hand];

type Result = "win" | "lose" | "draw";

export default function JankenGame() {
  const [playerHand, setPlayerHand] = useState<Hand | null>(null);
  const [computerHand, setComputerHand] = useState<Hand | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const [score, setScore] = useState({
    win: 0,
    lose: 0,
    draw: 0,
  });

  const [history, setHistory] = useState<Result[]>([]);

  const hands = [Hand.Rock, Hand.Scissors, Hand.Paper];

  const judge = (player: Hand, cpu: Hand): Result => {
    if (player === cpu) return "draw";
    if (
      (player === Hand.Rock && cpu === Hand.Scissors) ||
      (player === Hand.Scissors && cpu === Hand.Paper) ||
      (player === Hand.Paper && cpu === Hand.Rock)
    ) {
      return "win";
    }
    return "lose";
  };

  const play = (hand: Hand) => {
    const cpu = hands[Math.floor(Math.random() * hands.length)];
    const r = judge(hand, cpu);

    setPlayerHand(hand);
    setComputerHand(cpu);
    setResult(r);

    setScore((prev) => ({
      ...prev,
      [r]: prev[r] + 1,
    }));

    setHistory((prev) => [...prev, r]);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          じゃんけんゲーム
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => play(Hand.Rock)}
            aria-label="グー"
            sx={{ minWidth: 96 }}
          >
            グー
          </Button>

          <Button
            variant="contained"
            color="secondary"
            onClick={() => play(Hand.Scissors)}
            aria-label="チョキ"
            sx={{ minWidth: 96 }}
          >
            チョキ
          </Button>

          <Button
            variant="contained"
            color="success"
            onClick={() => play(Hand.Paper)}
            aria-label="パー"
            sx={{ minWidth: 96 }}
          >
            パー
          </Button>
        </Stack>

        {/* 対戦結果表示エリア */}
        <Box sx={{ mt: 2 }}>
          <Typography>あなた: {playerHand}</Typography>
          <Typography>相手: {computerHand}</Typography>
          <Typography sx={{ mt: 1, fontWeight: "bold" }}>
            結果:{" "}
            {result === "win" ? "勝ち" : result === "lose" ? "負け" : "引き分け"}
          </Typography>
        </Box>

        {/* スコア表示エリア */}
        <Box sx={{ mt: 3, p: 2, borderRadius: 1, bgcolor: "#f5f5f5" }}>
          <Typography variant="subtitle1">スコア</Typography>
          <Typography sx={{ color: "red" }}>勝ち: {score.win}</Typography>
          <Typography sx={{ color: "blue" }}>負け: {score.lose}</Typography>
          <Typography>引き分け: {score.draw}</Typography>
        </Box>

        {/* 履歴表示エリア */}
        <Box sx={{ mt: 2, maxHeight: 200, overflowY: "auto" }}>
          <Typography variant="subtitle1">履歴（{history.length} 戦）</Typography>
          <Box component="ol" sx={{ pl: 3 }}>
            {history.map((h, index) => (
              <Typography component="li" key={index} sx={{ mb: 0.5 }}>
                {index + 1}戦目: {h === "win" ? "勝ち" : h === "lose" ? "負け" : "引き分け"}
              </Typography>
            ))}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
