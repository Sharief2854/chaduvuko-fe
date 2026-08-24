import React, { useState, useEffect } from "react";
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
  Tab,
  Tabs,
} from "@mui/material";
import {
  CheckCircle,
  EmojiEvents,
  Lock,
  PlayCircleFilled,
  Https,
  GitHub,
  Launch,
  PictureAsPdf,
  Psychology,
  AutoAwesome,
  OpenInNew,
} from "@mui/icons-material";

export default function HeroInteractiveMockup() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [activeTab, setActiveTab] = useState(0);

  // Auto-advance between Student View, Showcase View & AI Resume View every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenResumeInNewTab = () => {
    window.open("/resume-templates", "_blank", "noopener,noreferrer");
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        pt: { xs: 1, sm: 0 },
        userSelect: "none",
        WebkitUserSelect: "none",
        MozUserSelect: "none",
        msUserSelect: "none",
      }}
    >
      {/* ── 1. Floating Top Badge (AI JD Match) ── */}
      <Paper
        elevation={0}
        sx={{
          position: "absolute",
          top: -24,
          right: -12,
          zIndex: 15,
          p: 1.4,
          px: 2.2,
          borderRadius: 3.5,
          bgcolor: isDark ? "#1E293B" : "#FFFFFF",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : alpha("#7C3AED", 0.25)}`,
          boxShadow: isDark ? "0 18px 45px rgba(0,0,0,0.6)" : "0 14px 40px rgba(124,58,237,0.2)",
          display: { xs: "none", sm: "flex" },
          alignItems: "center",
          gap: 1.5,
          animation: "floatTop 5s ease-in-out infinite",
          "@keyframes floatTop": {
            "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
            "50%": { transform: "translateY(-8px) rotate(1.5deg)" },
          },
        }}
      >
        <Avatar sx={{ bgcolor: alpha("#7C3AED", 0.15), color: "#7C3AED", width: 38, height: 38 }}>
          <Psychology sx={{ fontSize: 22 }} />
        </Avatar>
        <Box>
          <Typography variant="subtitle2" fontWeight={800} lineHeight={1.1} sx={{ color: isDark ? "white" : "#0F172A" }}>
            AI JD Tailored!
          </Typography>
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            92/100 ATS Match Rate 🎯
          </Typography>
        </Box>
      </Paper>

      {/* ── 2. Floating Bottom Badge (Quiz Benchmark) ── */}
      <Paper
        elevation={0}
        sx={{
          position: "absolute",
          bottom: -22,
          left: -16,
          zIndex: 15,
          p: 1.4,
          px: 2,
          borderRadius: 3.5,
          bgcolor: isDark ? "#1E293B" : "#FFFFFF",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : alpha("#059669", 0.25)}`,
          boxShadow: isDark ? "0 18px 45px rgba(0,0,0,0.6)" : "0 14px 40px rgba(5,150,105,0.18)",
          display: { xs: "none", sm: "flex" },
          alignItems: "center",
          gap: 1.2,
          animation: "floatBottom 6s ease-in-out infinite 1s",
          "@keyframes floatBottom": {
            "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
            "50%": { transform: "translateY(7px) rotate(-1.5deg)" },
          },
        }}
      >
        <Avatar sx={{ bgcolor: alpha("#059669", 0.15), color: "#059669", width: 36, height: 36 }}>
          <CheckCircle sx={{ fontSize: 20 }} />
        </Avatar>
        <Box>
          <Typography variant="subtitle2" fontWeight={800} lineHeight={1.1} sx={{ color: isDark ? "white" : "#0F172A" }}>
            Topic Unlocked (85%)
          </Typography>
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            Passed 70% Benchmark ✓
          </Typography>
        </Box>
      </Paper>

      {/* ── 3. Main Browser Device Frame ── */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.15)" : "rgba(0,86,210,0.15)"}`,
          boxShadow: isDark
            ? "0 30px 90px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)"
            : "0 25px 70px rgba(0,86,210,0.14), 0 0 0 1px rgba(0,86,210,0.05)",
          bgcolor: isDark ? "#0F172A" : "#FFFFFF",
        }}
      >
        {/* Browser Top Window Chrome */}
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
            <Box sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: "#EF4444" }} />
            <Box sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: "#F59E0B" }} />
            <Box sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: "#10B981" }} />
          </Stack>

          {/* Mini URL pill */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.8,
              bgcolor: isDark ? "rgba(255,255,255,0.05)" : "#FFFFFF",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"}`,
              px: 2,
              py: 0.4,
              borderRadius: 2,
            }}
          >
            <Https sx={{ fontSize: 13, color: "#10B981" }} />
            <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600, fontSize: "0.74rem" }}>
              app.chaduvuko.com/{activeTab === 0 ? "student/course" : activeTab === 1 ? "showcase" : "resume-templates"}
            </Typography>
          </Box>

          <Box sx={{ width: 40 }} />
        </Box>

        {/* Tab Selector Inside Mockup */}
        <Box
          sx={{
            px: 2.5,
            pt: 1,
            bgcolor: isDark ? "#0D1527" : "#F1F5F9",
            borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
          }}
        >
          <Tabs
            value={activeTab}
            onChange={(_, val) => setActiveTab(val)}
            sx={{
              minHeight: 38,
              "& .MuiTab-root": {
                minHeight: 38,
                py: 0,
                fontSize: "0.76rem",
                fontWeight: 700,
                textTransform: "none",
                borderRadius: "8px 8px 0 0",
              },
            }}
          >
            <Tab label="1. Student Course" />
            <Tab label="2. Public Showcase" />
            <Tab label="3. AI Resume Studio" />
          </Tabs>
        </Box>

        {/* Mockup Body Content */}
        <Box sx={{ p: { xs: 2.5, sm: 3 }, minHeight: 350, bgcolor: isDark ? "#0F172A" : "#FFFFFF" }}>
          {activeTab === 0 ? (
            /* TAB 0: Student Course View */
            <Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2.5,
                  flexWrap: "wrap",
                  gap: 1,
                }}
              >
                <Box>
                  <Typography variant="subtitle1" fontWeight={800} lineHeight={1.2}>
                    Full-Stack React & Node.js
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Batch: Web-Dev-2025 • Trainer: Rahul Sharma
                  </Typography>
                </Box>
                <Chip
                  label="80% Completed"
                  size="small"
                  color="success"
                  sx={{ fontWeight: 800, fontSize: "0.72rem", height: 24 }}
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <LinearProgress
                  variant="determinate"
                  value={80}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,86,210,0.1)",
                    "& .MuiLinearProgress-bar": {
                      background: "linear-gradient(90deg, #0056D2 0%, #00B4D8 100%)",
                    },
                  }}
                />
              </Box>

              {/* Topic 1: Completed & Unlocked */}
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  mb: 1.5,
                  bgcolor: isDark ? "rgba(16,185,129,0.06)" : "#F0FDF4",
                  borderColor: isDark ? "rgba(16,185,129,0.25)" : "rgba(16,185,129,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar sx={{ width: 34, height: 34, bgcolor: "#10B981", color: "white" }}>
                    <CheckCircle sx={{ fontSize: 20 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight={700}>
                      Topic 1: React State & Hooks
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Video Completed • Quiz Score: 90% (Passed)
                    </Typography>
                  </Box>
                </Stack>
                <Chip label="Unlocked" size="small" color="success" variant="outlined" sx={{ fontWeight: 700, fontSize: "0.68rem" }} />
              </Paper>

              {/* Topic 2: Active / Quiz Benchmark */}
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  mb: 1.5,
                  bgcolor: isDark ? "rgba(0,86,210,0.08)" : "#EFF6FF",
                  borderColor: isDark ? "rgba(0,86,210,0.3)" : "rgba(0,86,210,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar sx={{ width: 34, height: 34, bgcolor: "#0056D2", color: "white" }}>
                    <PlayCircleFilled sx={{ fontSize: 20 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight={700}>
                      Topic 2: API Integration & Async
                    </Typography>
                    <Typography variant="caption" color="primary" fontWeight={700}>
                      Take Quiz (70% required to unlock Topic 3)
                    </Typography>
                  </Box>
                </Stack>
                <Button size="small" variant="contained" sx={{ fontSize: "0.72rem", py: 0.4, borderRadius: 1.5, textTransform: "none", fontWeight: 700 }}>
                  Take Quiz
                </Button>
              </Paper>

              {/* Topic 3: Locked */}
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  bgcolor: isDark ? "rgba(255,255,255,0.02)" : "#FAFAFA",
                  borderColor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: 0.65,
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar sx={{ width: 34, height: 34, bgcolor: isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0", color: "text.secondary" }}>
                    <Lock sx={{ fontSize: 18 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight={600}>
                      Topic 3: Node.js & Database Architecture
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Pass Topic 2 Quiz benchmark to unlock
                    </Typography>
                  </Box>
                </Stack>
                <Chip label="Locked" size="small" variant="outlined" sx={{ fontSize: "0.68rem" }} />
              </Paper>
            </Box>
          ) : activeTab === 1 ? (
            /* TAB 1: Live Public Showcase */
            <Box>
              <Box sx={{ mb: 2.5 }}>
                <Typography variant="subtitle1" fontWeight={800} lineHeight={1.2}>
                  Student Capstone Showcase
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Real projects evaluated by industry trainers & deployed live.
                </Typography>
              </Box>

              <Paper
                variant="outlined"
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  bgcolor: isDark ? "#182238" : "#F8FAFC",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,86,210,0.15)"}`,
                }}
              >
                <Stack direction="row" spacing={2} alignItems="flex-start" mb={2}>
                  <Avatar sx={{ width: 44, height: 44, bgcolor: "secondary.main", fontWeight: 800 }}>
                    SK
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={1} mb={0.3}>
                      <Typography variant="subtitle2" fontWeight={800}>
                        Suresh Kumar
                      </Typography>
                      <Chip
                        icon={<EmojiEvents sx={{ fontSize: "14px !important" }} />}
                        label="Top Rated"
                        size="small"
                        color="warning"
                        sx={{ height: 20, fontSize: "0.68rem", fontWeight: 800 }}
                      />
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      AI E-Commerce Cloud Platform • Full-Stack
                    </Typography>
                  </Box>
                </Stack>

                <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.82rem", lineHeight: 1.55, mb: 2 }}>
                  Engineered with React 19, Node.js, and MongoDB. Features real-time payment gateway simulation, live inventory tracking, and JWT auth.
                </Typography>

                <Stack direction="row" spacing={1} flexWrap="wrap" gap={0.5} mb={2.5}>
                  <Chip label="React.js" size="small" sx={{ fontSize: "0.7rem", height: 22 }} />
                  <Chip label="Node.js" size="small" sx={{ fontSize: "0.7rem", height: 22 }} />
                  <Chip label="MongoDB" size="small" sx={{ fontSize: "0.7rem", height: 22 }} />
                  <Chip label="Vercel" size="small" color="primary" sx={{ fontSize: "0.7rem", height: 22 }} />
                </Stack>

                <Stack direction="row" spacing={1.5}>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<GitHub sx={{ fontSize: 16 }} />}
                    sx={{ fontSize: "0.75rem", borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                  >
                    View Code
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    endIcon={<Launch sx={{ fontSize: 16 }} />}
                    sx={{ fontSize: "0.75rem", borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                  >
                    Live Demo
                  </Button>
                </Stack>
              </Paper>
            </Box>
          ) : (
            /* TAB 2: AI ATS Resume Studio & JD Tailor */
            <Box>
              <Box sx={{ mb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={800} lineHeight={1.2}>
                    AI ATS Resume Studio & JD Tailor
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    5 Recruiter-Approved Templates • Gemini AI Live Scan
                  </Typography>
                </Box>
                <Chip
                  label="ATS: 92/100"
                  size="small"
                  color="success"
                  sx={{ fontWeight: 800, fontSize: "0.72rem", height: 24 }}
                />
              </Box>

              {/* Tailor Snapshot Card */}
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  bgcolor: isDark ? "rgba(124,58,237,0.08)" : "#F5F3FF",
                  borderColor: alpha("#7C3AED", 0.3),
                  mb: 1.5,
                }}
              >
                <Stack direction="row" spacing={1} alignItems="center" mb={0.75}>
                  <AutoAwesome sx={{ fontSize: 16, color: "#7C3AED" }} />
                  <Typography variant="caption" fontWeight={800} color="secondary.main">
                    JD Match: Python Backend Developer
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block", lineHeight: 1.45, mb: 1 }}>
                  Summary tailored with Django ORM, FastAPI, PostgreSQL, and Docker containerization.
                </Typography>
                <Stack direction="row" spacing={0.5} flexWrap="wrap" gap={0.4}>
                  {["Python", "Django", "FastAPI", "PostgreSQL", "Docker"].map((tag, i) => (
                    <Chip key={i} label={tag} size="small" sx={{ height: 20, fontSize: "0.65rem", fontWeight: 700 }} />
                  ))}
                </Stack>
              </Paper>

              <Stack direction="row" spacing={1.5} alignItems="center">
                <Button
                  size="small"
                  variant="contained"
                  color="secondary"
                  endIcon={<OpenInNew sx={{ fontSize: "14px !important" }} />}
                  onClick={handleOpenResumeInNewTab}
                  sx={{ fontSize: "0.75rem", borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                >
                  Launch Studio (Free)
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<PictureAsPdf sx={{ fontSize: 15 }} />}
                  onClick={handleOpenResumeInNewTab}
                  sx={{ fontSize: "0.75rem", borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                >
                  5 Templates
                </Button>
              </Stack>
            </Box>
          )}
        </Box>
      </Paper>
    </Box>
  );
}
