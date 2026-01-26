import { useState } from 'react';
import {
  Button,
  Stack,
  Typography,
  Container,
  TextField,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from '@mui/material';
import ShoppingCartRounded from '@mui/icons-material/ShoppingCartRounded';

export function Apple() {
  const fruits = new Array(3).fill('');
  const apples = fruits.map(fruit => (fruit = 'apple'));

  return apples;
}

export function Map() {
  const numbers = [1, 2, 3, 4, 5];
  const doubled = numbers.map(num => num * 2);

  return (
    <>
      <button type="button" onClick={() => console.log(doubled)}>
        テスト
      </button>
    </>
  );
}

export function MuiButton() {
  return (
    <>
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome to MUI
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button variant="contained" color="primary">
            Primary
          </Button>
          <Button variant="outlined" color="secondary">
            Secondary
          </Button>
        </Stack>
      </Container>
      <Button variant="text" startIcon={<ShoppingCartRounded />}>
        Add item
      </Button>
      <Button variant="contained" startIcon={<ShoppingCartRounded />}>
        Add item
      </Button>
      <Button variant="outlined" startIcon={<ShoppingCartRounded />}>
        Add item
      </Button>
    </>
  );
}

export function MuiTextField() {
  return (
    <>
      <TextField variant="standard" label="Username" />
      <TextField variant="outlined" label="Email" type="email" />
      <TextField variant="filled" label="Password" type="password" />
    </>
  );
}

export function MuiTable() {
  return (
    <>
      <TableContainer component={Paper} variant="outlined">
        <Table aria-label="demo table">
          <TableHead>
            <TableRow>
              <TableCell>Dessert</TableCell>
              <TableCell>Calories</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>Frozen yoghurt</TableCell>
              <TableCell>109</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Cupcake</TableCell>
              <TableCell>305</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>{' '}
    </>
  );
}
