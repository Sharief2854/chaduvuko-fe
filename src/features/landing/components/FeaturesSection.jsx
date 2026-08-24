import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Avatar,
  Chip,
  useTheme,
  useMediaQuery,
  alpha,
} from "@mui/material";
import { CORE_FEATURES } from "../data/landingData.jsx";

export default function FeaturesSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: isDark ? "#090E1A" : "#FFFFFF",
        position: "relative",
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
        {/* Section Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 }, maxWidth: 720, mx: "auto" }}>
          <Chip
            label="Engineered for Tech Learning"
            color="primary"
            size="small"
            sx={{ fontWeight: 800, mb: 1.5, borderRadius: 2 }}
          />
          <Typography
            variant="h3"
            component="h2"
            fontWeight={900}
            letterSpacing="-0.02em"
            sx={{ fontSize: { xs: "1.8rem", sm: "2.4rem", md: "2.8rem" }, mb: 2 }}
          >
            Everything You Need to Master Modern Software Engineering
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: { xs: "0.95rem", sm: "1.05rem" }, lineHeight: 1.7 }}
          >
            From sequential topic unlocking to verified capstone deployments, our platform bridges the gap between learning code and building industry-grade projects.
          </Typography>
        </Box>

        {/* Feature Cards Grid */}
        <Grid container spacing={3.5}>
          {CORE_FEATURES.map((feat, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: 3.5,
                  height: "100%",
                  borderRadius: 3.5,
                  bgcolor: isDark ? "#111827" : "#FFFFFF",
                  border: 1,
                  borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)",
                  boxShadow: isDark
                    ? "0 4px 20px rgba(0,0,0,0.25)"
                    : "0 4px 20px rgba(0,86,210,0.04)",
                  transition: "all 0.3s ease-in-out",
                  display: "flex",
                  flexDirection: "column",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: isDark
                      ? "0 16px 36px rgba(0,0,0,0.45)"
                      : "0 14px 32px rgba(0,86,210,0.12)",
                    borderColor: alpha(feat.color, 0.4),
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: alpha(feat.color, 0.12),
                    color: feat.color,
                    width: 54,
                    height: 54,
                    borderRadius: 3,
                    mb: 2.5,
                  }}
                >
                  {feat.icon}
                </Avatar>

                <Typography variant="h6" fontWeight={800} gutterBottom sx={{ fontSize: "1.1rem" }}>
                  {feat.title}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ lineHeight: 1.65, fontSize: "0.88rem", mt: "auto" }}
                >
                  {feat.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
