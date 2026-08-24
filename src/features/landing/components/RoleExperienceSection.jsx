import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Avatar,
  Chip,
  Stack,
  useTheme,
  alpha,
} from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import { ROLE_WORKFLOWS } from "../data/landingData.jsx";

export default function RoleExperienceSection() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: isDark ? "#070B14" : "#F8FAFC",
        position: "relative",
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
        {/* Section Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 }, maxWidth: 700, mx: "auto" }}>
          <Chip
            label="Role-Based Ecosystem"
            color="secondary"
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
            Customized Experience for Every Stakeholder
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: { xs: "0.95rem", sm: "1.05rem" }, lineHeight: 1.7 }}
          >
            Whether you are learning full-stack development, grading batch assignments, or managing institute metrics, our platform is built for you.
          </Typography>
        </Box>

        {/* Roles Grid */}
        <Grid container spacing={3.5}>
          {ROLE_WORKFLOWS.map((item, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 4 },
                  height: "100%",
                  borderRadius: 3.5,
                  bgcolor: isDark ? "#0F172A" : "#FFFFFF",
                  border: 1,
                  borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)",
                  boxShadow: isDark
                    ? "0 6px 24px rgba(0,0,0,0.3)"
                    : "0 6px 24px rgba(0,86,210,0.04)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: isDark
                      ? "0 18px 40px rgba(0,0,0,0.5)"
                      : "0 16px 36px rgba(0,86,210,0.12)",
                    borderColor: alpha(item.color, 0.4),
                  },
                }}
              >
                {/* Role Header */}
                <Stack direction="row" spacing={2} alignItems="center" mb={2.5}>
                  <Avatar
                    sx={{
                      bgcolor: alpha(item.color, 0.12),
                      color: item.color,
                      width: 54,
                      height: 54,
                      borderRadius: 3,
                    }}
                  >
                    {item.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={800} sx={{ fontSize: "1.1rem", lineHeight: 1.2 }}>
                      {item.role}
                    </Typography>
                    <Chip
                      label={item.badge}
                      size="small"
                      sx={{
                        mt: 0.5,
                        height: 20,
                        fontSize: "0.68rem",
                        fontWeight: 800,
                        bgcolor: alpha(item.color, 0.1),
                        color: item.color,
                      }}
                    />
                  </Box>
                </Stack>

                {/* Highlights List */}
                <Stack spacing={1.5} sx={{ mt: "auto" }}>
                  {item.highlights.map((point, i) => (
                    <Stack direction="row" spacing={1.25} alignItems="flex-start" key={i}>
                      <CheckCircle
                        sx={{
                          fontSize: 18,
                          color: item.color,
                          mt: 0.25,
                          flexShrink: 0,
                        }}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.86rem", lineHeight: 1.5 }}>
                        {point}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
