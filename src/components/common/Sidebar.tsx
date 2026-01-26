import React from 'react';
import { NavLink } from 'react-router-dom';
import { Box, Drawer, Toolbar, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { ROUTES } from '../../constants/routes';

const drawerWidth = 220;

export default function Sidebar() {
  const navItems = [
    { to: ROUTES.TOP, label: 'TOP' },
    { to: ROUTES.GAME, label: 'GAME' },
    { to: ROUTES.QUIZ, label: 'QUIZ' },
    { to: ROUTES.SIMPLE_API, label: 'TEST API' },
    { to: ROUTES.SANDBOX, label: 'SANDBOX' },
    { to: ROUTES.TEXT_PIP, label: 'Text PiP' },
    { to: ROUTES.FUNCTIONS, label: 'Functions' },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto' }}>
        <List>
          {navItems.map(item => (
            <ListItem key={item.to} disablePadding>
              <ListItemButton
                component={NavLink}
                to={item.to}
                end
                // isActive を判定する関数を string にキャストして型エラーを回避
                className={
                  (({ isActive }: { isActive: boolean }) =>
                    isActive ? 'active' : undefined) as unknown as string
                }
                sx={{
                  '&.active': { backgroundColor: 'rgba(25,118,210,0.08)' },
                }}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}
