import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import IconButton from '@mui/material/IconButton';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useColorMode } from '../providers/ThemeProvider';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function Top() {
  const { toggleColorMode } = useColorMode();

  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h4">TOP</Typography>
        <IconButton onClick={toggleColorMode} aria-label="toggle theme">
          <LightModeIcon />
        </IconButton>
      </Box>

      <Typography>サイドバーからページを選択してください。</Typography>
    </>
  );
}
