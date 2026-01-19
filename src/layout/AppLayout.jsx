import { Box, Container } from "@mui/material";

const AppLayout = ({ children }) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #f7f9fc 0%, #eef2f7 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="sm" sx={{ py: 4 }}>
        {children}
      </Container>
    </Box>
  );
};

export default AppLayout;