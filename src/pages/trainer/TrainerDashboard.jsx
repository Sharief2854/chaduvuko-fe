// pages/trainer/TrainerDashboard.jsx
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
  CircularProgress,
  Skeleton,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  People,
  School,
  Quiz,
  CheckCircle,
  Timer,
  PersonAdd,
  ArrowForward,
  EmojiEvents,
  TrendingUp,
  Refresh,
  BookmarkAdded,
  DateRange,
  Equalizer,
  FactCheck,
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
  AreaChart,
  Area,
} from "recharts";
import API from "../../api/API";

// ─── Premium Stat Card ────────────────────────────────────────────────────────
const StatCard = ({ title, value, icon, color, subtitle, trend }) => {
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
          ? `linear-gradient(135deg, ${alpha(c, 0.12)} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`
          : `linear-gradient(135deg, ${alpha(c, 0.06)} 0%, ${theme.palette.background.paper} 100%)`,
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: `0 16px 40px ${alpha(c, 0.25)}`,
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
      <CardContent sx={{ p: { xs: 2.5, sm: 3 }, position: "relative" }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "1px",
                fontSize: "0.68rem",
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
              <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 500, mt: 0.5, display: "block" }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              p: 2,
              borderRadius: 2.5,
              background: `linear-gradient(135deg, ${c} 0%, ${alpha(c, 0.7)} 100%)`,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              boxShadow: `0 8px 20px ${alpha(c, 0.35)}`,
              "& svg": { fontSize: "1.8rem" },
            }}
          >
            {icon}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Paper sx={{ p: 1.5, borderRadius: 2, boxShadow: 4, border: "1px solid #ddd" }}>
        {label && <Typography variant="subtitle2" fontWeight={700} mb={0.5}>{label}</Typography>}
        {payload.map((p, i) => (
          <Typography key={i} variant="body2" sx={{ color: p.fill || p.stroke || "primary.main", fontWeight: 600 }}>
            {p.name}: {p.value}
          </Typography>
        ))}
      </Paper>
    );
  }
  return null;
};

