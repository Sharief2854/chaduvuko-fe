import React from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Avatar,
  Chip,
  Stack,
  LinearProgress,
  alpha,
  useTheme,
} from "@mui/material";
import {
  CheckCircle,
  PlayCircleFilled,
  AutoAwesome,
  OpenInNew,
  Code,
  School,
  PictureAsPdf,
  Https,
} from "@mui/icons-material";

export default function HeroInteractiveMockup() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const handleOpenResume = () => {
    window.open("/resume-templates", "_blank", "noopener,noreferrer");
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: 540,
        mx: "auto",
        userSelect: "none",
      }}
    >
      {/* ── Main Clean Browser Card ── */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,86,210,0.12)"}`,
          boxShadow: isDark
            ? "0 25px 60px rgba(0,0,0,0.6)"
            : "0 20px 50px rgba(0,86,210,0.1)",
          bgcolor: isDark ? "#0F172A" : "#FFFFFF",
        }}
      >
        {/* Minimalist Top Chrome */}
        <Box
          sx={{
            px: 2.5,
            py: 1.5,
            bgcolor: isDark ? "#0A0F1D" : "#F8FAFC",
            borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#EF4444" }} />
            <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#F59E0B" }} />
            <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#10B981" }} />
          </Stack>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.8,
              bgcolor: isDark ? "rgba(255,255,255,0.05)" : "#FFFFFF",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
              px: 1.8,
              py: 0.4,
              borderRadius: 2,
            }}
          >
            <Https sx={{ fontSize: 13, color: "#10B981" }} />
            <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600, fontSize: "0.72rem" }}>
              app.chaduvuko.com
            </Typography>
          </Box>

          <Box sx={{ width: 32 }} />
        </Box>

        {/* Card Body */}
        <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          {/* Header Progress */}
          <Box sx={{ mb: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Avatar sx={{ width: 32, height: 32, bgcolor: alpha(theme.palette.primary.main, 0.15), color: "primary.main" }}>
                  <School sx={{ fontSize: 18 }} />
                </Avatar>
                <Box>
                  <Typography variant="subtitle2" fontWeight={800} lineHeight={1.1}>
                    Full-Stack Web Development
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Sequential Unlocking Track
                  </Typography>
                </Box>
              </Stack>
              <Chip
                label="80% Completed"
                size="small"
                color="success"
                sx={{ fontWeight: 800, fontSize: "0.7rem", height: 22 }}
              />
            </Stack>

            <LinearProgress
              variant="determinate"
              value={80}
              sx={{
                height: 6,
                borderRadius: 3,
                bgcolor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,86,210,0.1)",
                "& .MuiLinearProgress-bar": {
                  background: "linear-gradient(90deg, #0056D2 0%, #7C3AED 100%)",
                },
              }}
            />
          </Box>

          {/* 3 Step Trackers */}
          <Stack spacing={1.5} mb={3}>
            {/* Step 1: Video Topic */}
            <Paper
              variant="outlined"
              sx={{
                p: 1.5,
                px: 2,
                borderRadius: 2.5,
                bgcolor: isDark ? "rgba(16,185,129,0.06)" : "#F0FDF4",
                borderColor: isDark ? "rgba(16,185,129,0.25)" : "rgba(16,185,129,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <CheckCircle sx={{ fontSize: 20, color: "#10B981" }} />
                <Typography variant="body2" fontWeight={700}>
                  Topic 1: React State & Custom Hooks
                </Typography>
              </Stack>
              <Chip label="Passed ✓" size="small" color="success" variant="outlined" sx={{ height: 20, fontSize: "0.68rem", fontWeight: 700 }} />
            </Paper>

            {/* Step 2: Quiz Benchmark */}
            <Paper
              variant="outlined"
              sx={{
                p: 1.5,
                px: 2,
                borderRadius: 2.5,
                bgcolor: isDark ? "rgba(0,86,210,0.08)" : "#EFF6FF",
                borderColor: isDark ? "rgba(0,86,210,0.25)" : "rgba(0,86,210,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <PlayCircleFilled sx={{ fontSize: 20, color: "primary.main" }} />
                <Typography variant="body2" fontWeight={700}>
                  Topic 2: REST APIs & Backend Routing
                </Typography>
              </Stack>
              <Chip label="70%+ Benchmark" size="small" color="primary" sx={{ height: 20, fontSize: "0.68rem", fontWeight: 700 }} />
            </Paper>

            {/* Step 3: AI Resume & JD Tailor */}
            <Paper
              variant="outlined"
              sx={{
                p: 1.5,
                px: 2,
                borderRadius: 2.5,
                bgcolor: isDark ? "rgba(124,58,237,0.08)" : "#FAF5FF",
                borderColor: isDark ? "rgba(124,58,237,0.25)" : "rgba(124,58,237,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <AutoAwesome sx={{ fontSize: 20, color: "secondary.main" }} />
                <Typography variant="body2" fontWeight={700}>
                  AI ATS Resume Studio & JD Tailor
                </Typography>
              </Stack>
              <Chip label="92/100 ATS" size="small" color="secondary" sx={{ height: 20, fontSize: "0.68rem", fontWeight: 800 }} />
            </Paper>
          </Stack>

          {/* Bottom Direct Trigger Button */}
          <Button
            variant="contained"
            fullWidth
            color="secondary"
            endIcon={<OpenInNew sx={{ fontSize: 16 }} />}
            onClick={handleOpenResume}
            sx={{
              py: 1.2,
              borderRadius: 2.5,
              fontWeight: 800,
              fontSize: "0.86rem",
              textTransform: "none",
              background: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
              boxShadow: "0 4px 14px rgba(124,58,237,0.25)",
              "&:hover": {
                background: "linear-gradient(135deg, #6D28D9 0%, #4338CA 100%)",
              },
            }}
          >
            Try Free AI Resume Studio Now
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
