import React, { useEffect, useRef, useState } from "react";
import { Container, Paper, Typography, TextField, Button, Box } from "@mui/material";

export default function TextPiP() {
  const [text, setText] = useState<string>(
    "ここに表示したいテキストを入力してください。\n改行も反映されます。"
  );
  const [pipActive, setPipActive] = useState(false);
  const [isStarting, setIsStarting] = useState(false); // 追加：開始中フラグ
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  // 描画設定
  const width = 640;
  const height = 360;
  const padding = 16;
  const lineHeight = 22;
  const font = "18px sans-serif";

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, width, height);
    // 背景
    ctx.fillStyle = "#111827"; // 濃い背景で見やすく
    ctx.fillRect(0, 0, width, height);
    // テキスト色
    ctx.fillStyle = "#e6eef6";
    ctx.font = font;
    ctx.textBaseline = "top";

    const lines = text.split("\n");
    let y = padding;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      // 簡易折り返し
      const words = line.split(" ");
      let cur = "";
      for (const w of words) {
        const test = cur ? cur + " " + w : w;
        if (ctx.measureText(test).width + padding * 2 > width) {
          ctx.fillText(cur, padding, y);
          y += lineHeight;
          cur = w;
        } else {
          cur = test;
        }
      }
      if (cur) {
        ctx.fillText(cur, padding, y);
        y += lineHeight;
      }
      // overflow は無視（見切れる）
      if (y > height - padding) break;
    }
  };

  // canvas を初期化・描画
  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = width;
    c.height = height;
    canvasRef.current = c;
    const ctx = c.getContext("2d");
    if (ctx) draw(ctx);
    return () => {
      // stop any RAF if left
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // テキスト変更時は即描画
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    draw(ctx);
    // if PiP active we keep updating via RAF to reflect dynamic state
    // nothing extra needed here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  // canplay を待つユーティリティ
  const waitForCanPlay = (video: HTMLVideoElement) =>
    new Promise<void>((resolve, reject) => {
      if (video.readyState >= 3) return resolve(); // already can play
      const onCan = () => {
        cleanup();
        resolve();
      };
      const onErr = (ev: any) => {
        cleanup();
        reject(new Error("video error"));
      };
      const timeout = window.setTimeout(() => {
        cleanup();
        resolve(); // タイムアウトしても続行（多くのケースで問題ない）
      }, 2000);
      function cleanup() {
        video.removeEventListener("canplay", onCan);
        video.removeEventListener("error", onErr);
        clearTimeout(timeout);
      }
      video.addEventListener("canplay", onCan);
      video.addEventListener("error", onErr);
    });

  // PiP 開始
  const startPiP = async () => {
    if (pipActive || isStarting) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    setIsStarting(true);

    try {
      // 既存ストリームがあれば停止しておく
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }

      const stream = canvas.captureStream(30);
      streamRef.current = stream;
      video.srcObject = stream;

      // 再生可能状態を待つ（ここで中断エラーを防ぐ）
      await waitForCanPlay(video);

      // 再生開始（autoplay ポリシー対策に muted を指定していることが前提）
      await video.play();

      // PiP 要求
      // @ts-ignore 型差異回避
      await (video as HTMLVideoElement).requestPictureInPicture();
      setPipActive(true);

      // RAF ループ開始（描画の継続）
      const loop = () => {
        const ctx = canvasRef.current!.getContext("2d");
        if (ctx) {
          draw(ctx);
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      if (!rafRef.current) rafRef.current = requestAnimationFrame(loop);

      (document as any).addEventListener("leavepictureinpicture", onLeave);
    } catch (e) {
      console.error("PiP 開始失敗:", e);
      // 失敗時はクリーンアップ
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if (video) {
        try {
          video.pause();
          video.srcObject = null;
        } catch {}
      }
    } finally {
      setIsStarting(false);
    }
  };

  const onLeave = () => {
    stopPiP();
  };

  // PiP 停止 / 後片付け
  const stopPiP = async () => {
    try {
      if (document.pictureInPictureElement) {
        await (document as any).exitPictureInPicture();
      }
    } catch (e) {
      // ignore
    }
    // stop tracks
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setPipActive(false);
    (document as any).removeEventListener("leavepictureinpicture", onLeave);
  };

  // コンポーネントアンマウント時のクリーンアップ
  useEffect(() => {
    return () => {
      stopPiP();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          テキストをピクチャ・イン・ピクチャ表示
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 2,
            flexDirection: { xs: "column", sm: "row" },
          }}
        >
          <TextField
            label="表示テキスト"
            multiline
            minRows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            fullWidth
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1,
              width: { xs: "100%", sm: 200 },
            }}
          >
            <Button
              variant="contained"
              color="primary"
              onClick={startPiP}
              disabled={pipActive || isStarting}
            >
              PiP 開始
            </Button>
            <Button variant="outlined" color="secondary" onClick={stopPiP} disabled={!pipActive}>
              PiP 停止
            </Button>
            <Typography variant="caption" color="text.secondary">
              注意: PiP はブラウザのサポートが必要です（動画ベースの API を利用）。
            </Typography>
          </Box>
        </Box>

        {/* 非表示の video 要素（PiP に必要） */}
        <video ref={videoRef} style={{ display: "none" }} playsInline muted />
      </Paper>
    </Container>
  );
}