import {Apple, Map, MuiButton, MuiTable, MuiTextField} from "../components/sandbox/sandbox"
import { Container, Stack, Divider } from "@mui/material";

export default function Sandbox() {
  return (
    <>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Stack direction="column" spacing={4}>
          <Apple />
          <Divider />
          <Map />
          <Divider />
          <MuiButton />
          <Divider />
          <MuiTable />
          <Divider />
          <MuiTextField />
        </Stack>
      </Container>
    </>
  );
}

