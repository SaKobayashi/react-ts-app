import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import { ThemeProvider as MUIThemeProvider, createTheme, CssBaseline } from "@mui/material";

type ColorModeContextType = { toggleColorMode: () => void };
const ColorModeContext = createContext<ColorModeContextType>({ toggleColorMode: () => {} });

export function useColorMode() {
  return useContext(ColorModeContext);
}

export default function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<"light" | "dark">(() => {
    const stored = localStorage.getItem("paletteMode");
    return (stored as "light" | "dark") || "light";
  });

  useEffect(() => {
    localStorage.setItem("paletteMode", mode);
  }, [mode]);

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => setMode(prev => (prev === "light" ? "dark" : "light")),
    }),
    []
  );

  const theme = useMemo(() => {
    if (mode === "light") {
      // オフホワイト寄りのライトテーマ
      return createTheme({
        palette: {
          mode: "light",
          background: {
            default: "#f6f7f4", // ページ背景（オフホワイト）
            paper: "#ffffff",    // カード等（少し明るめの白）
          },
          text: {
            primary: "#111827",  // 濃いグレー（黒より柔らかく）
            secondary: "#374151",
          },
          primary: {
            main: "#1976d2",
          },
        },
      });
    } else {
      // 紺っぽいダークテーマ
      return createTheme({
        palette: {
          mode: "dark",
          background: {
            default: "#071428", // 深い紺（ページ背景）
            paper: "#0b2a44",   // 少し明るめの紺（カード等）
          },
          text: {
            primary: "#e6eef6", // 明るい青白（読みやすい）
            secondary: "#cfe6ff",
          },
          primary: {
            main: "#4fc3f7",
          },
        },
      });
    }
  }, [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <MUIThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MUIThemeProvider>
    </ColorModeContext.Provider>
  );
}