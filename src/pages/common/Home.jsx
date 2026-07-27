import { useTheme, useMediaQuery, alpha } from "@mui/material";
import {
    Box, Container, Typography, Button, Grid, Avatar,
    Chip, Stack, Paper, Divider, Card, CardContent, IconButton, LinearProgress
} from "@mui/material";
import {
    School, ArrowForward, VideoLibrary, Quiz, Assignment,
    EmojiEvents, BarChart, SupportAgent, Code, AutoAwesome,
    CheckCircle, Person, SupervisorAccount, AdminPanelSettings,
    Lock, PlayCircleFilled, Verified, Storage, FileDownload, Navigation
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import HeroInteractiveMockup from "../../components/HeroInteractiveMockup";

/* ─── Platform Features Definition ─── */
const features = [
    {
        icon: <VideoLibrary sx={{ fontSize: 28 }} />,
        title: "Structured Video Lessons",
        desc: "Topic-wise organized video lectures tailored for step-by-step tech mastery at your own pace.",
        color: "#0056D2"
    },
    {
        icon: <Quiz sx={{ fontSize: 28 }} />,
        title: "Interactive Quizzes",
        desc: "Automated MCQ assessments requiring a 70%+ score threshold to unlock sequential course topics.",
        color: "#7C3AED"
    },
    {
        icon: <Assignment sx={{ fontSize: 28 }} />,
        title: "Real Project Tasks",
        desc: "Trainer-assigned practical projects. Submit your source code repositories and live Vercel deployments.",
        color: "#059669"
    },
    {
        icon: <EmojiEvents sx={{ fontSize: 28 }} />,
        title: "Public Student Showcase",
        desc: "Approved student capstone projects are featured live on our public portfolio for recruiters and peers.",
        color: "#D97706"
    },
    {
        icon: <BarChart sx={{ fontSize: 28 }} />,
        title: "Comprehensive Analytics",
        desc: "Track completed topics, quiz performance metrics, and batch progress with visual dashboards.",
        color: "#0284C7"
    },
    {
        icon: <SupportAgent sx={{ fontSize: 28 }} />,
        title: "Trainer Feedback & Grading",
        desc: "Direct trainer evaluation, personalized feedback comments, and single-click showcase moderation.",
        color: "#DC2626"
    },
];

/* ─── Role Experiences ─── */
const roles = [
    {
        icon: <Person sx={{ fontSize: 32 }} />,
        role: "Student Portal",
        badge: "Learn & Build",
        color: "#0056D2",
        highlights: [
            "Watch topic video lessons on demand",
            "Pass 70%+ quiz benchmarks to unlock topics",
            "Submit GitHub & Vercel project URLs",
            "Get featured on the public Showcase"
        ]
    },
    {
        icon: <SupervisorAccount sx={{ fontSize: 32 }} />,
        role: "Trainer Dashboard",
        badge: "Teach & Grade",
        color: "#7C3AED",
        highlights: [
            "Assign custom submission forms & tasks",
            "Import tasks directly via Excel or Google Sheets",
            "Grade student submissions with feedback",
            "Approve top projects for the Public Showcase"
        ]
    },
    {
        icon: <AdminPanelSettings sx={{ fontSize: 32 }} />,
        role: "Admin Control",
        badge: "Moderate & Manage",
        color: "#059669",
        highlights: [
            "Manage courses, topics, and batches",
            "Moderate student project showcase items",
            "Track system activity & user accounts",
            "Configure platform-wide settings"
        ]
    }
];

/* ─── Key Platform Stats ─── */
const stats = [
    { label: "Quiz Benchmark", value: "70%+", sub: "Topic Unlock Required" },
    { label: "Practical Tasks", value: "100%", sub: "GitHub & Vercel Links" },
    { label: "Showcase Sandbox", value: "Interactive", sub: "Live App Previews" },
    { label: "Data Automation", value: "Excel & Sheets", sub: "1-Click Trainer Import" }
];

export default function Home() {
    const theme = useTheme();
    const navigate = useNavigate();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isDark = theme.palette.mode === "dark";

    return (
        <Box sx={{ bgcolor: "background.default", color: "text.primary", overflowX: "hidden" }}>

            {/* ── HERO SECTION ── */}
            <Box sx={{
                minHeight: "92vh",
                display: "flex",
                alignItems: "center",
                background: isDark
                    ? "linear-gradient(135deg, #070B14 0%, #0F172A 50%, #0A1120 100%)"
                    : "linear-gradient(135deg, #EFF6FF 0%, #E0EDFF 50%, #FFFFFF 100%)",
                position: "relative",
                overflow: "hidden",
                pt: { xs: 12, md: 8 },
                pb: { xs: 8, md: 8 },
                borderBottom: 1,
                borderColor: "divider"
            }}>
                {/* Decorative Glowing Background Gradients */}
                <Box sx={{
                    position: "absolute", width: 600, height: 600,
                    borderRadius: "50%",
                    background: isDark
                        ? "radial-gradient(circle, rgba(0, 86, 210, 0.18) 0%, rgba(0, 0, 0, 0) 70%)"
                        : "radial-gradient(circle, rgba(0, 86, 210, 0.12) 0%, rgba(0, 0, 0, 0) 70%)",
                    top: "-150px", right: "-120px", pointerEvents: "none"
                }} />
                <Box sx={{
                    position: "absolute", width: 500, height: 500,
                    borderRadius: "50%",
                    background: isDark
                        ? "radial-gradient(circle, rgba(124, 58, 237, 0.14) 0%, rgba(0, 0, 0, 0) 70%)"
                        : "radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, rgba(0, 0, 0, 0) 70%)",
                    bottom: "-100px", left: "-80px", pointerEvents: "none"
                }} />

                <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
                    <Grid container spacing={6} alignItems="center">
                        
                        {/* Left Column: Hero Text & Call-To-Actions */}
                        <Grid size={{ xs: 12, md: 6.5 }}>
                            <Chip
                                icon={<AutoAwesome sx={{ fontSize: 16, color: "#0056D2 !important" }} />}
                                label="✨ Next-Gen Tech LMS Platform"
                                sx={{
                                    bgcolor: isDark ? "rgba(0, 86, 210, 0.2)" : alpha("#0056D2", 0.08),
                                    color: isDark ? "#93C5FD" : "#0056D2",
                                    border: `1px solid ${isDark ? "rgba(0, 86, 210, 0.4)" : alpha("#0056D2", 0.25)}`,
                                    fontWeight: 700,
                                    mb: 3,
                                    px: 0.5,
                                    fontSize: "0.82rem"
                                }}
                            />
                            
                            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
                                <Box
                                    component="img"
                                    src="/logo.jpg"
                                    alt="chaduvuko logo"
                                    sx={{
                                        width: { xs: 48, md: 58 },
                                        height: { xs: 48, md: 58 },
                                        borderRadius: "16px",
                                        boxShadow: isDark ? "0 4px 24px rgba(0,0,0,0.5)" : "0 6px 20px rgba(0,86,210,0.22)",
                                        border: `2px solid ${isDark ? "rgba(255,255,255,0.2)" : "#FFFFFF"}`
                                    }}
                                />
                                <Typography sx={{
                                    fontWeight: 900,
                                    color: isDark ? "white" : "#0F172A",
                                    lineHeight: 1,
                                    letterSpacing: "-0.04em",
                                    fontSize: { xs: "2.8rem", sm: "3.6rem", md: "4.4rem" }
                                }}>
                                    chaduvuko
                                </Typography>
                            </Stack>

                            <Typography variant="h5" sx={{
                                fontWeight: 800,
                                color: isDark ? "#93C5FD" : "#0056D2",
                                mb: 2,
                                fontSize: { xs: "1.2rem", sm: "1.45rem", md: "1.6rem" },
                                lineHeight: 1.3,
                                letterSpacing: "-0.02em"
                            }}>
                                Learn Tech. Pass Topic Benchmarks. Showcase Live Projects.
                            </Typography>

                            <Typography variant="body1" sx={{
                                color: isDark ? "rgba(255, 255, 255, 0.85)" : "#475569",
                                mb: 4,
                                maxWidth: 560,
                                lineHeight: 1.75,
                                fontWeight: 400,
                                fontSize: { xs: "1rem", md: "1.1rem" }
                            }}>
                                Watch structured video lectures, clear <strong>70%+ quiz scores</strong> to unlock sequential topics, submit trainer-assigned project links, and get your portfolio showcased live.
                            </Typography>

                            {/* Action Buttons */}
                            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={5}>
                                <Button
                                    variant="contained"
                                    size="large"
                                    endIcon={<ArrowForward />}
                                    onClick={() => navigate("/register")}
                                    sx={{
                                        bgcolor: "#0056D2",
                                        color: "white",
                                        px: 4,
                                        py: 1.6,
                                        borderRadius: 2.5,
                                        fontWeight: 800,
                                        fontSize: "1rem",
                                        textTransform: "none",
                                        boxShadow: "0 10px 28px rgba(0,86,210,0.35)",
                                        "&:hover": { bgcolor: "#0043A4", transform: "translateY(-2px)" },
                                        transition: "all 0.2s"
                                    }}
                                >
                                    Get Started Free
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    startIcon={<EmojiEvents />}
                                    onClick={() => navigate("/showcase")}
                                    sx={{
                                        color: isDark ? "white" : "#0F172A",
                                        borderColor: isDark ? "rgba(255, 255, 255, 0.35)" : "rgba(15, 23, 42, 0.25)",
                                        borderWidth: "1.5px",
                                        px: 3.5,
                                        py: 1.6,
                                        borderRadius: 2.5,
                                        fontWeight: 700,
                                        fontSize: "1rem",
                                        textTransform: "none",
                                        "&:hover": {
                                            borderColor: isDark ? "white" : "#0F172A",
                                            bgcolor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(15, 23, 42, 0.05)",
                                            transform: "translateY(-2px)"
                                        },
                                        transition: "all 0.2s"
                                    }}
                                >
                                    Student Showcase
                                </Button>
                            </Stack>

                            {/* Key Stats Bar */}
                            <Grid container spacing={2} sx={{ pt: 3, borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)"}` }}>
                                {stats.map((st, idx) => (
                                    <Grid size={{ xs: 6, sm: 3 }} key={idx}>
                                        <Typography variant="h6" fontWeight={900} sx={{ color: isDark ? "white" : "#0F172A", lineHeight: 1.1 }}>
                                            {st.value}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: isDark ? "rgba(255,255,255,0.65)" : "#64748B", fontWeight: 600 }}>
                                            {st.label}
                                        </Typography>
                                    </Grid>
                                ))}
                            </Grid>
                        </Grid>

                        {/* Right Column: Standalone Interactive Hero Mockup Component */}
                        <Grid size={{ xs: 12, md: 5.5 }}>
                            <HeroInteractiveMockup />
                        </Grid>

                    </Grid>
                </Container>
            </Box>

            {/* ── FEATURES SECTION ── */}
            <Box sx={{ py: { xs: 8, md: 11 }, bgcolor: isDark ? "#0b101d" : "#FFFFFF" }}>
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: "center", mb: 7 }}>
                        <Chip
                            label="Core Capabilities"
                            color="primary"
                            variant="outlined"
                            sx={{ mb: 2, fontWeight: 700, borderRadius: 2 }}
                        />
                        <Typography variant={isMobile ? "h5" : "h3"} fontWeight={900} gutterBottom sx={{ letterSpacing: "-0.03em" }}>
                            Designed for Complete Tech Mastery
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 540, mx: "auto", fontSize: "1rem" }}>
                            From video lectures to trainer-graded GitHub & Vercel submissions — <strong>chaduvuko</strong> provides an end-to-end learning environment.
                        </Typography>
                    </Box>

                    <Grid container spacing={3.5}>
                        {features.map((f, i) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                                <Paper elevation={0} sx={{
                                    p: 3.5,
                                    height: "100%",
                                    borderRadius: 3.5,
                                    bgcolor: isDark ? "#131b2e" : "#F8FAFC",
                                    border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : theme.palette.divider}`,
                                    transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
                                    boxShadow: isDark ? "0 6px 24px rgba(0,0,0,0.4)" : "0 2px 10px rgba(0,0,0,0.02)",
                                    "&:hover": {
                                        transform: "translateY(-6px) scale(1.02)",
                                        boxShadow: `0 16px 36px ${alpha(f.color, 0.2)}`,
                                        borderColor: f.color
                                    }
                                }}>
                                    <Avatar sx={{
                                        bgcolor: alpha(f.color, 0.15),
                                        color: f.color,
                                        width: 54,
                                        height: 54,
                                        mb: 2.5,
                                        boxShadow: `0 4px 14px ${alpha(f.color, 0.25)}`
                                    }}>
                                        {f.icon}
                                    </Avatar>
                                    <Typography variant="h6" fontWeight={800} gutterBottom sx={{ fontSize: "1.1rem" }}>
                                        {f.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                                        {f.desc}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* ── ROLE EXPERIENCES SECTION ── */}
            <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: isDark ? "#070b14" : "#F1F5F9", borderTop: 1, borderColor: "divider" }}>
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: "center", mb: 7 }}>
                        <Chip label="Tailored Experience" color="primary" variant="outlined" sx={{ mb: 2, fontWeight: 700, borderRadius: 2 }} />
                        <Typography variant={isMobile ? "h5" : "h3"} fontWeight={900} gutterBottom sx={{ letterSpacing: "-0.03em" }}>
                            Built for Students, Trainers & Admins
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: "auto" }}>
                            Each role gets a dedicated workflow tuned for productivity and progress.
                        </Typography>
                    </Box>

                    <Grid container spacing={3.5}>
                        {roles.map((r, idx) => (
                            <Grid size={{ xs: 12, md: 4 }} key={idx}>
                                <Paper elevation={0} sx={{
                                    p: 4,
                                    height: "100%",
                                    borderRadius: 4,
                                    bgcolor: isDark ? "#131b2e" : "#FFFFFF",
                                    border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : theme.palette.divider}`,
                                    transition: "all 0.3s ease",
                                    boxShadow: isDark ? "0 8px 28px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.03)",
                                    "&:hover": {
                                        transform: "translateY(-6px)",
                                        borderColor: r.color,
                                        boxShadow: `0 16px 40px ${alpha(r.color, 0.2)}`
                                    }
                                }}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                                        <Avatar sx={{ bgcolor: alpha(r.color, 0.15), color: r.color, width: 56, height: 56 }}>
                                            {r.icon}
                                        </Avatar>
                                        <Chip label={r.badge} size="small" sx={{ bgcolor: alpha(r.color, 0.12), color: r.color, fontWeight: 700 }} />
                                    </Stack>

                                    <Typography variant="h6" fontWeight={800} gutterBottom>
                                        {r.role}
                                    </Typography>

                                    <Stack spacing={1.5} sx={{ mt: 2.5 }}>
                                        {r.highlights.map((hl, i) => (
                                            <Stack direction="row" spacing={1.25} alignItems="center" key={i}>
                                                <CheckCircle sx={{ fontSize: 18, color: r.color, flexShrink: 0 }} />
                                                <Typography variant="body2" color="text.secondary" fontWeight={500}>
                                                    {hl}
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

            {/* ── SHOWCASE CTA BANNER ── */}
            <Box sx={{ py: { xs: 7, md: 10 }, bgcolor: isDark ? "#090e1a" : "#FFFFFF", borderTop: 1, borderColor: "divider" }}>
                <Container maxWidth="md">
                    <Paper elevation={0} sx={{
                        p: { xs: 4, md: 7 },
                        textAlign: "center",
                        borderRadius: 4,
                        background: isDark
                            ? "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
                            : "linear-gradient(135deg, #0043A4 0%, #0056D2 100%)",
                        color: "white",
                        position: "relative",
                        overflow: "hidden",
                        border: isDark ? "1px solid rgba(255,255,255,0.12)" : "none",
                        boxShadow: isDark ? "0 20px 60px rgba(0,0,0,0.6)" : "0 16px 45px rgba(0,86,210,0.22)"
                    }}>
                        <Box sx={{ position: "absolute", width: 260, height: 260, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.06)", top: -70, right: -70 }} />
                        <Box sx={{ position: "absolute", width: 180, height: 180, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.06)", bottom: -50, left: -40 }} />
                        
                        <EmojiEvents sx={{ fontSize: 52, color: "#FBBF24", mb: 2, position: "relative", zIndex: 1 }} />
                        <Typography variant="h4" fontWeight={900} gutterBottom sx={{ letterSpacing: "-0.02em", position: "relative", zIndex: 1 }}>
                            Explore Live Student Showcase
                        </Typography>
                        <Typography variant="body1" sx={{ opacity: 0.9, mb: 4, maxWidth: 500, mx: "auto", lineHeight: 1.7, position: "relative", zIndex: 1 }}>
                            Discover live deployed web applications and GitHub repositories created by students, reviewed and approved by trainers.
                        </Typography>

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center" sx={{ position: "relative", zIndex: 1 }}>
                            <Button
                                variant="contained"
                                size="large"
                                startIcon={<EmojiEvents />}
                                onClick={() => navigate("/showcase")}
                                sx={{
                                    bgcolor: "white",
                                    color: "#0056D2",
                                    fontWeight: 800,
                                    px: 4,
                                    py: 1.4,
                                    borderRadius: 2.5,
                                    textTransform: "none",
                                    fontSize: "0.95rem",
                                    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                                    "&:hover": { bgcolor: "#F0F7FF" }
                                }}
                            >
                                Open Showcase Portfolio
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                endIcon={<ArrowForward />}
                                onClick={() => navigate("/register")}
                                sx={{
                                    color: "white",
                                    borderColor: "rgba(255,255,255,0.5)",
                                    fontWeight: 700,
                                    px: 4,
                                    py: 1.4,
                                    borderRadius: 2.5,
                                    textTransform: "none",
                                    fontSize: "0.95rem",
                                    "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.1)" }
                                }}
                            >
                                Register Now
                            </Button>
                        </Stack>
                    </Paper>
                </Container>
            </Box>

            {/* ── FOOTER ── */}
            <Box component="footer" sx={{
                bgcolor: isDark ? "#04070d" : "#F1F5F9",
                color: isDark ? "rgba(255, 255, 255, 0.75)" : "text.secondary",
                borderTop: 1,
                borderColor: "divider",
                pt: 8,
                pb: 4
            }}>
                <Container maxWidth="lg">
                    <Grid container spacing={5} mb={6}>
                        
                        {/* Brand Info */}
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Stack direction="row" spacing={1.5} alignItems="center" mb={2}>
                                <Box
                                    component="img"
                                    src="/logo.jpg"
                                    alt="chaduvuko logo"
                                    sx={{ width: 34, height: 34, borderRadius: "8px", objectFit: "cover" }}
                                />
                                <Typography variant="h6" fontWeight={900} sx={{ color: isDark ? "white" : "#0F172A", letterSpacing: "-0.02em" }}>
                                    chaduvuko
                                </Typography>
                            </Stack>
                            <Typography variant="body2" sx={{ lineHeight: 1.8, maxWidth: 340, color: isDark ? "rgba(255, 255, 255, 0.6)" : "text.secondary", mb: 2.5 }}>
                                An advanced Learning Management System designed to empower students through structured video lectures, topic quizzes, hands-on tasks, and trainer-guided feedback.
                            </Typography>
                            <Typography variant="caption" sx={{ color: isDark ? "rgba(255, 255, 255, 0.45)" : "text.secondary" }}>
                                Developed by <Box component="span" sx={{ color: "#0056D2", fontWeight: 700 }}>Sharief</Box>
                            </Typography>
                        </Grid>

                        {/* Quick Navigation Links */}
                        <Grid size={{ xs: 6, md: 3 }}>
                            <Typography variant="caption" fontWeight={800} sx={{ color: isDark ? "rgba(255, 255, 255, 0.45)" : "text.secondary", textTransform: "uppercase", letterSpacing: 1.2, display: "block", mb: 2 }}>
                                Navigation
                            </Typography>
                            {[
                                { label: "Home", path: "/" },
                                { label: "Student Showcase", path: "/showcase" },
                                { label: "Login Portal", path: "/login" },
                                { label: "Register Account", path: "/register" },
                            ].map(link => (
                                <Typography
                                    key={link.path}
                                    component="a"
                                    href={link.path}
                                    sx={{
                                        display: "block",
                                        mb: 1.4,
                                        color: isDark ? "rgba(255, 255, 255, 0.65)" : "text.primary",
                                        textDecoration: "none",
                                        fontSize: "0.9rem",
                                        transition: "color 0.2s",
                                        "&:hover": { color: "#0056D2" }
                                    }}
                                >
                                    {link.label}
                                </Typography>
                            ))}
                        </Grid>

                        {/* Platform Role Overview */}
                        <Grid size={{ xs: 6, md: 4 }}>
                            <Typography variant="caption" fontWeight={800} sx={{ color: isDark ? "rgba(255, 255, 255, 0.45)" : "text.secondary", textTransform: "uppercase", letterSpacing: 1.2, display: "block", mb: 2 }}>
                                Learning Platform
                            </Typography>
                            <Typography variant="body2" sx={{ color: isDark ? "rgba(255, 255, 255, 0.65)" : "text.secondary", lineHeight: 1.7, mb: 1 }}>
                                • Student Course & Task Portal
                            </Typography>
                            <Typography variant="body2" sx={{ color: isDark ? "rgba(255, 255, 255, 0.65)" : "text.secondary", lineHeight: 1.7, mb: 1 }}>
                                • Trainer Grading & Excel Import
                            </Typography>
                            <Typography variant="body2" sx={{ color: isDark ? "rgba(255, 255, 255, 0.65)" : "text.secondary", lineHeight: 1.7 }}>
                                • Public Sandbox Showcase
                            </Typography>
                        </Grid>

                    </Grid>

                    <Divider sx={{ borderColor: "divider", mb: 3.5 }} />

                    <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems="center" spacing={1.5}>
                        <Typography variant="caption" sx={{ color: isDark ? "rgba(255, 255, 255, 0.45)" : "text.secondary" }}>
                            © {new Date().getFullYear()} <strong>chaduvuko</strong>. All rights reserved.
                        </Typography>
                        <Typography variant="caption" sx={{ color: isDark ? "rgba(255, 255, 255, 0.45)" : "text.secondary" }}>
                            Developed with ❤️ by <Box component="span" sx={{ color: "#0056D2", fontWeight: 700 }}>Sharief</Box>
                        </Typography>
                    </Stack>
                </Container>
            </Box>

        </Box>
    );
}