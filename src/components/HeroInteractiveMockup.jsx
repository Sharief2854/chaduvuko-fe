import React, { useState, useEffect } from "react";
import {
    Box, Paper, Typography, Button, Avatar, Chip, Stack,
    LinearProgress, alpha, useTheme, Tab, Tabs
} from "@mui/material";
import {
    CheckCircle, EmojiEvents, Lock, PlayCircleFilled,
    Https, GitHub, Launch, Code, Send, School
} from "@mui/icons-material";

export default function HeroInteractiveMockup() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const [activeTab, setActiveTab] = useState(0);

    // Auto-advance between Student View & Showcase View every 5 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveTab((prev) => (prev + 1) % 2);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <Box sx={{
            position: "relative",
            width: "100%",
            pt: { xs: 1, sm: 0 },
            userSelect: "none",
            WebkitUserSelect: "none",
            MozUserSelect: "none",
            msUserSelect: "none"
        }}>

            {/* ── 1. Floating Top Badge (Showcase Approved) ── */}
            <Paper elevation={0} sx={{
                position: "absolute",
                top: -24,
                right: -12,
                zIndex: 15,
                p: 1.5,
                px: 2.2,
                borderRadius: 3.5,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : alpha("#0056D2", 0.25)}`,
                boxShadow: isDark ? "0 18px 45px rgba(0,0,0,0.6)" : "0 14px 40px rgba(0,86,210,0.2)",
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                gap: 1.5,
                animation: "floatTop 5s ease-in-out infinite",
                "@keyframes floatTop": {
                    "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
                    "50%": { transform: "translateY(-8px) rotate(1.5deg)" }
                }
            }}>
                <Avatar sx={{ bgcolor: alpha("#D97706", 0.15), color: "#D97706", width: 38, height: 38 }}>
                    <EmojiEvents sx={{ fontSize: 22 }} />
                </Avatar>
                <Box>
                    <Typography variant="subtitle2" fontWeight={800} lineHeight={1.1} sx={{ color: isDark ? "white" : "#0F172A" }}>
                        Showcase Approved
                    </Typography>
                    <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Live Vercel Sandbox
                    </Typography>
                </Box>
            </Paper>

            {/* ── 2. Floating Bottom Badge (70%+ Benchmark) ── */}
            <Paper elevation={0} sx={{
                position: "absolute",
                bottom: -22,
                left: -22,
                zIndex: 15,
                p: 1.5,
                px: 2.2,
                borderRadius: 3.5,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : alpha("#059669", 0.25)}`,
                boxShadow: isDark ? "0 18px 45px rgba(0,0,0,0.6)" : "0 14px 40px rgba(5,150,105,0.2)",
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                gap: 1.5,
                animation: "floatBottom 5.5s ease-in-out infinite",
                "@keyframes floatBottom": {
                    "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
                    "50%": { transform: "translateY(8px) rotate(-1.5deg)" }
                }
            }}>
                <Avatar sx={{ bgcolor: alpha("#059669", 0.15), color: "#059669", width: 38, height: 38 }}>
                    <CheckCircle sx={{ fontSize: 22 }} />
                </Avatar>
                <Box>
                    <Typography variant="subtitle2" fontWeight={800} lineHeight={1.1} sx={{ color: isDark ? "white" : "#0F172A" }}>
                        70%+ Quiz Score
                    </Typography>
                    <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Topic Unlocked
                    </Typography>
                </Box>
            </Paper>

            {/* ── 3. Main macOS Glassmorphic Window Frame ── */}
            <Paper elevation={0} sx={{
                borderRadius: 4.5,
                overflow: "hidden",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.18)" : alpha("#0056D2", 0.25)}`,
                bgcolor: isDark ? "#0F172A" : "#FFFFFF",
                boxShadow: isDark
                    ? "0 30px 75px rgba(0,0,0,0.7), 0 0 50px rgba(0,86,210,0.25)"
                    : "0 25px 65px rgba(0, 86, 210, 0.16)",
                transition: "all 0.35s ease"
            }}>

                {/* macOS Window Top Navigation Header Bar */}
                <Box sx={{
                    px: 2.2,
                    py: 1.4,
                    bgcolor: isDark ? "#1E293B" : "#F1F5F9",
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}`
                }}>
                    <Stack direction="row" spacing={0.9}>
                        <Box sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: "#FF5F56", boxShadow: "0 2px 6px rgba(255,95,86,0.4)" }} />
                        <Box sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: "#FFBD2E", boxShadow: "0 2px 6px rgba(255,189,46,0.4)" }} />
                        <Box sx={{ width: 11, height: 11, borderRadius: "50%", bgcolor: "#27C93F", boxShadow: "0 2px 6px rgba(39,201,63,0.4)" }} />
                    </Stack>

                    <Box sx={{
                        flex: 1,
                        bgcolor: isDark ? "#0F172A" : "#FFFFFF",
                        borderRadius: 2,
                        px: 2,
                        py: 0.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 1,
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#CBD5E1"}`
                    }}>
                        <Https sx={{ fontSize: 13, color: "#10B981" }} />
                        <Typography variant="caption" sx={{ fontSize: "0.74rem", color: "text.secondary", fontWeight: 700 }}>
                            https://chaduvuko.vercel.app/{activeTab === 0 ? "student/dashboard" : "showcase"}
                        </Typography>
                    </Box>

                    <Chip
                        label="🟢 Live System"
                        size="small"
                        sx={{
                            bgcolor: alpha("#10B981", 0.15),
                            color: "#10B981",
                            fontWeight: 800,
                            fontSize: "0.65rem",
                            height: 22,
                            display: { xs: "none", sm: "flex" }
                        }}
                    />
                </Box>

                {/* Live System Preview Mode Switcher */}
                <Box sx={{ borderBottom: 1, borderColor: isDark ? "rgba(255,255,255,0.1)" : "divider", bgcolor: isDark ? "rgba(255,255,255,0.02)" : "#F8FAFC", px: 2 }}>
                    <Tabs
                        value={activeTab}
                        onChange={(e, val) => setActiveTab(val)}
                        variant="fullWidth"
                        sx={{
                            minHeight: 44,
                            "& .MuiTab-root": {
                                textTransform: "none",
                                fontWeight: 700,
                                fontSize: "0.85rem",
                                minHeight: 44,
                                color: "text.secondary"
                            }
                        }}
                    >
                        <Tab icon={<School sx={{ fontSize: 16 }} />} iconPosition="start" label="1. Student Dashboard" />
                        <Tab icon={<EmojiEvents sx={{ fontSize: 16 }} />} iconPosition="start" label="2. Student Showcase Portfolio" />
                    </Tabs>
                </Box>

                {/* Body Content Wrapper with Fixed Height and Pointer Events Disabled */}
                <Box sx={{ p: 3, height: 360, boxSizing: "border-box", overflow: "hidden", pointerEvents: "none" }}>

                    {/* ── TAB 0: STUDENT DASHBOARD ── */}
                    {activeTab === 0 && (
                        <Box sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            animation: "fadeIn 0.35s ease-in-out",
                            "@keyframes fadeIn": { from: { opacity: 0, transform: "translateY(4px)" }, to: { opacity: 1, transform: "translateY(0)" } }
                        }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Stack direction="row" spacing={1.5} alignItems="center">
                                    <Avatar sx={{ bgcolor: "#0056D2", fontWeight: 900, width: 38, height: 38 }}>R</Avatar>
                                    <Box>
                                        <Typography variant="subtitle2" fontWeight={800} lineHeight={1.1} sx={{ color: isDark ? "white" : "#0F172A" }}>
                                            Rahul Sharma
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Full-Stack Web Development
                                        </Typography>
                                    </Box>
                                </Stack>
                                <Chip label="75% Unlocked" color="primary" size="small" sx={{ fontWeight: 800, borderRadius: 1.5 }} />
                            </Stack>

                            {/* Progress bar */}
                            <Box sx={{ p: 1.5, borderRadius: 2.5, bgcolor: isDark ? "rgba(255,255,255,0.04)" : "#F8FAFC", border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "#E2E8F0"}` }}>
                                <Stack direction="row" justifyContent="space-between" mb={0.6}>
                                    <Typography variant="caption" fontWeight={800}>Course Progress Benchmark</Typography>
                                    <Typography variant="caption" fontWeight={800} color="primary.main">70%+ Benchmark Met</Typography>
                                </Stack>
                                <LinearProgress variant="determinate" value={75} sx={{ height: 8, borderRadius: 4, bgcolor: alpha("#0056D2", 0.15) }} />
                            </Box>

                            {/* Topic Cards */}
                            <Stack spacing={1}>
                                <Paper elevation={0} sx={{ p: 1.1, px: 1.6, borderRadius: 2, bgcolor: isDark ? "rgba(16, 185, 129, 0.12)" : "#F0FDF4", border: "1px solid #86EFAC", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <Stack direction="row" spacing={1.2} alignItems="center">
                                        <CheckCircle sx={{ color: "#16A34A", fontSize: 18 }} />
                                        <Box>
                                            <Typography variant="caption" fontWeight={800} display="block">1. React Hooks & State Management</Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.66rem" }}>Passed Quiz Score: 95%</Typography>
                                        </Box>
                                    </Stack>
                                    <Chip label="Unlocked" size="small" sx={{ bgcolor: "#DCFCE7", color: "#15803D", fontWeight: 800, fontSize: "0.64rem", height: 20 }} />
                                </Paper>

                                <Paper elevation={0} sx={{ p: 1.1, px: 1.6, borderRadius: 2, bgcolor: isDark ? "rgba(0, 86, 210, 0.16)" : "#EFF6FF", border: "1.5px solid #93C5FD", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <Stack direction="row" spacing={1.2} alignItems="center">
                                        <PlayCircleFilled sx={{ color: "#0056D2", fontSize: 18 }} />
                                        <Box>
                                            <Typography variant="caption" fontWeight={800} display="block">2. Node.js & Express REST APIs</Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.66rem" }}>Active Lesson • Watch Video</Typography>
                                        </Box>
                                    </Stack>
                                    <Chip label="In Progress" size="small" color="primary" sx={{ fontWeight: 800, fontSize: "0.64rem", height: 20 }} />
                                </Paper>

                                <Paper elevation={0} sx={{ p: 1.1, px: 1.6, borderRadius: 2, bgcolor: isDark ? "rgba(255, 255, 255, 0.03)" : "#F8FAFC", border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "#E2E8F0"}`, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: 0.75 }}>
                                    <Stack direction="row" spacing={1.2} alignItems="center">
                                        <Lock sx={{ color: "text.secondary", fontSize: 18 }} />
                                        <Box>
                                            <Typography variant="caption" fontWeight={700} display="block">3. MongoDB Schemas & Aggregation</Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.66rem" }}>Score 70%+ on Topic 2 Quiz to unlock</Typography>
                                        </Box>
                                    </Stack>
                                    <Chip label="Locked" size="small" variant="outlined" sx={{ fontWeight: 600, fontSize: "0.64rem", height: 20 }} />
                                </Paper>
                            </Stack>

                            {/* Task Submit Action */}
                            <Box sx={{ p: 1.2, px: 1.6, borderRadius: 2.5, bgcolor: isDark ? "rgba(0, 86, 210, 0.18)" : "#EEF2FF", border: `1px dashed ${isDark ? "#3B82F6" : "#6366F1"}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <Code sx={{ fontSize: 18, color: "#0056D2" }} />
                                    <Typography variant="caption" fontWeight={800} sx={{ color: isDark ? "#93C5FD" : "#4338CA" }}>Task: Build E-Commerce REST API</Typography>
                                </Stack>
                                <Button size="small" variant="contained" endIcon={<Send sx={{ fontSize: "12px !important" }} />} sx={{ bgcolor: "#0056D2", textTransform: "none", fontSize: "0.7rem", py: 0.4, borderRadius: 1.5, fontWeight: 800 }}>
                                    Submit Project
                                </Button>
                            </Box>
                        </Box>
                    )}

                    {/* ── TAB 1: SHOWCASE PORTFOLIO ── */}
                    {activeTab === 1 && (
                        <Box sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            animation: "fadeIn 0.35s ease-in-out",
                            "@keyframes fadeIn": { from: { opacity: 0, transform: "translateY(4px)" }, to: { opacity: 1, transform: "translateY(0)" } }
                        }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography variant="subtitle2" fontWeight={800} sx={{ color: isDark ? "white" : "#0F172A" }}>
                                    Public Student Showcase Portfolio
                                </Typography>
                                <Chip label="Approved Projects" color="success" size="small" sx={{ fontWeight: 800, borderRadius: 1.5 }} />
                            </Stack>

                            {/* Interactive Project Preview Card */}
                            <Paper elevation={0} sx={{ p: 2, borderRadius: 3, bgcolor: isDark ? "#1E293B" : "#F8FAFC", border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`, flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", mt: 1 }}>
                                <Stack direction="row" spacing={1.5} alignItems="center">
                                    <Avatar sx={{ bgcolor: "#0056D2", fontWeight: 900, width: 36, height: 36 }}>R</Avatar>
                                    <Box>
                                        <Typography variant="subtitle2" fontWeight={800} lineHeight={1.1}>
                                            Rahul Sharma
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            MERN Stack • Live Deployed Capstone App
                                        </Typography>
                                    </Box>
                                </Stack>

                                {/* Live Sandbox Window Mockup */}
                                <Box sx={{ borderRadius: 2, border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#CBD5E1"}`, bgcolor: isDark ? "#0F172A" : "#FFFFFF", p: 2.2, textAlign: "center", my: 1 }}>
                                    <Code sx={{ fontSize: 32, color: "#0056D2", mb: 0.5 }} />
                                    <Typography variant="caption" fontWeight={800} display="block">
                                        E-Commerce Full Stack Application
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.68rem" }}>
                                        React • Node.js • Express • MongoDB
                                    </Typography>
                                </Box>

                                <Stack direction="row" spacing={1.5}>
                                    <Button fullWidth size="small" variant="outlined" startIcon={<GitHub sx={{ fontSize: 14 }} />} sx={{ textTransform: "none", fontSize: "0.72rem", fontWeight: 700 }}>
                                        Repo
                                    </Button>
                                    <Button fullWidth size="small" variant="contained" endIcon={<Launch sx={{ fontSize: 14 }} />} sx={{ bgcolor: "#0056D2", textTransform: "none", fontSize: "0.72rem", fontWeight: 800 }}>
                                        Live Sandbox
                                    </Button>
                                </Stack>
                            </Paper>
                        </Box>
                    )}

                </Box>
            </Paper>

        </Box>
    );
}
