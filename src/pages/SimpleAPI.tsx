import React, { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  CircularProgress,
  Alert,
} from "@mui/material";

type Todo = {
  userId?: number;
  id: number;
  title?: string;
  completed?: boolean;
  [key: string]: any;
};

export default function SimpleAPI() {
  const [responseJson, setResponseJson] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ステータス表示用
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [statusOk, setStatusOk] = useState<boolean | null>(null);
  const [statusText, setStatusText] = useState<string | null>(null);
  const [contentType, setContentType] = useState<string | null>(null);

  const fetchTodo = async () => {
    setLoading(true);
    setError(null);
    setResponseJson(null);
    setStatusCode(null);
    setStatusOk(null);
    setStatusText(null);
    setContentType(null);

    try {
      const id = Math.floor(Math.random() * 200) + 1; // 1-200 のランダム ID
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${id}`,
        { cache: "no-store" }
      );

      setStatusCode(res.status);
      setStatusOk(res.ok);
      setStatusText(res.statusText || (res.ok ? "OK" : "Error"));
      setContentType(res.headers.get("content-type"));

      if (!res.ok) {
        const bodyText = await res.text();
        throw new Error(`HTTP ${res.status} ${res.statusText} ${bodyText}`);
      }

      const data: Todo = await res.json();
      setResponseJson(data);
    } catch (e: any) {
      setError(e?.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Simple API (jsonplaceholder - /todos)
        </Typography>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center", mb: 2 }}>
          <Button variant="contained" onClick={fetchTodo} disabled={loading}>
            API を呼び出す
          </Button>
          {loading && <CircularProgress size={24} />}
        </Box>

        <Box sx={{ mt: 2 }}>
          {/* ステータス表示 */}
          {statusCode !== null && statusOk !== null && (
            <Alert
              severity={statusOk ? "success" : "error"}
              sx={{ mb: 2, wordBreak: "break-all" }}
            >
              ステータス: {statusCode} {statusText}
              {contentType ? ` — Content-Type: ${contentType}` : ""}
            </Alert>
          )}

          {/* エラー詳細 */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              API エラー: {error}
            </Alert>
          )}

          <Typography variant="subtitle1" sx={{ mb: 1 }}>
            結果表示エリア (JSON)
          </Typography>

          <Paper
            variant="outlined"
            sx={{ p: 2, minHeight: 120, bgcolor: "background.paper" }}
          >
            {responseJson ? (
              <Box
                component="pre"
                sx={{
                  m: 0,
                  fontFamily: "monospace",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {JSON.stringify(responseJson, null, 2)}
              </Box>
            ) : (
              <Typography color="text.secondary">
                まだ結果がありません。ボタンを押してください。
              </Typography>
            )}
          </Paper>
        </Box>
      </Paper>
    </Container>
  );
}