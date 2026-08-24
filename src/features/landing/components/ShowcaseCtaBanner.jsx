import React from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Stack,
  useTheme,
} from "@mui/material";
import { EmojiEvents, ArrowForward } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function ShowcaseCtaBanner() {
  const theme = useTheme();
  const navigate = useNavigate();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: isDark ? "#090E1A" : "#FFFFFF",
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 7 },
            textAlign: "center",
            borderRadius: 4,
            background: isDark
              ? "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)"
              : "linear-gradient(135deg, #0043A4 0%, #0056D2 100%)",
            color: "white",
            position: "relative",
            overflow: "hidden",
            border: isDark ? "1px solid rgba(255,255,255,0.12)" : "none",
            boxShadow: isDark
              ? "0 20px 60px rgba(0,0,0,0.6)"
              : "0 16px 45px rgba(0,86,210,0.22)",
          }}
        >
          {/* Decorative Circles */}
          <Box
            sx={{
              position: "absolute",
              width: 260,
              height: 260,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.06)",
              top: -70,
              right: -70,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              width: 180,
              height: 180,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.04)",
              bottom: -50,
              left: -50,
            }}
          />

          <Box sx={{ position: "relative", zIndex: 1 }}>
            {/* Icon Banner */}
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: 3,
                bgcolor: "rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2.5,
                backdropFilter: "blur(8px)",
              }}
            >
              <EmojiEvents sx={{ fontSize: 32, color: "#FDE047" }} />
            </Box>

            {/* Title */}
            <Typography
              variant="h4"
              fontWeight={900}
              letterSpacing="-0.02em"
              sx={{ fontSize: { xs: "1.6rem", md: "2.2rem" }, mb: 1.5 }}
            >
              Explore Live Student Capstone Projects
            </Typography>

            {/* Description */}
            <Typography
              variant="body1"
              sx={{
                opacity: 0.88,
                maxWidth: 500,
                mx: "auto",
                mb: 4,
                lineHeight: 1.7,
                fontSize: "0.95rem",
              }}
            >
              See the real-world applications built, tested, and deployed by our students. Verified source code, live URLs, and trainer evaluations.
            </Typography>

            {/* Buttons */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="center"
            >
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                onClick={() => navigate("/showcase")}
                sx={{
                  bgcolor: "white",
                  color: "#0056D2",
                  fontWeight: 800,
                  fontSize: "0.95rem",
                  px: 4,
                  py: 1.4,
                  borderRadius: 2.5,
                  textTransform: "none",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.92)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                View Public Showcase
              </Button>

              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate("/login")}
                sx={{
                  color: "white",
                  borderColor: "rgba(255,255,255,0.4)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  px: 3.5,
                  py: 1.4,
                  borderRadius: 2.5,
                  textTransform: "none",
                  "&:hover": {
                    borderColor: "white",
                    bgcolor: "rgba(255,255,255,0.08)",
                  },
                }}
              >
                Sign In to Platform
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
