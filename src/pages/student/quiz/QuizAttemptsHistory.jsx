// pages/student/QuizAttemptsHistory.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    CircularProgress,
    Collapse,
    Divider,
    Stack,
    Alert,
    Tooltip,
    useTheme,
    alpha,
    Card,
    CardContent,
    Grid,
    LinearProgress,
} from "@mui/material";
import {
    ArrowBack,
    ExpandMore,
    ExpandLess,
    CheckCircle,
    Cancel,
    AccessTime,
    TrendingUp,
    TrendingDown,
    Quiz,
    Visibility,
    School,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../api/API";
import AnswerSheet from "../courses/quiz/AnswerSheet";


const QuizAttemptsHistory = () => {
    const { quizId } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [quiz, setQuiz] = useState(null);
    const [attempts, setAttempts] = useState([]);
    const [expandedAttempt, setExpandedAttempt] = useState(null);

    useEffect(() => {
        fetchAttempts();
    }, [quizId]);

    const fetchAttempts = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await API.get(`/student/standalone/quizzes/${quizId}/attempts`);
            console.log(response)
            if (response.data.success) {
                setQuiz(response.data.data.quiz);
                setAttempts(response.data.data.attempts);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch attempts");
        } finally {
            setLoading(false);
        }
    };

    const toggleExpand = (attemptId) => {
        setExpandedAttempt(expandedAttempt === attemptId ? null : attemptId);
    };

    const formatTime = (seconds) => {
        if (!seconds) return "N/A";
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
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

    const getAttemptStatus = (passed) => {
        return passed ?
            { label: "Passed", color: "success", icon: <CheckCircle /> } :
            { label: "Failed", color: "error", icon: <Cancel /> };
    };

    if (loading) {
        return (
            <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="60vh" gap={2}>
                <CircularProgress size={48} />
                <Typography variant="body2" color="text.secondary">
                    Loading attempt history...
                </Typography>
            </Box>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate("/student/standalone/quizzes")}
                    sx={{ mr: 2 }}
                >
                    Back
                </Button>
                <Box>
                    <Typography variant="h4" fontWeight="700">
                        Attempt History
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {quiz?.title || "Quiz"} • {attempts.length} attempts
                    </Typography>
                </Box>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                    {error}
                </Alert>
            )}

            {/* Summary Cards */}
            {attempts.length > 0 && (
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.5,
                                textAlign: "center",
                                bgcolor: "background.paper",
                                borderRadius: 2,
                                border: 1,
                                borderColor: "divider",
                            }}
                        >
                            <Typography variant="caption" color="text.secondary">
                                Total Attempts
                            </Typography>
                            <Typography variant="h4" fontWeight="700" color="primary.main">
                                {attempts.length}
                            </Typography>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.5,
                                textAlign: "center",
                                bgcolor: "background.paper",
                                borderRadius: 2,
                                border: 1,
                                borderColor: "divider",
                            }}
                        >
                            <Typography variant="caption" color="text.secondary">
                                Best Score
                            </Typography>
                            <Typography variant="h4" fontWeight="700" color="success.main">
                                {Math.max(...attempts.map(a => a.percentage))}%
                            </Typography>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.5,
                                textAlign: "center",
                                bgcolor: "background.paper",
                                borderRadius: 2,
                                border: 1,
                                borderColor: "divider",
                            }}
                        >
                            <Typography variant="caption" color="text.secondary">
                                Average Score
                            </Typography>
                            <Typography variant="h4" fontWeight="700" color="info.main">
                                {Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length)}%
                            </Typography>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.5,
                                textAlign: "center",
                                bgcolor: "background.paper",
                                borderRadius: 2,
                                border: 1,
                                borderColor: "divider",
                            }}
                        >
                            <Typography variant="caption" color="text.secondary">
                                Passed
                            </Typography>
                            <Typography variant="h4" fontWeight="700" color="success.main">
                                {attempts.filter(a => a.passed).length}
                            </Typography>
                        </Paper>
                    </Grid>
                </Grid>
            )}

            {/* Attempts List */}
            {attempts.length === 0 ? (
                <Paper
                    elevation={0}
                    sx={{
                        p: 4,
                        textAlign: "center",
                        borderRadius: 2,
                        border: 1,
                        borderColor: "divider",
                    }}
                >
                    <Quiz sx={{ fontSize: 64, opacity: 0.2, mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                        No attempts yet
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        You haven't attempted this quiz yet.
                    </Typography>
                    <Button
                        variant="contained"
                        startIcon={<School />}
                        onClick={() => navigate(`/student/standalone/quizzes/${quizId}`)}
                    >
                        Take Quiz
                    </Button>
                </Paper>
            ) : (
                <Stack spacing={2}>
                    {attempts.map((attempt, index) => {
                        const status = getAttemptStatus(attempt.passed);
                        const isExpanded = expandedAttempt === attempt._id;

                        return (
                            <Paper
                                key={attempt._id}
                                elevation={0}
                                sx={{
                                    borderRadius: 2,
                                    border: 1,
                                    borderColor: attempt.passed ? "success.light" : "error.light",
                                    overflow: "hidden",
                                }}
                            >
                                {/* Attempt Header */}
                                <Box
                                    sx={{
                                        p: 2.5,
                                        bgcolor: attempt.passed
                                            ? alpha(theme.palette.success.main, 0.04)
                                            : alpha(theme.palette.error.main, 0.04),
                                        cursor: "pointer",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        "&:hover": {
                                            bgcolor: attempt.passed
                                                ? alpha(theme.palette.success.main, 0.08)
                                                : alpha(theme.palette.error.main, 0.08),
                                        },
                                    }}
                                    onClick={() => toggleExpand(attempt._id)}
                                >
                                    <Stack direction="row" spacing={2} alignItems="center">
                                        <Box
                                            sx={{
                                                width: 40,
                                                height: 40,
                                                borderRadius: "50%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                bgcolor: attempt.passed
                                                    ? alpha(theme.palette.success.main, 0.1)
                                                    : alpha(theme.palette.error.main, 0.1),
                                                color: attempt.passed ? "success.main" : "error.main",
                                            }}
                                        >
                                            {attempt.passed ?
                                                <CheckCircle sx={{ fontSize: 24 }} /> :
                                                <Cancel sx={{ fontSize: 24 }} />
                                            }
                                        </Box>
                                        <Box>
                                            <Typography variant="subtitle1" fontWeight="600">
                                                Attempt #{attempt.attemptNo}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {formatDate(attempt.completedAt)}
                                            </Typography>
                                        </Box>
                                        <Chip
                                            icon={status.icon}
                                            label={status.label}
                                            color={status.color}
                                            size="small"
                                        />
                                    </Stack>

                                    <Stack direction="row" spacing={3} alignItems="center">
                                        <Box sx={{ textAlign: "center" }}>
                                            <Typography variant="caption" color="text.secondary">
                                                Score
                                            </Typography>
                                            <Typography variant="body2" fontWeight="600">
                                                {attempt.score}/{attempt.totalMarks}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ textAlign: "center" }}>
                                            <Typography variant="caption" color="text.secondary">
                                                Percentage
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontWeight="600"
                                                color={attempt.passed ? "success.main" : "error.main"}
                                            >
                                                {attempt.percentage}%
                                            </Typography>
                                        </Box>
                                        <Box sx={{ textAlign: "center" }}>
                                            <Typography variant="caption" color="text.secondary">
                                                Time
                                            </Typography>
                                            <Typography variant="body2" fontWeight="600">
                                                {formatTime(attempt.timeTaken)}
                                            </Typography>
                                        </Box>
                                        <IconButton size="small">
                                            {isExpanded ? <ExpandLess /> : <ExpandMore />}
                                        </IconButton>
                                    </Stack>
                                </Box>

                                {/* Attempt Details */}
                                <Collapse in={isExpanded}>
                                    <Divider />
                                    <Box sx={{ p: 3 }}>
                                        <Grid container spacing={3} sx={{ mb: 3 }}>
                                            <Grid size={{ xs: 6, md: 3 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Correct
                                                </Typography>
                                                <Typography variant="h6" fontWeight="600" color="success.main">
                                                    {attempt.correctCount || 0}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6, md: 3 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Wrong
                                                </Typography>
                                                <Typography variant="h6" fontWeight="600" color="error.main">
                                                    {attempt.wrongCount || 0}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6, md: 3 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Unattempted
                                                </Typography>
                                                <Typography variant="h6" fontWeight="600" color="text.secondary">
                                                    {attempt.unattemptedCount || 0}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 6, md: 3 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Accuracy
                                                </Typography>
                                                <Typography variant="h6" fontWeight="600" color="info.main">
                                                    {attempt.totalQuestions > 0
                                                        ? Math.round((attempt.correctCount / attempt.totalQuestions) * 100)
                                                        : 0}%
                                                </Typography>
                                            </Grid>
                                        </Grid>

                                        {/* Answer Sheet */}
                                        {attempt.answers && attempt.answers.length > 0 && (
                                            <Box>
                                                <Divider sx={{ mb: 2 }}>
                                                    <Chip label="Answer Sheet" size="small" />
                                                </Divider>
                                                <AnswerSheet
                                                    answerSheet={attempt.answers}
                                                    showCorrectAnswers={true}
                                                    compact={false}
                                                />
                                            </Box>
                                        )}
                                    </Box>
                                </Collapse>
                            </Paper>
                        );
                    })}
                </Stack>
            )}

            {/* Bottom Navigation */}
            <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
                <Button
                    variant="contained"
                    startIcon={<School />}
                    onClick={() => navigate(`/student/standalone/quizzes/${quizId}`)}
                    disabled={attempts.some(a => a.passed) || attempts.length >= 3}
                >
                    {attempts.some(a => a.passed) ? "Already Passed" : "Take Quiz Again"}
                </Button>
            </Box>
        </Container>
    );
};

export default QuizAttemptsHistory;