// pages/student/StudentAnalytics.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Stack,
    Chip,
    LinearProgress,
    Button,
    Avatar,
    Paper,
    useTheme,
    alpha,
    CircularProgress,
    Skeleton,
    Divider,
    IconButton,
    Tooltip,
} from "@mui/material";
import {
    School,
    Quiz,
    TrendingUp,
    CheckCircle,
    Cancel,
    Timer,
    ArrowForward,
    EmojiEvents,
    Assessment,
    PlayArrow,
    Refresh,
    BookmarkBorder,
    LocalFireDepartment,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as RechartsTooltip,
    Legend,
    LineChart,
    Line,
} from "recharts";
import API from "../../../api/API";

// ─── Premium Stat Card ─────────────────────────────────────────────────────────
const StatCard = ({ title, value, icon, color, subtitle }) => {
    const theme = useTheme();
    const colorMap = {
        primary: theme.palette.primary.main,
        success: theme.palette.success.main,
        info: theme.palette.info.main,
        warning: theme.palette.warning.main,
        error: theme.palette.error.main,
    };
    const c = colorMap[color] || colorMap.primary;

    return (
        <Card
            sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                border: `1px solid ${alpha(c, 0.15)}`,
                background: theme.palette.mode === "dark"
                    ? `linear-gradient(135deg, ${alpha(c, 0.12)} 0%, ${alpha(theme.palette.background.paper, 0.9)} 100%)`
                    : `linear-gradient(135deg, ${alpha(c, 0.06)} 0%, ${theme.palette.background.paper} 100%)`,
                transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: `0 16px 40px ${alpha(c, 0.2)}`,
                    borderColor: alpha(c, 0.35),
                },
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    top: -20,
                    right: -20,
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    background: alpha(c, 0.08),
                    pointerEvents: "none",
                }}
            />
            <CardContent sx={{ p: { xs: 2, sm: 3 }, position: "relative" }}>
                <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1}>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                            variant="caption"
                            sx={{
                                color: "text.secondary",
                                fontWeight: 600,
                                textTransform: "uppercase",
                                letterSpacing: "0.8px",
                                fontSize: "0.7rem",
                            }}
                        >
                            {title}
                        </Typography>
                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: 800,
                                color: "text.primary",
                                lineHeight: 1.1,
                                mt: 0.5,
                                fontSize: { xs: "1.8rem", sm: "2.2rem" },
                            }}
                        >
                            {value}
                        </Typography>
                        {subtitle && (
                            <Typography variant="caption" sx={{ color: c, fontWeight: 600, mt: 0.5, display: "block" }}>
                                {subtitle}
                            </Typography>
                        )}
                    </Box>
                    <Box
                        sx={{
                            p: { xs: 1.5, sm: 2 },
                            borderRadius: 2.5,
                            background: `linear-gradient(135deg, ${c} 0%, ${alpha(c, 0.7)} 100%)`,
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            boxShadow: `0 8px 20px ${alpha(c, 0.35)}`,
                            "& svg": { fontSize: { xs: "1.5rem", sm: "1.8rem" } },
                        }}
                    >
                        {icon}
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
};

// ─── Custom Tooltip ────────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <Paper sx={{ p: 1.5, borderRadius: 2, boxShadow: 4 }}>
                {label && <Typography variant="caption" color="text.secondary" display="block">{label}</Typography>}
                {payload.map((p, i) => (
                    <Typography key={i} variant="body2" sx={{ color: p.fill || p.color, fontWeight: 600 }}>
                        {p.value} {p.name}
                    </Typography>
                ))}
            </Paper>
        );
    }
    return null;
};

