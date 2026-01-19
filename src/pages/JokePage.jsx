import { Box, Typography } from "@mui/material";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAlt";
import JokeCard from "../components/JokeCard";

const JokePage = () => {
  return (
    <Box textAlign="center" mb={3}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        gap={1}
        mb={1}
      >
        <SentimentSatisfiedAltIcon color="primary" />
        <Typography variant="h5" fontWeight={600}>
          Random Joke Generator
        </Typography>
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        mb={3}
      >
        Click the button to brighten your mood
      </Typography>

      <JokeCard />
    </Box>
  );
};

export default JokePage;
