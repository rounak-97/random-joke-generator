import { useEffect, useState, useRef } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";
import { fetchRandomJoke } from "../api/jokeApi";

const JokeCard = () => {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const hasLoadedOnce = useRef(false);

  const loadJoke = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchRandomJoke();
      setJoke(data);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch random joke on mount
  useEffect(() => {
    if (hasLoadedOnce.current) return;

    hasLoadedOnce.current = true;
    loadJoke();
  }, []);

  return (
    <Card
      elevation={6}
      sx={{
        borderRadius: 3,
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        transition: "box-shadow 0.3s ease",
        "&:hover": {
          boxShadow: "0 16px 40px rgba(0,0,0,0.12)",
        },
      }}
    >
      <CardContent>
        <Stack spacing={3} alignItems="center" textAlign="center">
          {loading && <Loader />}

          {error && <ErrorMessage message={error} />}

          {!loading && !error && joke && (
            <>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: "1.05rem", sm: "1.2rem" },
                }}
              >
                {joke.setup}
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                  fontStyle: "italic",
                  fontSize: { xs: "0.95rem", sm: "1rem" },
                }}
              >
                {joke.punchline}
              </Typography>
            </>
          )}

          <Button
            variant="contained"
            size="large"
            onClick={loadJoke}
            disabled={loading}
            startIcon={<RefreshIcon />}
            sx={{
              mt: 2,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 500,
              transition: "all 0.25s ease",
              boxShadow: "none",
              "&:hover": {
                boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                transform: "translateY(-1px)",
              },
            }}
          >
            Get New Joke
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default JokeCard;
