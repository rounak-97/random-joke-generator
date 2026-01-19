import { CircularProgress, Box } from "@mui/material";

const Loader = () => {
  return (
    <Box display="flex" justifyContent="center" py={2}>
      <CircularProgress size={28} />
    </Box>
  );
};

export default Loader;