// ─── Main Component ────────────────────────────────────────────────────────────
const StudentAnalytics = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            const response = await API.get("/student/dashboard");
            if (response.data.success) {
                setData(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching dashboard:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 4 } }}>
                <Skeleton variant="text" width="30%" height={48} sx={{ mb: 1 }} />
                <Skeleton variant="text" width="50%" height={24} sx={{ mb: 4 }} />
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {[0, 1, 2, 3].map((i) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                            <Skeleton variant="rounded" height={140} sx={{ borderRadius: 3 }} />
                        </Grid>
                    ))}
                </Grid>
                <Grid container spacing={3}>
                    {[0, 1, 2].map((i) => (
                        <Grid size={{ xs: 12, md: 4 }} key={i}>
                            <Skeleton variant="rounded" height={280} sx={{ borderRadius: 3 }} />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        );
    }

    if (!data) {
        return (
            <Container maxWidth="xl" sx={{ py: 4, textAlign: "center" }}>
                <Typography color="text.secondary">No data available</Typography>
                <Button onClick={fetchDashboard} variant="outlined" sx={{ mt: 2 }}>
                    Retry
                </Button>
            </Container>
        );
    }

    const { enrolledCourses, quizStats, chartData, recentQuizzes, recentCourses, recentStandaloneQuizzes } = data;

    const COLORS = {
        success: theme.palette.success.main,
        error: theme.palette.error.main,
        warning: theme.palette.warning.main,
        info: theme.palette.info.main,
        primary: theme.palette.primary.main,
        grey: theme.palette.mode === "dark" ? theme.palette.grey[600] : theme.palette.grey[300],
    };

    const formatDate = (date) => {
        if (!date) return "N/A";
        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        });
    };

    return (
        <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 4 } }}>
            {/* ── Header ── */}
            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                sx={{ mb: 4 }}
            >
                <Box>
                    <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: "-0.02em" }}>
                        My Dashboard
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        Track your learning progress and quiz performance
                    </Typography>
                </Box>
                <Tooltip title="Refresh">
                    <IconButton onClick={fetchDashboard} size="small" sx={{ border: 1, borderColor: "divider" }}>
                        <Refresh fontSize="small" />
                    </IconButton>
                </Tooltip>
            </Stack>

            {/* ── Stat Cards ── */}
            <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Courses Enrolled"
                        value={enrolledCourses.length}
                        icon={<School />}
                        color="primary"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Total Quizzes"
                        value={quizStats.overall.total}
                        icon={<Quiz />}
                        color="info"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Pass Rate"
                        value={`${quizStats.overall.passRate}%`}
                        icon={<TrendingUp />}
                        color="success"
                        subtitle={`${quizStats.overall.passed} passed`}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Avg Score"
                        value={`${quizStats.overall.averageScore}%`}
                        icon={<Assessment />}
                        color="warning"
                    />
                </Grid>
            </Grid>

            {/* ── Charts Row ── */}
            <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                            Standalone Quizzes
                        </Typography>
                        <Box sx={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData.standalonePassFail}
                                        cx="50%" cy="50%"
                                        innerRadius="45%" outerRadius="70%"
                                        paddingAngle={3}
                                        dataKey="value"
                                        label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                        labelLine={false}
                                    >
                                        {chartData.standalonePassFail.map((_, i) => (
                                            <Cell key={i} fill={i === 0 ? COLORS.success : COLORS.error} stroke={theme.palette.background.paper} strokeWidth={3} />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip content={<CustomTooltip />} />
                                    <Legend iconType="circle" iconSize={8} />
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", textAlign: "center", mt: 1 }}>
                            {quizStats.standalone.passed} Passed • {quizStats.standalone.failed} Failed
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                            Course Quizzes
                        </Typography>
                        <Box sx={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData.coursePassFail}
                                        cx="50%" cy="50%"
                                        innerRadius="45%" outerRadius="70%"
                                        paddingAngle={3}
                                        dataKey="value"
                                        label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                        labelLine={false}
                                    >
                                        {chartData.coursePassFail.map((_, i) => (
                                            <Cell key={i} fill={i === 0 ? COLORS.success : COLORS.error} stroke={theme.palette.background.paper} strokeWidth={3} />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip content={<CustomTooltip />} />
                                    <Legend iconType="circle" iconSize={8} />
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", textAlign: "center", mt: 1 }}>
                            {quizStats.course.passed} Passed • {quizStats.course.failed} Failed
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 12, md: 4 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                            Score Distribution
                        </Typography>
                        <Box sx={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData.scoreDistribution} barCategoryGap="30%">
                                    <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.7)} vertical={false} />
                                    <XAxis dataKey="range" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10 }} allowDecimals={false} axisLine={false} tickLine={false} />
                                    <RechartsTooltip content={<CustomTooltip />} />
                                    <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                                        {chartData.scoreDistribution.map((_, i) => (
                                            <Cell
                                                key={i}
                                                fill={
                                                    i === 4 ? COLORS.success :
                                                        i === 3 ? COLORS.info :
                                                            i === 2 ? COLORS.warning : COLORS.error
                                                }
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            {/* ── My Courses ── */}
            <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, mb: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
                    <Box>
                        <Typography variant="subtitle1" fontWeight={700}>My Courses</Typography>
                        <Typography variant="caption" color="text.secondary">{enrolledCourses.length} course(s) enrolled</Typography>
                    </Box>
                    <Button size="small" endIcon={<ArrowForward />} onClick={() => navigate("/student/courses")} sx={{ borderRadius: 2 }}>
                        View All
                    </Button>
                </Stack>

                {enrolledCourses.length === 0 ? (
                    <Box sx={{ py: 6, textAlign: "center", bgcolor: alpha(theme.palette.primary.main, 0.03), borderRadius: 2 }}>
                        <School sx={{ fontSize: 40, mb: 1, opacity: 0.3 }} />
                        <Typography variant="body2" color="text.secondary">No courses enrolled yet</Typography>
                        <Button size="small" variant="outlined" sx={{ mt: 1.5, borderRadius: 2 }} onClick={() => navigate("/student/courses")}>
                            Browse Courses
                        </Button>
                    </Box>
                ) : (
                    <Grid container spacing={{ xs: 1.5, sm: 2 }}>
                        {enrolledCourses.map((course) => (
                            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={course.courseId}>
                                <Box
                                    onClick={() => navigate(`/student/courses/${course.courseId}`)}
                                    sx={{
                                        p: { xs: 1.5, sm: 2 },
                                        borderRadius: 2.5,
                                        border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                                        bgcolor: alpha(theme.palette.primary.main, 0.02),
                                        cursor: "pointer",
                                        transition: "all 0.2s ease",
                                        "&:hover": {
                                            bgcolor: alpha(theme.palette.primary.main, 0.07),
                                            border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                                            transform: "translateY(-2px)",
                                        },
                                    }}
                                >
                                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                                        <Typography variant="subtitle2" fontWeight={700} sx={{ flex: 1, pr: 1, lineHeight: 1.3 }}>
                                            {course.courseTitle}
                                        </Typography>
                                        <Chip
                                            label={course.completed ? "Done" : `${course.progress}%`}
                                            color={course.completed ? "success" : "primary"}
                                            size="small"
                                            sx={{ borderRadius: 1.5, fontWeight: 700, flexShrink: 0 }}
                                        />
                                    </Stack>
                                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                                        {course.completedTopics}/{course.totalTopics} topics completed
                                    </Typography>
                                    <LinearProgress
                                        variant="determinate"
                                        value={course.progress}
                                        sx={{
                                            height: 6,
                                            borderRadius: 3,
                                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                                            "& .MuiLinearProgress-bar": {
                                                borderRadius: 3,
                                                background: course.completed
                                                    ? theme.palette.success.main
                                                    : `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
                                            },
                                        }}
                                    />
                                    {course.completed && (
                                        <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 0.8 }}>
                                            <CheckCircle sx={{ fontSize: 14, color: "success.main" }} />
                                            <Typography variant="caption" color="success.main" fontWeight={600}>
                                                Completed
                                            </Typography>
                                        </Stack>
                                    )}
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Paper>

            {/* ── Bottom Row ── */}
            <Grid container spacing={{ xs: 2, sm: 3 }}>
                {/* Recent Quiz Performance */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                            Recent Quiz Performance
                        </Typography>

                        {recentQuizzes.length === 0 ? (
                            <Box sx={{ py: 6, textAlign: "center", color: "text.secondary" }}>
                                <Quiz sx={{ fontSize: 40, mb: 1, opacity: 0.3 }} />
                                <Typography variant="body2">No quizzes attempted yet</Typography>
                            </Box>
                        ) : (
                            <Stack spacing={1}>
                                {recentQuizzes.map((quiz, index) => (
                                    <Box
                                        key={index}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            p: { xs: 1.5, sm: 2 },
                                            borderRadius: 2.5,
                                            border: `1px solid ${alpha(quiz.passed ? theme.palette.success.main : theme.palette.error.main, 0.1)}`,
                                            bgcolor: alpha(quiz.passed ? theme.palette.success.main : theme.palette.error.main, 0.03),
                                        }}
                                    >
                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography variant="body2" fontWeight={600} noWrap>
                                                {quiz.title}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {quiz.type} • {formatDate(quiz.completedAt)}
                                            </Typography>
                                        </Box>
                                        <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0, ml: 1 }}>
                                            <Typography variant="body2" fontWeight={700} color={quiz.passed ? "success.main" : "error.main"}>
                                                {quiz.score}%
                                            </Typography>
                                            <Chip
                                                label={quiz.passed ? "Pass" : "Fail"}
                                                color={quiz.passed ? "success" : "error"}
                                                size="small"
                                                sx={{ borderRadius: 1.5, fontWeight: 700, minWidth: 44 }}
                                            />
                                        </Stack>
                                    </Box>
                                ))}
                            </Stack>
                        )}
                    </Paper>
                </Grid>

                {/* Recently Added */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                            Recently Added
                        </Typography>

                        {/* New Courses */}
                        <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            New Courses
                        </Typography>
                        {recentCourses.length === 0 ? (
                            <Typography color="text.secondary" sx={{ py: 1, fontSize: "0.85rem" }}>No new courses</Typography>
                        ) : (
                            <Stack spacing={1} sx={{ mt: 1, mb: 2 }}>
                                {recentCourses.map((course) => (
                                    <Box
                                        key={course._id}
                                        onClick={() => navigate(`/student/courses/${course._id}`)}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            p: { xs: 1.2, sm: 1.5 },
                                            borderRadius: 2,
                                            border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
                                            bgcolor: alpha(theme.palette.primary.main, 0.02),
                                            cursor: "pointer",
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                bgcolor: alpha(theme.palette.primary.main, 0.07),
                                                transform: "translateX(4px)",
                                            },
                                        }}
                                    >
                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography variant="body2" fontWeight={600} noWrap>{course.title}</Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {course.trainer?.name || "Unknown"} • {formatDate(course.createdAt)}
                                            </Typography>
                                        </Box>
                                        <Button size="small" startIcon={<PlayArrow />} sx={{ flexShrink: 0, borderRadius: 2, ml: 1 }}>
                                            Start
                                        </Button>
                                    </Box>
                                ))}
                            </Stack>
                        )}

                        <Divider sx={{ my: 1.5 }} />

                        {/* New Quizzes */}
                        <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            New Quizzes
                        </Typography>
                        {recentStandaloneQuizzes.length === 0 ? (
                            <Typography color="text.secondary" sx={{ py: 1, fontSize: "0.85rem" }}>No new quizzes</Typography>
                        ) : (
                            <Stack spacing={1} sx={{ mt: 1 }}>
                                {recentStandaloneQuizzes.map((quiz) => (
                                    <Box
                                        key={quiz._id}
                                        onClick={() => navigate(`/student/standalone/quizzes/${quiz._id}/access`)}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            p: { xs: 1.2, sm: 1.5 },
                                            borderRadius: 2,
                                            border: `1px solid ${alpha(theme.palette.warning.main, 0.08)}`,
                                            bgcolor: alpha(theme.palette.warning.main, 0.02),
                                            cursor: "pointer",
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                bgcolor: alpha(theme.palette.warning.main, 0.07),
                                                transform: "translateX(4px)",
                                            },
                                        }}
                                    >
                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography variant="body2" fontWeight={600} noWrap>{quiz.title}</Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {quiz.difficulty || "Medium"} • {formatDate(quiz.createdAt)}
                                            </Typography>
                                        </Box>
                                        <Button size="small" startIcon={<PlayArrow />} color="warning" sx={{ flexShrink: 0, borderRadius: 2, ml: 1 }}>
                                            Take
                                        </Button>
                                    </Box>
                                ))}
                            </Stack>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default StudentAnalytics;