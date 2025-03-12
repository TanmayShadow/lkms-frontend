import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        textAlign: "center",
        px: 2,
        background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
        color: "white",
      }}
    >
      {/* Animated 404 Text */}
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: "5rem", sm: "8rem" },
          fontWeight: "bold",
          textShadow: "5px 5px 15px rgba(0, 0, 0, 0.5)",
          animation: "bounce 1.5s infinite alternate",
          "@keyframes bounce": {
            "0%": { transform: "translateY(0px)" },
            "100%": { transform: "translateY(-10px)" },
          },
        }}
      >
        404
      </Typography>

      {/* Subtitle */}
      <Typography
        variant="h5"
        sx={{
          mb: 2,
          fontSize: { xs: "1.2rem", sm: "1.5rem" },
          fontWeight: "300",
        }}
      >
        Oops! The page you're looking for doesn't exist.
      </Typography>

      {/* Description */}
      <Typography
        variant="body1"
        sx={{
          mb: 3,
          fontSize: { xs: "0.9rem", sm: "1.2rem" },
          maxWidth: "500px",
          opacity: 0.8,
        }}
      >
        It might have been moved or deleted. Check the URL or go back home.
      </Typography>

      {/* Button */}
      <Button
        variant="contained"
        color="secondary"
        component={Link}
        to="/"
        sx={{
          px: 3,
          py: 1.5,
          fontSize: "1rem",
          textTransform: "none",
          borderRadius: "8px",
          backgroundColor: "#ff4081",
          "&:hover": {
            backgroundColor: "#f50057",
          },
        }}
      >
        Go Home
      </Button>
    </Box>
  );
};

export default NotFound;
