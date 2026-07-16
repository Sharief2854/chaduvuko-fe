// pages/admin/StudentDetails.jsx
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
    Divider,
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
    CheckCircle,
    Cancel,
    ExpandMore,
    Person,
    Email,
    CalendarToday,
    Phone,
    LocationOn,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../api/API";

const StudentDetails = () => {
    const { studentId } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchStudentDetails();
    }, [studentId]);

    const fetchStudentDetails = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/admin/students/${studentId}`);
            if (response.data.success) {
                setData(response.data.data);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch student details");
        } finally {
            setLoading(false);
        }
    };

    const getInitials = (name) => {
        if (!name) return "?";
        return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
    };

    const formatDate = (date) => {
        if (!date) return "N/A";
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                    <CircularProgress size={48} />
                </Box>
            </Container>
        );
    }

    if (error || !data) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Alert severity="error">{error || "Failed to load student details"}</Alert>
                <Button
                    variant="contained"
                    onClick={() => navigate("/admin/students")}
                    sx={{ mt: 2 }}
                >
                    Back to Students
                </Button>
            </Container>
        );
    }

    const { student, statistics, courseProgress, topicProgress, recentAttempts } = data;

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate("/admin/students")}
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
                        src={student.avatar || undefined}
                    >
                        {!student.avatar && getInitials(student.name)}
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
                            {student.phone && (
                                <Chip
                                    icon={<Phone sx={{ fontSize: 16 }} />}
                                    label={student.phone}
                                    size="small"
                                    variant="outlined"
                                />
                            )}
                            {student.location && (
                                <Chip
                                    icon={<LocationOn sx={{ fontSize: 16 }} />}
                                    label={student.location}
                                    size="small"
                                    variant="outlined"
                                />
                            )}
                        </Stack>
                    </Box>
                </Box>
                {/* <Button
                    variant="contained"
                    startIcon={<School />}
                    onClick={() => navigate(`/admin/students/${studentId}/enroll`)}
                >
                    Enroll in Course
                </Button> */}
            </Box>

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 2 }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <School sx={{ color: "primary.main" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Enrolled Courses
                                </Typography>
                            </Stack>
                            <Typography variant="h4" fontWeight="700">
                                {statistics.enrolledCourses}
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
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <Quiz sx={{ color: "warning.main" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Quiz Attempts
                                </Typography>
                            </Stack>
                            <Typography variant="h4" fontWeight="700">
                                {statistics.totalQuizAttempts}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {statistics.passedQuizzes} passed
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 2 }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <TrendingUp sx={{ color: "info.main" }} />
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
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 2 }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <Person sx={{ color: "success.main" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Last Active
                                </Typography>
                            </Stack>
                            <Typography variant="h6" fontWeight="700">
                                {statistics.lastActive ? formatDate(statistics.lastActive) : "Never"}
                            </Typography>
                        </CardContent>
                    </Card>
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
                                    <Box sx={{ mt: 1, width: "100%" }}>
                                        <Box sx={{ height: 6, bgcolor: alpha(theme.palette.primary.main, 0.1), borderRadius: 3 }}>
                                            <Box
                                                sx={{
                                                    width: `${course.progress}%`,
                                                    height: "100%",
                                                    bgcolor: course.completed ? "success.main" : "primary.main",
                                                    borderRadius: 3,
                                                    transition: "width 0.3s ease",
                                                }}
                                            />
                                        </Box>
                                    </Box>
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

            {/* Recent Attempts */}
            <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="h6" fontWeight="600">
                        Recent Quiz Attempts
                    </Typography>
                    <Chip label={recentAttempts.length} sx={{ ml: 2 }} />
                </AccordionSummary>
                <AccordionDetails>
                    {recentAttempts.length === 0 ? (
                        <Typography color="text.secondary">No quiz attempts</Typography>
                    ) : (
                        <TableContainer>
                            <Table size="small">
                                <TableHead sx={{ bgcolor: "grey.50" }}>
                                    <TableRow>
                                        <TableCell>Quiz</TableCell>
                                        <TableCell>Score</TableCell>
                                        <TableCell align="center">Status</TableCell>
                                        <TableCell align="center">Date</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {recentAttempts.map((attempt, index) => (
                                        <TableRow key={index}>
                                            <TableCell>
                                                <Typography variant="body2" fontWeight="500">
                                                    {attempt.quizTitle}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {attempt.courseName} {attempt.topicName ? `• ${attempt.topicName}` : ""}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2" fontWeight="600">
                                                    {attempt.percentage}%
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {attempt.score}/{attempt.totalMarks}
                                                </Typography>
                                            </TableCell>
                                            <TableCell align="center">
                                                <Chip
                                                    icon={attempt.passed ? <CheckCircle sx={{ fontSize: 14 }} /> : <Cancel sx={{ fontSize: 14 }} />}
                                                    label={attempt.passed ? "Passed" : "Failed"}
                                                    color={attempt.passed ? "success" : "error"}
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell align="center">
                                                <Typography variant="caption" color="text.secondary">
                                                    {formatDate(attempt.completedAt)}
                                                </Typography>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </AccordionDetails>
            </Accordion>
        </Container>
    );
};

export default StudentDetails;