// ─── Main Component ───────────────────────────────────────────────────────────
const TrainerDashboard = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    statistics: null,
    recentStudents: [],
    topPerformers: [],
    chartData: null,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, recentRes, topRes, chartRes] = await Promise.all([
        API.get("/trainer/dashboard/statistics"),
        API.get("/trainer/dashboard/recent-students", { params: { limit: 5 } }),
        API.get("/trainer/dashboard/top-performers", { params: { limit: 5 } }),
        API.get("/trainer/dashboard/chart-data"),
      ]);
      setData({
        statistics: statsRes.data.data,
        recentStudents: recentRes.data.data || [],
        topPerformers: topRes.data.data || [],
        chartData: chartRes.data.data,
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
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

  const { statistics, recentStudents, topPerformers, chartData } = data;
  const stats = statistics || {};

  const getInitials = (name) => {
    if (!name) return "?";
    return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  };

  const rankColors = ["#F59E0B", "#94A3B8", "#CD7F32"];

  // Colors for Recharts
  const primaryColor = theme.palette.primary.main;
  const secondaryColor = theme.palette.secondary?.main || "#10B981";
  const infoColor = theme.palette.info.main;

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
            Dashboard Overview
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Analytics on your batches, courses, and quiz attempts
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Tooltip title="Refresh Statistics">
            <IconButton onClick={fetchDashboardData} size="small" sx={{ border: 1, borderColor: "divider" }}>
              <Refresh fontSize="small" />
            </IconButton>
          </Tooltip>
          <Button
            variant="contained"
            startIcon={<BookmarkAdded />}
            onClick={() => navigate("/trainer/dashboard/batches")}
            sx={{ borderRadius: 2, whiteSpace: "nowrap", px: { xs: 2, sm: 3 } }}
          >
            Manage Batches
          </Button>
        </Stack>
      </Stack>

      {/* ── Stat Cards ── */}
      <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total Students"
            value={stats.totalStudents || 0}
            icon={<People />}
            color="primary"
            subtitle={`${stats.activeStudents || 0} active recently`}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total Batches"
            value={stats.totalBatches || 0}
            icon={<BookmarkAdded />}
            color="success"
            subtitle="Batches managed by you"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Quiz Attempts"
            value={stats.totalQuizAttempts || 0}
            icon={<FactCheck />}
            color="info"
            subtitle={`${stats.passRate || 0}% student pass rate`}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Course Enrollments"
            value={stats.enrolledStudents || 0}
            icon={<School />}
            color="warning"
            subtitle={`${stats.averageProgress || 0}% avg course progress`}
          />
        </Grid>
      </Grid>

      {/* ── Graphs/Bars/Circles Scopes ── */}
      <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: 4 }}>
        {/* Weekly Activity Area Chart */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
            }}
          >
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              Weekly Standalone Quiz Activity
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" mb={2}>
              Total quiz attempts over the last 7 days
            </Typography>
            <Box sx={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData?.weeklyActivity || []}>
                  <defs>
                    <linearGradient id="activityColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={primaryColor} stopOpacity={0.8}/>
                      <stop offset="95%" stopColor={primaryColor} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={alpha(theme.palette.divider, 0.5)} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Area
                    name="Attempts"
                    type="monotone"
                    dataKey="attempts"
                    stroke={primaryColor}
                    fillOpacity={1}
                    fill="url(#activityColor)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Batch Distribution (Bar Chart) */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
            }}
          >
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              Students per Batch
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" mb={2}>
              Distribution of enrolled students across your batches
            </Typography>
            <Box sx={{ height: 200 }}>
              {chartData?.batchDistribution?.length === 0 ? (
                <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100%">
                  <Equalizer sx={{ fontSize: 40, color: "text.secondary", opacity: 0.5, mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">No batch data available</Typography>
                </Box>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData?.batchDistribution || []}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={alpha(theme.palette.divider, 0.5)} />
                    <XAxis dataKey="code" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Bar name="Students" dataKey="students" fill={secondaryColor} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Course Enrollments Distribution */}
        <Grid size={12}>
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
            }}
          >
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              Course Enrollments
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" mb={2}>
              Number of students enrolled in each course you teach
            </Typography>
            <Box sx={{ height: 200 }}>
              {chartData?.courseEnrollments?.length === 0 ? (
                <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100%">
                  <School sx={{ fontSize: 40, color: "text.secondary", opacity: 0.5, mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">No courses published yet</Typography>
                </Box>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData?.courseEnrollments || []} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={alpha(theme.palette.divider, 0.5)} />
                    <XAxis type="number" axisLine={false} tickLine={false} />
                    <YAxis dataKey="title" type="category" axisLine={false} tickLine={false} width={120} />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Bar name="Enrollments" dataKey="enrollments" fill={infoColor} radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* ── Recent Students & Top Performers ── */}
      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {/* Recent Students */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
              height: "100%",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
              <Box>
                <Typography variant="subtitle1" fontWeight={700}>
                  My Batch Students
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Recently joined students in your batches
                </Typography>
              </Box>
              <Button
                size="small"
                endIcon={<ArrowForward />}
                onClick={() => navigate("/trainer/dashboard/students")}
                sx={{ borderRadius: 2 }}
              >
                View Reports
              </Button>
            </Stack>

            {recentStudents.length === 0 ? (
              <Box
                sx={{
                  py: 6,
                  textAlign: "center",
                  color: "text.secondary",
                  bgcolor: alpha(theme.palette.primary.main, 0.03),
                  borderRadius: 2,
                }}
              >
                <People sx={{ fontSize: 40, mb: 1, opacity: 0.3 }} />
                <Typography variant="body2">No students joined yet</Typography>
              </Box>
            ) : (
              <Stack spacing={1.5}>
                {recentStudents.map((student) => (
                  <Box
                    key={student._id}
                    onClick={() => navigate(`/trainer/dashboard/students/${student._id}/report`)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      p: 2,
                      borderRadius: 2.5,
                      border: `1px solid transparent`,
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
                      <Avatar
                        src={student.avatar}
                        sx={{
                          width: 40,
                          height: 40,
                          bgcolor: "primary.main",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                        }}
                      >
                        {getInitials(student.name)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.2 }}>
                          {student.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {student.email}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "primary.main", fontWeight: 600 }}>
                          Batch: {student.batchName} {student.batchCode ? `(${student.batchCode})` : ""}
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
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
              height: "100%",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
              <Box>
                <Typography variant="subtitle1" fontWeight={700}>
                  Top Performers
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Best average scores in standalone quizzes
                </Typography>
              </Box>
              <Chip
                icon={<EmojiEvents sx={{ fontSize: "14px !important" }} />}
                label="Leaderboard"
                color="warning"
                size="small"
                sx={{ borderRadius: 1.5, fontWeight: 600 }}
              />
            </Stack>

            {topPerformers.length === 0 ? (
              <Box
                sx={{
                  py: 6,
                  textAlign: "center",
                  color: "text.secondary",
                  bgcolor: alpha(theme.palette.warning.main, 0.03),
                  borderRadius: 2,
                }}
              >
                <EmojiEvents sx={{ fontSize: 40, mb: 1, opacity: 0.3 }} />
                <Typography variant="body2">No quiz attempts yet</Typography>
              </Box>
            ) : (
              <Stack spacing={1.5}>
                {topPerformers.map((student, index) => (
                  <Box
                    key={student._id}
                    onClick={() => navigate(`/trainer/dashboard/students/${student._id}/report`)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      p: 2,
                      borderRadius: 2.5,
                      border: `1px solid transparent`,
                      bgcolor: index === 0
                        ? alpha(theme.palette.warning.main, 0.07)
                        : alpha(theme.palette.warning.main, 0.02),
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
                          width: 32,
                          height: 32,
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
                        <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.2 }}>
                          {student.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Batch: {student.batchName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Attempts: {student.totalAttempts} standalones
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

export default TrainerDashboard;