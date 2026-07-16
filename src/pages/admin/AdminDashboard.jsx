// pages/admin/AdminDashboard.jsx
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
    Avatar,
    Paper,
    Button,
    useTheme,
    alpha,
    Skeleton,
    Divider,
    IconButton,
    Tooltip,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    LinearProgress,
} from "@mui/material";
import {
    People,
    School,
    Quiz,
    CheckCircle,
    PersonAdd,
    ArrowForward,
    TrendingUp,
    Assessment,
    Refresh,
    AdminPanelSettings,
    SupervisorAccount,
    VerifiedUser,
    EmojiEvents,
    BarChart,
    Circle,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    BarChart as RechartsBarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as RechartsTooltip,
    Legend,
} from "recharts";
import API from "../../api/API";

// ─── Stat Card ─────────────────────────────────────────────────────────────────
const StatCard = ({ title, value, icon, color, subtitle, onClick }) => {
    const theme = useTheme();
    const colorMap = {
        primary: theme.palette.primary.main,
        success: theme.palette.success.main,
        info: theme.palette.info.main,
        warning: theme.palette.warning.main,
        error: theme.palette.error.main,
        secondary: theme.palette.secondary.main,
    };
    const c = colorMap[color] || colorMap.primary;

    return (
        <Card
            onClick={onClick}
            sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                border: `1px solid ${alpha(c, 0.15)}`,
                background: theme.palette.mode === "dark"
                    ? `linear-gradient(135deg, ${alpha(c, 0.12)} 0%, ${alpha(theme.palette.background.paper, 0.9)} 100%)`
                    : `linear-gradient(135deg, ${alpha(c, 0.06)} 0%, ${theme.palette.background.paper} 100%)`,
                cursor: onClick ? "pointer" : "default",
                transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                "&:hover": onClick ? {
                    transform: "translateY(-4px)",
                    boxShadow: `0 16px 40px ${alpha(c, 0.2)}`,
                    borderColor: alpha(c, 0.35),
                } : {
                    transform: "translateY(-4px)",
                    boxShadow: `0 16px 40px ${alpha(c, 0.15)}`,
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
const AdminDashboard = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalTrainers: 0,
        totalStudents: 0,
        totalCourses: 0,
        activeStudents: 0,
        passRate: 0,
        averageProgress: 0,
        recentTrainers: [],
        recentStudents: [],
        topPerformers: [],
        chartData: null,
    });

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        try {
            setLoading(true);
            // Fetch from trainer dashboard endpoints (admin reuses these)
            const [statsRes, recentStudentsRes, topRes, chartRes] = await Promise.all([
                API.get("/trainer/dashboard/statistics").catch(() => ({ data: { data: {} } })),
                API.get("/trainer/dashboard/recent-students", { params: { limit: 5 } }).catch(() => ({ data: { data: [] } })),
                API.get("/trainer/dashboard/top-performers", { params: { limit: 5 } }).catch(() => ({ data: { data: [] } })),
                API.get("/trainer/dashboard/chart-data").catch(() => ({ data: { data: null } })),
            ]);

            const s = statsRes.data.data || {};
            setStats({
                totalTrainers: s.totalTrainers || 0,
                totalStudents: s.totalStudents || 0,
                totalCourses: s.totalCourses || 0,
                activeStudents: s.activeStudents || 0,
                passRate: s.passRate || 0,
                averageProgress: s.averageProgress || 0,
                totalQuizAttempts: s.totalQuizAttempts || 0,
                recentStudents: recentStudentsRes.data.data || [],
                topPerformers: topRes.data.data || [],
                chartData: chartRes.data.data,
            });
        } catch (error) {
            console.error("Error fetching admin data:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 4 } }}>
                <Skeleton variant="text" width="35%" height={48} sx={{ mb: 1 }} />
                <Skeleton variant="text" width="55%" height={24} sx={{ mb: 4 }} />
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {[0, 1, 2, 3].map((i) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                            <Skeleton variant="rounded" height={140} sx={{ borderRadius: 3 }} />
                        </Grid>
                    ))}
                </Grid>
                <Grid container spacing={3}>
                    {[0, 1].map((i) => (
                        <Grid size={{ xs: 12, md: 6 }} key={i}>
                            <Skeleton variant="rounded" height={320} sx={{ borderRadius: 3 }} />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        );
    }

    const enrollmentData = [
        { name: "Enrolled", value: stats.chartData?.enrollmentStatus?.enrolled || 0 },
        { name: "Not Enrolled", value: stats.chartData?.enrollmentStatus?.notEnrolled || 0 },
    ];

    const studentStatusData = [
        { name: "Active", value: stats.chartData?.studentStatus?.active || 0 },
        { name: "Inactive", value: stats.chartData?.studentStatus?.inactive || 0 },
    ];

    const COLORS = [theme.palette.primary.main, theme.palette.mode === "dark" ? theme.palette.grey[600] : theme.palette.grey[300]];
    const SUCCESS_COLORS = [theme.palette.success.main, theme.palette.mode === "dark" ? theme.palette.grey[600] : theme.palette.grey[300]];

    const getInitials = (name) => {
        if (!name) return "?";
        return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
    };

    const rankColors = ["#F59E0B", "#94A3B8", "#CD7F32"];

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
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Box
                            sx={{
                                p: 1,
                                borderRadius: 2,
                                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                color: "#fff",
                                display: "flex",
                            }}
                        >
                            <AdminPanelSettings sx={{ fontSize: 20 }} />
                        </Box>
                        <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: "-0.02em" }}>
                            Admin Dashboard
                        </Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, ml: 0.5 }}>
                        Platform-wide overview — students, trainers and performance
                    </Typography>
                </Box>
                <Stack direction="row" spacing={1.5} flexWrap="wrap">
                    <Tooltip title="Refresh data">
                        <IconButton onClick={fetchAdminData} size="small" sx={{ border: 1, borderColor: "divider" }}>
                            <Refresh fontSize="small" />
                        </IconButton>
                    </Tooltip>
                    <Button
                        variant="outlined"
                        startIcon={<SupervisorAccount />}
                        onClick={() => navigate("/admin/manageTrainers")}
                        sx={{ borderRadius: 2, whiteSpace: "nowrap" }}
                        size="small"
                    >
                        Trainers
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<People />}
                        onClick={() => navigate("/admin/students")}
                        sx={{ borderRadius: 2, whiteSpace: "nowrap" }}
                        size="small"
                    >
                        Students
                    </Button>
                </Stack>
            </Stack>

            {/* ── KPI Cards ── */}
            <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Total Students"
                        value={stats.totalStudents}
                        icon={<People />}
                        color="primary"
                        subtitle={`${stats.activeStudents} active`}
                        onClick={() => navigate("/admin/students")}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Total Courses"
                        value={stats.totalCourses}
                        icon={<School />}
                        color="info"
                        subtitle="Across all trainers"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Quiz Pass Rate"
                        value={`${stats.passRate}%`}
                        icon={<TrendingUp />}
                        color="success"
                        subtitle={`${stats.totalQuizAttempts || 0} total attempts`}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Avg Progress"
                        value={`${stats.averageProgress}%`}
                        icon={<Assessment />}
                        color="warning"
                        subtitle="Platform average"
                    />
                </Grid>
            </Grid>

            {/* ── Charts ── */}
            <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: 4 }}>
                {/* Enrollment pie */}
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>Enrollment Status</Typography>
                        <Box sx={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={enrollmentData}
                                        cx="50%" cy="50%"
                                        innerRadius="45%" outerRadius="70%"
                                        paddingAngle={3}
                                        dataKey="value"
                                        label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                        labelLine={false}
                                    >
                                        {enrollmentData.map((_, i) => (
                                            <Cell key={i} fill={COLORS[i]} stroke={theme.palette.background.paper} strokeWidth={3} />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip content={<CustomTooltip />} />
                                    <Legend iconType="circle" iconSize={8} />
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                    </Paper>
                </Grid>

                {/* Student status pie */}
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>Student Activity</Typography>
                        <Box sx={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={studentStatusData}
                                        cx="50%" cy="50%"
                                        innerRadius="45%" outerRadius="70%"
                                        paddingAngle={3}
                                        dataKey="value"
                                        label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                        labelLine={false}
                                    >
                                        {studentStatusData.map((_, i) => (
                                            <Cell key={i} fill={SUCCESS_COLORS[i]} stroke={theme.palette.background.paper} strokeWidth={3} />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip content={<CustomTooltip />} />
                                    <Legend iconType="circle" iconSize={8} />
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                    </Paper>
                </Grid>

                {/* Quick actions */}
                <Grid size={{ xs: 12, sm: 12, md: 4 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>Quick Actions</Typography>
                        <Stack spacing={1.5}>
                            {[
                                {
                                    label: "Manage Trainers",
                                    desc: "View and add trainers",
                                    icon: <SupervisorAccount />,
                                    color: "primary",
                                    path: "/admin/manageTrainers",
                                },
                                {
                                    label: "View All Students",
                                    desc: "Monitor student activity",
                                    icon: <People />,
                                    color: "success",
                                    path: "/admin/students",
                                },
                                {
                                    label: "Add Trainer",
                                    desc: "Onboard a new trainer",
                                    icon: <PersonAdd />,
                                    color: "info",
                                    path: "/admin/manageTrainers",
                                },
                            ].map(({ label, desc, icon, color, path }) => {
                                const colorMap = {
                                    primary: theme.palette.primary.main,
                                    success: theme.palette.success.main,
                                    info: theme.palette.info.main,
                                };
                                const c = colorMap[color];
                                return (
                                    <Box
                                        key={label}
                                        onClick={() => navigate(path)}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            p: 2,
                                            borderRadius: 2.5,
                                            border: `1px solid ${alpha(c, 0.12)}`,
                                            bgcolor: alpha(c, 0.04),
                                            cursor: "pointer",
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                bgcolor: alpha(c, 0.1),
                                                border: `1px solid ${alpha(c, 0.25)}`,
                                                transform: "translateX(4px)",
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                p: 1,
                                                borderRadius: 2,
                                                bgcolor: alpha(c, 0.12),
                                                color: c,
                                                display: "flex",
                                            }}
                                        >
                                            {icon}
                                        </Box>
                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="body2" fontWeight={700}>{label}</Typography>
                                            <Typography variant="caption" color="text.secondary">{desc}</Typography>
                                        </Box>
                                        <ArrowForward sx={{ fontSize: 16, color: "text.secondary" }} />
                                    </Box>
                                );
                            })}
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>

            {/* ── Bottom Row ── */}
            <Grid container spacing={{ xs: 2, sm: 3 }}>
                {/* Recent Students */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
                            <Box>
                                <Typography variant="subtitle1" fontWeight={700}>Recent Students</Typography>
                                <Typography variant="caption" color="text.secondary">Latest registered</Typography>
                            </Box>
                            <Button size="small" endIcon={<ArrowForward />} onClick={() => navigate("/admin/students")} sx={{ borderRadius: 2 }}>
                                View All
                            </Button>
                        </Stack>

                        {stats.recentStudents.length === 0 ? (
                            <Box sx={{ py: 6, textAlign: "center", color: "text.secondary", bgcolor: alpha(theme.palette.primary.main, 0.03), borderRadius: 2 }}>
                                <People sx={{ fontSize: 40, mb: 1, opacity: 0.3 }} />
                                <Typography variant="body2">No students yet</Typography>
                            </Box>
                        ) : (
                            <Stack spacing={1}>
                                {stats.recentStudents.map((student) => (
                                    <Box
                                        key={student._id}
                                        onClick={() => navigate(`/admin/students/${student._id}`)}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            p: { xs: 1.5, sm: 2 },
                                            borderRadius: 2.5,
                                            border: "1px solid transparent",
                                            bgcolor: alpha(theme.palette.primary.main, 0.03),
                                            cursor: "pointer",
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                bgcolor: alpha(theme.palette.primary.main, 0.08),
                                                border: `1px solid ${alpha(theme.palette.primary.main, 0.15)}`,
                                                transform: "translateX(4px)",
                                            },
                                        }}
                                    >
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <Avatar sx={{ width: { xs: 36, sm: 40 }, height: { xs: 36, sm: 40 }, bgcolor: "primary.main", fontSize: "0.85rem", fontWeight: 700 }}>
                                                {getInitials(student.name)}
                                            </Avatar>
                                            <Box>
                                                <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.2 }}>{student.name}</Typography>
                                                <Typography variant="caption" color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>
                                                    {student.email}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                        <Chip
                                            label={student.isActive ? "Active" : "Inactive"}
                                            color={student.isActive ? "success" : "default"}
                                            size="small"
                                            sx={{ borderRadius: 1.5, fontWeight: 600 }}
                                        />
                                    </Box>
                                ))}
                            </Stack>
                        )}
                    </Paper>
                </Grid>

                {/* Top Performers */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}`, height: "100%" }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
                            <Box>
                                <Typography variant="subtitle1" fontWeight={700}>Top Performers</Typography>
                                <Typography variant="caption" color="text.secondary">Highest avg quiz scores</Typography>
                            </Box>
                            <Chip
                                icon={<EmojiEvents sx={{ fontSize: "14px !important" }} />}
                                label="Leaderboard"
                                color="warning"
                                size="small"
                                sx={{ borderRadius: 1.5, fontWeight: 600 }}
                            />
                        </Stack>

                        {stats.topPerformers.length === 0 ? (
                            <Box sx={{ py: 6, textAlign: "center", color: "text.secondary", bgcolor: alpha(theme.palette.warning.main, 0.03), borderRadius: 2 }}>
                                <EmojiEvents sx={{ fontSize: 40, mb: 1, opacity: 0.3 }} />
                                <Typography variant="body2">No quiz attempts yet</Typography>
                            </Box>
                        ) : (
                            <Stack spacing={1}>
                                {stats.topPerformers.map((student, index) => (
                                    <Box
                                        key={student._id}
                                        onClick={() => navigate(`/admin/students/${student._id}`)}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            p: { xs: 1.5, sm: 2 },
                                            borderRadius: 2.5,
                                            border: "1px solid transparent",
                                            bgcolor: index === 0 ? alpha(theme.palette.warning.main, 0.07) : alpha(theme.palette.warning.main, 0.02),
                                            cursor: "pointer",
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                bgcolor: alpha(theme.palette.warning.main, 0.1),
                                                border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                                                transform: "translateX(4px)",
                                            },
                                        }}
                                    >
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <Box
                                                sx={{
                                                    width: { xs: 28, sm: 32 },
                                                    height: { xs: 28, sm: 32 },
                                                    borderRadius: "50%",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    bgcolor: rankColors[index] || theme.palette.grey[400],
                                                    color: "#fff",
                                                    fontWeight: 800,
                                                    fontSize: "0.75rem",
                                                    flexShrink: 0,
                                                    boxShadow: index < 3 ? `0 4px 12px ${alpha(rankColors[index] || "#000", 0.35)}` : "none",
                                                }}
                                            >
                                                {index + 1}
                                            </Box>
                                            <Box>
                                                <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.2 }}>{student.name}</Typography>
                                                <Typography variant="caption" color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>
                                                    {student.email}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                        <Chip
                                            label={`${student.averageScore || 0}%`}
                                            color="warning"
                                            size="small"
                                            sx={{ borderRadius: 1.5, fontWeight: 700 }}
                                        />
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

export default AdminDashboard;