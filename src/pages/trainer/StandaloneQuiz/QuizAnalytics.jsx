// pages/trainer/QuizAnalytics.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    Chip,
    Stack,
    Alert,
    CircularProgress,
    useTheme,
} from "@mui/material";
import {
    ArrowBack,
    TrendingUp,
    People,
    Assessment,
    CheckCircle,
    Cancel,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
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
} from "recharts";
import API from "../../../api/API";
import StudentDetails from "./StudentDetails";

const QuizAnalytics = () => {
    const { quizId } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [analytics, setAnalytics] = useState(null);

    useEffect(() => {
        fetchAnalytics();
    }, [quizId]);

    const fetchAnalytics = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/standalone/quizzes/${quizId}/analytics`);
            if (response.data.success) {
                setAnalytics(response.data.data);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch analytics");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress />
            </Box>
        );
    }

    if (error || !analytics) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Alert severity="error">{error || "Failed to load analytics"}</Alert>
                <Button
                    variant="contained"
                    onClick={() => navigate(-1)}
                    sx={{ mt: 2 }}
                >
                    Back to Quizzes
                </Button>
            </Container>
        );
    }

    const { quiz, statistics, chartData, students } = analytics;

    // Chart data from backend
    const studentStatusData = [
        { name: "Passed", value: chartData?.studentStatus?.passed || 0 },
        { name: "Failed", value: chartData?.studentStatus?.failed || 0 },
    ];

    const scoreDistributionData = chartData?.scoreDistribution || [];

    const COLORS = {
        success: theme.palette.success.main,
        error: theme.palette.error.main,
        warning: theme.palette.warning.main,
        info: theme.palette.info.main,
        primary: theme.palette.primary.main,
    };

    const PIE_COLORS = [COLORS.success, COLORS.error];

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(-1)}
                    sx={{ mr: 2 }}
                >
                    Back
                </Button>
                <Box>
                    <Typography variant="h4" fontWeight="bold">
                        Quiz Analytics
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {quiz.title} • {statistics.totalStudents} students attempted
                    </Typography>
                </Box>
            </Box>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <People sx={{ color: "primary.main" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Total Students
                                </Typography>
                            </Stack>
                            <Typography variant="h4" fontWeight="700">
                                {statistics.totalStudents}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <TrendingUp sx={{ color: "success.main" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Pass Rate
                                </Typography>
                            </Stack>
                            <Typography variant="h4" fontWeight="700" color="success.main">
                                {statistics.passRate}%
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <Assessment sx={{ color: "info.main" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Avg Score
                                </Typography>
                            </Stack>
                            <Typography variant="h4" fontWeight="700" color="info.main">
                                {statistics.averageScore}%
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <TrendingUp sx={{ color: "warning.main" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Highest Score
                                </Typography>
                            </Stack>
                            <Typography variant="h4" fontWeight="700" color="warning.main">
                                {statistics.highestScore}%
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Charts Section */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {/* Student Status Donut Chart */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: 3, borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="600" gutterBottom>
                            Student Status (Best Attempt)
                        </Typography>
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={studentStatusData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius="55%"
                                        outerRadius="80%"
                                        paddingAngle={2}
                                        dataKey="value"
                                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                        labelLine={true}
                                    >
                                        {studentStatusData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={PIE_COLORS[index % PIE_COLORS.length]}
                                                stroke={theme.palette.background.paper}
                                                strokeWidth={2}
                                            />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip
                                        formatter={(value) => [`${value} students`, 'Count']}
                                        contentStyle={{
                                            borderRadius: 8,
                                            border: 'none',
                                            boxShadow: theme.shadows[2],
                                        }}
                                    />
                                    <Legend verticalAlign="bottom" align="center" />
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", textAlign: "center", mt: 1 }}>
                            {studentStatusData[0].value} passed • {studentStatusData[1].value} failed
                        </Typography>
                    </Paper>
                </Grid>

                {/* Score Distribution Bar Chart */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: 3, borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="600" gutterBottom>
                            Score Distribution
                        </Typography>
                        <Box sx={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={scoreDistributionData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                                    <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                                    <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                                    <RechartsTooltip
                                        formatter={(value) => [`${value} students`, 'Count']}
                                        contentStyle={{
                                            borderRadius: 8,
                                            border: 'none',
                                            boxShadow: theme.shadows[2],
                                        }}
                                    />
                                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                                        {scoreDistributionData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={
                                                    index === 4 ? COLORS.success :
                                                        index === 3 ? COLORS.info :
                                                            index === 2 ? COLORS.warning :
                                                                COLORS.error
                                                }
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", textAlign: "center", mt: 1 }}>
                            Distribution of student best scores
                        </Typography>
                    </Paper>
                </Grid>
            </Grid>

            {/* Student Details Component */}
            <StudentDetails students={students} quizId={quizId} />
        </Container>
    );
};

export default QuizAnalytics;