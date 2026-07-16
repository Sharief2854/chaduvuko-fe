// pages/trainer/StudentReportDetails.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    Grid,
    Card,
    CardContent,
    Chip,
    Stack,
    Button,
    CircularProgress,
    Alert,
    LinearProgress,
    Avatar,
    useTheme,
    alpha,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Accordion,
    AccordionSummary,
    AccordionDetails,
} from "@mui/material";
import {
    ArrowBack,
    School,
    Quiz,
    TrendingUp,
    Person,
    Email,
    CalendarToday,
    Assessment,
    ExpandMore,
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
    LineChart,
    Line,
} from "recharts";
import API from "../../../api/API";

const StudentReportDetails = () => {
    const { studentId } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [report, setReport] = useState(null);

    useEffect(() => {
        fetchReport();
    }, [studentId]);

    const fetchReport = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/students/${studentId}/report`);
            if (response.data.success) {
                setReport(response.data.data);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch student report");
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return "N/A";
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const formatDateTime = (date) => {
        if (!date) return "N/A";
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getInitials = (name) => {
        if (!name) return "S";
        return name
            .split(" ")
            .map(word => word[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    const COLORS = {
        success: theme.palette.success.main,
        error: theme.palette.error.main,
        warning: theme.palette.warning.main,
        info: theme.palette.info.main,
        primary: theme.palette.primary.main,
    };

    const PIE_COLORS = [COLORS.success, COLORS.error];

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress />
            </Box>
        );
    }

    if (error || !report) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Alert severity="error">{error || "Failed to load student report"}</Alert>
                <Button
                    variant="contained"
                    onClick={() => navigate(-1)}
                    sx={{ mt: 2 }}
                >
                    Back to Students
                </Button>
            </Container>
        );
    }

    const { student, statistics, courseProgress, chartData, courseQuizzes, standaloneQuizzes } = report;

    const overallQuizData = [
        { name: "Passed", value: chartData.overallQuizStats.passed || 0 },
        { name: "Failed", value: chartData.overallQuizStats.failed || 0 },
    ];

    const courseQuizData = [
        { name: "Passed", value: chartData.courseQuizStats.passed || 0 },
        { name: "Failed", value: chartData.courseQuizStats.failed || 0 },
    ];

    const standaloneQuizData = [
        { name: "Passed", value: chartData.standaloneQuizStats.passed || 0 },
        { name: "Failed", value: chartData.standaloneQuizStats.failed || 0 },
    ];

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(-1)}
                    sx={{ mr: 2 }}
                >
                    Back
                </Button>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
                    <Avatar
                        sx={{
                            width: 56,
                            height: 56,
                            bgcolor: "primary.main",
                            fontSize: "1.5rem",
                            fontWeight: 700,
                        }}
                    >
                        {getInitials(student.name)}
                    </Avatar>
                    <Box>
                        <Typography variant="h4" fontWeight="bold">
                            {student.name}
                        </Typography>
                        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                            <Chip
                                icon={<Email sx={{ fontSize: 16 }} />}
                                label={student.email}
                                size="small"
                                variant="outlined"
                            />
                            <Chip
                                icon={<CalendarToday sx={{ fontSize: 16 }} />}
                                label={`Joined: ${formatDate(student.joinedAt)}`}
                                size="small"
                                variant="outlined"
                            />
                            <Chip
                                icon={<School sx={{ fontSize: 16 }} />}
                                label={`${statistics.totalEnrolledCourses} Courses`}
                                size="small"
                                color="primary"
                            />
                        </Stack>
                    </Box>
                </Box>
            </Box>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 2 }}>
                        <CardContent>
                            <Typography variant="caption" color="text.secondary">
                                Quiz Attempts
                            </Typography>
                            <Typography variant="h4" fontWeight="700">
                                {statistics.totalQuizAttempts}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {statistics.totalPassedQuizzes} passed
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 2 }}>
                        <CardContent>
                            <Typography variant="caption" color="text.secondary">
                                Avg Score
                            </Typography>
                            <Typography variant="h4" fontWeight="700" color="info.main">
                                {statistics.avgScore}%
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Across all quizzes
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 2 }}>
                        <CardContent>
                            <Typography variant="caption" color="text.secondary">
                                Enrolled Courses
                            </Typography>
                            <Typography variant="h4" fontWeight="700" color="success.main">
                                {statistics.totalEnrolledCourses}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {statistics.completedCourses} completed
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 2 }}>
                        <CardContent>
                            <Typography variant="caption" color="text.secondary">
                                Pass Rate
                            </Typography>
                            <Typography variant="h4" fontWeight="700" color="warning.main">
                                {statistics.totalQuizAttempts > 0
                                    ? Math.round((statistics.totalPassedQuizzes / statistics.totalQuizAttempts) * 100)
                                    : 0}%
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Overall performance
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Charts Section */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {/* Overall Quiz Pass/Fail */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: 3, borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="600" gutterBottom>
                            Overall Quiz Performance
                        </Typography>
                        <Box sx={{ height: 250 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={overallQuizData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius="55%"
                                        outerRadius="80%"
                                        paddingAngle={2}
                                        dataKey="value"
                                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                        labelLine={true}
                                    >
                                        {overallQuizData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={PIE_COLORS[index % PIE_COLORS.length]}
                                                stroke={theme.palette.background.paper}
                                                strokeWidth={2}
                                            />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip
                                        formatter={(value) => [`${value} quizzes`, 'Count']}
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
                    </Paper>
                </Grid>

                {/* Score Distribution Bar Chart */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: 3, borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="600" gutterBottom>
                            Score Distribution
                        </Typography>
                        <Box sx={{ height: 250 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData.scoreDistribution} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                                    <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                                    <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                                    <RechartsTooltip
                                        formatter={(value) => [`${value} quizzes`, 'Count']}
                                        contentStyle={{
                                            borderRadius: 8,
                                            border: 'none',
                                            boxShadow: theme.shadows[2],
                                        }}
                                    />
                                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                                        {chartData.scoreDistribution.map((entry, index) => (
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
                    </Paper>
                </Grid>

                {/* Course Quiz Pass/Fail */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 3, borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="600" gutterBottom>
                            Course Quizzes
                        </Typography>
                        <Box sx={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={courseQuizData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius="50%"
                                        outerRadius="75%"
                                        paddingAngle={2}
                                        dataKey="value"
                                        label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                                        labelLine={false}
                                    >
                                        {courseQuizData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={PIE_COLORS[index % PIE_COLORS.length]}
                                                stroke={theme.palette.background.paper}
                                                strokeWidth={2}
                                            />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip
                                        formatter={(value) => [`${value} quizzes`, 'Count']}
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
                            {chartData.courseQuizStats.passed} passed • {chartData.courseQuizStats.failed} failed
                        </Typography>
                    </Paper>
                </Grid>

                {/* Standalone Quiz Pass/Fail */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 3, borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="600" gutterBottom>
                            Standalone Quizzes
                        </Typography>
                        <Box sx={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={standaloneQuizData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius="50%"
                                        outerRadius="75%"
                                        paddingAngle={2}
                                        dataKey="value"
                                        label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                                        labelLine={false}
                                    >
                                        {standaloneQuizData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={PIE_COLORS[index % PIE_COLORS.length]}
                                                stroke={theme.palette.background.paper}
                                                strokeWidth={2}
                                            />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip
                                        formatter={(value) => [`${value} quizzes`, 'Count']}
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
                            {chartData.standaloneQuizStats.passed} passed • {chartData.standaloneQuizStats.failed} failed
                        </Typography>
                    </Paper>
                </Grid>

                {/* Recent Quiz Scores Line Chart */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 3, borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="600" gutterBottom>
                            Recent Quiz Scores
                        </Typography>
                        <Box sx={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData.recentScores}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                                    <XAxis
                                        dataKey="label"
                                        tick={{ fontSize: 10 }}
                                        interval={0}
                                        angle={-15}
                                        textAnchor="end"
                                        height={40}
                                    />
                                    <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                                    <RechartsTooltip
                                        formatter={(value) => [`${value}%`, 'Score']}
                                        contentStyle={{
                                            borderRadius: 8,
                                            border: 'none',
                                            boxShadow: theme.shadows[2],
                                        }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="score"
                                        stroke={COLORS.primary}
                                        strokeWidth={2}
                                        dot={{ r: 4, fill: COLORS.primary }}
                                        activeDot={{ r: 6 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", textAlign: "center", mt: 1 }}>
                            Last {chartData.recentScores.length} quiz attempts
                        </Typography>
                    </Paper>
                </Grid>
            </Grid>

            {/* Course Progress */}
            <Paper sx={{ p: 3, mb: 4, borderRadius: 2 }}>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                    Course Progress
                </Typography>
                {courseProgress.length === 0 ? (
                    <Typography color="text.secondary">No courses enrolled</Typography>
                ) : (
                    <Grid container spacing={2}>
                        {courseProgress.map((course) => (
                            <Grid size={{ xs: 12, md: 6 }} key={course.courseId}>
                                <Card variant="outlined" sx={{ p: 2 }}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Box>
                                            <Typography variant="subtitle2" fontWeight="600">
                                                {course.courseTitle}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {course.completedTopics}/{course.totalTopics} topics completed
                                            </Typography>
                                        </Box>
                                        <Chip
                                            label={`${course.progress}%`}
                                            color={course.completed ? "success" : "primary"}
                                            size="small"
                                        />
                                    </Stack>
                                    <LinearProgress
                                        variant="determinate"
                                        value={course.progress}
                                        sx={{ mt: 1, height: 6, borderRadius: 3 }}
                                    />
                                    {course.completed && (
                                        <Typography variant="caption" color="success.main" sx={{ mt: 0.5, display: "block" }}>
                                            ✅ Completed
                                        </Typography>
                                    )}
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Paper>

            {/* Quiz Details Accordion */}
            <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="h6" fontWeight="600">
                        All Quiz Attempts
                    </Typography>
                    <Chip label={`${courseQuizzes.length + standaloneQuizzes.length} total`} sx={{ ml: 2 }} />
                </AccordionSummary>
                <AccordionDetails>
                    <Grid container spacing={3}>
                        {/* Course Quizzes */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                                Course Quizzes
                            </Typography>
                            {courseQuizzes.length === 0 ? (
                                <Typography color="text.secondary">No course quizzes attempted</Typography>
                            ) : (
                                <TableContainer component={Paper} variant="outlined">
                                    <Table size="small">
                                        <TableHead sx={{ bgcolor: "grey.50" }}>
                                            <TableRow>
                                                <TableCell>Quiz</TableCell>
                                                <TableCell align="center">Score</TableCell>
                                                <TableCell align="center">Status</TableCell>
                                                <TableCell align="center">Date</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {courseQuizzes.map((quiz, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>
                                                        <Typography variant="body2" fontWeight="500">
                                                            {quiz.quizTitle}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {quiz.courseName} • {quiz.topicName}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Typography variant="body2" fontWeight="600">
                                                            {quiz.percentage}%
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {quiz.score}/{quiz.totalMarks}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Chip
                                                            icon={quiz.passed ? <CheckCircle sx={{ fontSize: 14 }} /> : <Cancel sx={{ fontSize: 14 }} />}
                                                            label={quiz.passed ? "Passed" : "Failed"}
                                                            color={quiz.passed ? "success" : "error"}
                                                            size="small"
                                                        />
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Typography variant="caption" color="text.secondary">
                                                            {formatDateTime(quiz.completedAt)}
                                                        </Typography>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )}
                        </Grid>

                        {/* Standalone Quizzes */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                                Standalone Quizzes
                            </Typography>
                            {standaloneQuizzes.length === 0 ? (
                                <Typography color="text.secondary">No standalone quizzes attempted</Typography>
                            ) : (
                                <TableContainer component={Paper} variant="outlined">
                                    <Table size="small">
                                        <TableHead sx={{ bgcolor: "grey.50" }}>
                                            <TableRow>
                                                <TableCell>Quiz</TableCell>
                                                <TableCell align="center">Score</TableCell>
                                                <TableCell align="center">Status</TableCell>
                                                <TableCell align="center">Date</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {standaloneQuizzes.map((quiz, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>
                                                        <Typography variant="body2" fontWeight="500">
                                                            {quiz.quizTitle}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Typography variant="body2" fontWeight="600">
                                                            {quiz.percentage}%
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {quiz.score}/{quiz.totalMarks}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Chip
                                                            icon={quiz.passed ? <CheckCircle sx={{ fontSize: 14 }} /> : <Cancel sx={{ fontSize: 14 }} />}
                                                            label={quiz.passed ? "Passed" : "Failed"}
                                                            color={quiz.passed ? "success" : "error"}
                                                            size="small"
                                                        />
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Typography variant="caption" color="text.secondary">
                                                            {formatDateTime(quiz.completedAt)}
                                                        </Typography>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )}
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>
        </Container>
    );
};

export default StudentReportDetails;