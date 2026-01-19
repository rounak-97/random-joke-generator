import { Typography } from "@mui/material";

const ErrorMessage = ({ message }) => {
  return (
    <Typography
      color="error"
      align="center"
      sx={{ fontSize: "0.95rem" }}
    >
      {message}
    </Typography>
  );
};

export default ErrorMessage;