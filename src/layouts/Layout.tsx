import React from "react";
import Sidebar from "../components/common/Sidebar";
import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";

const drawerWidth = 220;

export default function Layout() {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {/* Outlet により各ページがここに表示される */}
        <Outlet />
      </Box>
    </Box>
  );
}