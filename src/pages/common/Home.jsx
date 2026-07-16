import { useTheme, useMediaQuery, alpha } from "@mui/material";
import {
    Box, Container, Typography, Button, Grid, Avatar,
    Chip, Stack, Paper, Divider, Card, CardContent, IconButton
} from "@mui/material";
import {
    School, ArrowForward, VideoLibrary, Quiz, Assignment,
    EmojiEvents, BarChart, SupportAgent, Code, AutoAwesome,
    TrendingUp, Security, Bolt, Twitter, LinkedIn, YouTube,
    Instagram
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

/* ─── Features ─── */
const features = [
    {
        icon: <VideoLibrary sx={{ fontSize: 30 }} />,
        title: "Video Lectures",
        desc: "Topic-wise structured video lessons you can watch at your own pace.",
        color: "primary"
    },
    {
        icon: <Quiz sx={{ fontSize: 30 }} />,
        title: "Interactive Quizzes",
        desc: "Score 70%+ on each quiz to unlock the next topic and stay on track.",
        color: "secondary"
    },
    {
        icon: <Assignment sx={{ fontSize: 30 }} />,
        title: "Real Project Tasks",
        desc: "Trainers assign hands-on projects — submit your GitHub and live deployment links.",
        color: "success"
    },
    {
        icon: <EmojiEvents sx={{ fontSize: 30 }} />,
        title: "Public Showcase",
        desc: "Top approved student projects are featured on our public showcase portfolio.",
        color: "warning"
    },
    {
        icon: <BarChart sx={{ fontSize: 30 }} />,
        title: "Progress Tracking",
        desc: "Track completed topics, quiz scores, and overall batch performance visually.",
        color: "info"
    },
    {
        icon: <SupportAgent sx={{ fontSize: 30 }} />,
        title: "Trainer Feedback",
        desc: "Trainers review submissions, grade tasks, and provide personalised feedback.",
        color: "error"
    },
];

/* ─── Steps for Hero right panel ─── */
const heroSteps = [
    { number: "01", icon: <VideoLibrary />, title: "Watch the Lesson", desc: "Access topic-wise video content for your enrolled course." },
    { number: "02", icon: <Quiz />, title: "Take the Quiz", desc: "Answer MCQs and score 70%+ to move to the next topic." },
    { number: "03", icon: <Code />, title: "Build the Project", desc: "Complete trainer-assigned tasks, deploy, and submit your links." },
    { number: "04", icon: <EmojiEvents />, title: "Get Showcased", desc: "Approved projects appear on the public Student Showcase page." },
];

export default function Home() {
    const theme = useTheme();
    const navigate = useNavigate();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    return (
        <Box>

            {/* ── HERO ── */}
            <Box sx={{
                minHeight: "90vh",
                display: "flex",
                alignItems: "center",
                background: theme.palette.mode === "dark"
                    ? "linear-gradient(135deg, #0a0f1e 0%, #1a1040 60%, #0e1628 100%)"
                    : "linear-gradient(135deg, #1e3a8a 0%, #4f46e5 50%, #0f172a 100%)",
                position: "relative",
                overflow: "hidden",
                pt: { xs: 10, md: 0 }
            }}>
                {/* Background blobs */}
                {[
                    { size: 480, top: "-100px", right: "-100px", color: alpha("#6366f1", 0.18) },
                    { size: 260, bottom: "-50px", left: "6%", color: alpha("#38bdf8", 0.12) },
                ].map((b, i) => (
                    <Box key={i} sx={{
                        position: "absolute", width: b.size, height: b.size,
                        borderRadius: "50%",
                        background: `radial-gradient(circle, ${b.color}, transparent 70%)`,
                        top: b.top, bottom: b.bottom, left: b.left, right: b.right,
                        pointerEvents: "none"
                    }} />
                ))}

                <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
                    <Grid container spacing={6} alignItems="center">
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Chip
                                icon={<School sx={{ fontSize: 14 }} />}
                                label="Tech Learning Platform"
                                sx={{
                                    bgcolor: alpha("#6366f1", 0.2),
                                    color: "#a5b4fc",
                                    border: `1px solid ${alpha("#6366f1", 0.4)}`,
                                    fontWeight: 600, mb: 3, fontSize: "0.75rem"
                                }}
                            />
                            <Typography sx={{
                                fontWeight: 900, color: "white", lineHeight: 1.15, mb: 2.5,
                                letterSpacing: "-0.03em",
                                fontSize: { xs: "2.3rem", sm: "3rem", md: "3.6rem" }
                            }}>
                                chauvukondi 1st
                            </Typography>

                            <Typography variant="h6" sx={{
                                color: alpha("#fff", 0.8), mb: 4.5,
                                maxWidth: 540, lineHeight: 1.75, fontWeight: 400,
                                fontSize: { xs: "1rem", md: "1.1rem" }
                            }}>
                                A structured Learning Management System for students and trainers — video lessons, topic quizzes, real project tasks, trainer feedback, and a public portfolio showcase.
                            </Typography>

                            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                                <Button
                                    variant="contained"
                                    size="large"
                                    endIcon={<ArrowForward />}
                                    onClick={() => navigate("/register")}
                                    sx={{
                                        bgcolor: "#6366f1", color: "white",
                                        px: 4, py: 1.6, borderRadius: 2.5,
                                        fontWeight: 700, fontSize: "1rem", textTransform: "none",
                                        boxShadow: "0 8px 24px rgba(99,102,241,0.4)",
                                        "&:hover": { bgcolor: "#4f46e5" }
                                    }}
                                >
                                    Get Started
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    startIcon={<EmojiEvents />}
                                    onClick={() => navigate("/showcase")}
                                    sx={{
                                        color: "white", borderColor: alpha("#fff", 0.45),
                                        px: 3.5, py: 1.6, borderRadius: 2.5,
                                        fontWeight: 600, fontSize: "1rem", textTransform: "none",
                                        "&:hover": { borderColor: "white", bgcolor: alpha("#fff", 0.08) }
                                    }}
                                >
                                    Student Showcase
                                </Button>
                            </Stack>
                        </Grid>

                        {/* Right panel — Learning journey card */}
                        <Grid size={{ xs: 12, md: 5 }} sx={{ display: { xs: "none", md: "block" } }}>
                            <Paper elevation={0} sx={{
                                borderRadius: 4, p: 3,
                                bgcolor: alpha("#fff", 0.07),
                                backdropFilter: "blur(20px)",
                                border: `1px solid ${alpha("#fff", 0.15)}`
                            }}>
                                <Typography variant="caption" sx={{
                                    color: alpha("#fff", 0.55), fontWeight: 600,
                                    textTransform: "uppercase", letterSpacing: 1.5, display: "block", mb: 2.5
                                }}>
                                    Your Learning Path
                                </Typography>
                                {heroSteps.map((s, i) => (
                                    <Box key={i} sx={{ display: "flex", gap: 2, mb: i < heroSteps.length - 1 ? 2.5 : 0 }}>
                                        <Box sx={{
                                            width: 42, height: 42, borderRadius: 2,
                                            bgcolor: alpha("#6366f1", 0.25),
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            color: "#a5b4fc", flexShrink: 0
                                        }}>
                                            {s.icon}
                                        </Box>
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ color: "white", fontWeight: 700, mb: 0.3 }}>
                                                {s.number}. {s.title}
                                            </Typography>
                                            <Typography variant="caption" sx={{ color: alpha("#fff", 0.58), lineHeight: 1.5 }}>
                                                {s.desc}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Paper>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* ── FEATURES ── */}
            <Box sx={{ py: { xs: 8, md: 11 } }}>
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: "center", mb: 7 }}>
                        <Chip label="Platform Features" color="primary" variant="outlined" sx={{ mb: 2, fontWeight: 600 }} />
                        <Typography variant={isMobile ? "h5" : "h3"} fontWeight={800} gutterBottom sx={{ letterSpacing: "-0.03em" }}>
                            Everything in One Place
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: "auto" }}>
                            From watching videos to submitting live projects — chauvukondi 1st covers the full learning cycle.
                        </Typography>
                    </Box>

                    <Grid container spacing={3}>
                        {features.map((f, i) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                                <Paper elevation={0} sx={{
                                    p: 3.5, height: "100%", borderRadius: 3,
                                    border: `1px solid ${theme.palette.divider}`,
                                    transition: "all 0.25s",
                                    "&:hover": {
                                        transform: "translateY(-4px)",
                                        boxShadow: `0 8px 28px ${alpha(theme.palette[f.color]?.main || "#6366f1", 0.14)}`,
                                        borderColor: `${f.color}.main`
                                    }
                                }}>
                                    <Avatar sx={{
                                        bgcolor: alpha(theme.palette[f.color]?.main || "#6366f1", 0.12),
                                        color: `${f.color}.main`,
                                        width: 52, height: 52, mb: 2
                                    }}>
                                        {f.icon}
                                    </Avatar>
                                    <Typography variant="subtitle1" fontWeight={700} gutterBottom>{f.title}</Typography>
                                    <Typography variant="body2" color="text.secondary" lineHeight={1.75}>{f.desc}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* ── SHOWCASE CTA ── */}
            <Box sx={{ py: { xs: 7, md: 10 }, bgcolor: theme.palette.mode === "dark" ? "grey.900" : "#f8faff", borderTop: 1, borderColor: "divider" }}>
                <Container maxWidth="md">
                    <Paper elevation={0} sx={{
                        p: { xs: 4, md: 7 }, textAlign: "center", borderRadius: 4,
                        background: "linear-gradient(135deg, #1e3a8a 0%, #4f46e5 100%)",
                        color: "white", position: "relative", overflow: "hidden"
                    }}>
                        <Box sx={{ position: "absolute", width: 240, height: 240, borderRadius: "50%", bgcolor: alpha("#fff", 0.06), top: -70, right: -70 }} />
                        <Box sx={{ position: "absolute", width: 160, height: 160, borderRadius: "50%", bgcolor: alpha("#fff", 0.06), bottom: -50, left: -40 }} />
                        <EmojiEvents sx={{ fontSize: 50, color: "#fbbf24", mb: 2, position: "relative", zIndex: 1 }} />
                        <Typography variant="h4" fontWeight={900} gutterBottom sx={{ letterSpacing: "-0.02em", position: "relative", zIndex: 1 }}>
                            See Student Projects Live
                        </Typography>
                        <Typography variant="body1" sx={{ opacity: 0.88, mb: 4, maxWidth: 460, mx: "auto", lineHeight: 1.75, position: "relative", zIndex: 1 }}>
                            Browse our public Student Showcase — live deployed projects and GitHub repositories from students, approved by their trainers.
                        </Typography>
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center" sx={{ position: "relative", zIndex: 1 }}>
                            <Button variant="contained" size="large" startIcon={<EmojiEvents />}
                                onClick={() => navigate("/showcase")}
                                sx={{
                                    bgcolor: "white", color: "#4f46e5",
                                    fontWeight: 700, px: 4, py: 1.4, borderRadius: 2.5, textTransform: "none", fontSize: "0.95rem",
                                    "&:hover": { bgcolor: alpha("#fff", 0.92) }
                                }}>
                                Explore Showcase
                            </Button>
                            <Button variant="outlined" size="large" endIcon={<ArrowForward />}
                                onClick={() => navigate("/register")}
                                sx={{
                                    color: "white", borderColor: alpha("#fff", 0.5),
                                    fontWeight: 600, px: 4, py: 1.4, borderRadius: 2.5, textTransform: "none", fontSize: "0.95rem",
                                    "&:hover": { borderColor: "white", bgcolor: alpha("#fff", 0.08) }
                                }}>
                                Register & Start
                            </Button>
                        </Stack>
                    </Paper>
                </Container>
            </Box>

            {/* ── FOOTER ── */}
            <Box component="footer" sx={{
                bgcolor: theme.palette.mode === "dark" ? "#0a0f1e" : "#0f172a",
                color: alpha("#fff", 0.7),
                pt: 7, pb: 4
            }}>
                <Container maxWidth="lg">
                    <Grid container spacing={5} mb={5}>
                        {/* Brand */}
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Stack direction="row" spacing={1} alignItems="center" mb={1.5}>
                                <School sx={{ color: "#6366f1", fontSize: 26 }} />
                                <Typography variant="h6" fontWeight={800} sx={{ color: "white", letterSpacing: "-0.01em" }}>
                                    chauvukondi 1st
                                </Typography>
                            </Stack>
                            <Typography variant="body2" sx={{ lineHeight: 1.85, maxWidth: 320, color: alpha("#fff", 0.55), mb: 2 }}>
                                A Learning Management System built to help students learn tech through structured video lessons, quizzes, real project assignments, and trainer-guided feedback.
                            </Typography>
                            <Typography variant="caption" sx={{ color: alpha("#fff", 0.4) }}>
                                Developed by <Box component="span" sx={{ color: "#a5b4fc", fontWeight: 700 }}>Sharief</Box>
                            </Typography>
                        </Grid>

                        {/* Platform Links */}
                        <Grid size={{ xs: 6, md: 3 }}>
                            <Typography variant="caption" fontWeight={700} sx={{ color: alpha("#fff", 0.5), textTransform: "uppercase", letterSpacing: 1.2, display: "block", mb: 2 }}>
                                Platform
                            </Typography>
                            {[
                                { label: "Home", path: "/" },
                                { label: "Showcase", path: "/showcase" },
                                { label: "Login", path: "/login" },
                                { label: "Register", path: "/register" },
                            ].map(link => (
                                <Typography key={link.path} component="a" href={link.path} sx={{
                                    display: "block", mb: 1.2, color: alpha("#fff", 0.55),
                                    textDecoration: "none", fontSize: "0.88rem",
                                    "&:hover": { color: "#818cf8" }
                                }}>
                                    {link.label}
                                </Typography>
                            ))}
                        </Grid>

                        {/* Roles */}
                        <Grid size={{ xs: 6, md: 4 }}>
                            {/* <Typography variant="caption" fontWeight={700} sx={{ color: alpha("#fff", 0.5), textTransform: "uppercase", letterSpacing: 1.2, display: "block", mb: 2 }}>
                                Roles
                            </Typography> */}
                            {/* {[
                                { label: "Student — Learn & Submit", desc: "Enroll in batches, watch videos, take quizzes, submit projects." },
                                { label: "Trainer — Teach & Review", desc: "Manage batches, assign tasks, grade submissions, approve showcase." },
                                { label: "Admin — Manage Platform", desc: "Oversee users, batches, courses, and platform activity." },
                            ].map((r, i) => (
                                <Box key={i} sx={{ mb: 2 }}>
                                    <Typography variant="body2" sx={{ color: alpha("#fff", 0.75), fontWeight: 600, mb: 0.3 }}>
                                        {r.label}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: alpha("#fff", 0.42), lineHeight: 1.6 }}>
                                        {r.desc}
                                    </Typography>
                                </Box>
                            ))} */}
                        </Grid>
                    </Grid>

                    <Divider sx={{ borderColor: alpha("#fff", 0.1), mb: 3 }} />

                    <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems="center" spacing={1}>
                        <Typography variant="caption" sx={{ color: alpha("#fff", 0.4) }}>
                            © {new Date().getFullYear()} chauvukondi 1st. All rights reserved.
                        </Typography>
                        <Typography variant="caption" sx={{ color: alpha("#fff", 0.4) }}>
                            Developed with ❤️ by <Box component="span" sx={{ color: "#a5b4fc", fontWeight: 700 }}>Sharief</Box>
                        </Typography>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
}