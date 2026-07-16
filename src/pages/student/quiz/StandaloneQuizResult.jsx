// pages/student/QuizResult.jsx
import {
    Box,
    Container,
    Typography,
    Button,
    Card,
    CardContent,
    Grid,
    Chip,
    Divider,
    Paper,
    Stack,
    LinearProgress,
    Collapse,
    IconButton,
    Tooltip,
    useTheme,
    alpha,
    Alert,
} from "@mui/material";

import {
    CheckCircle,
    Cancel,
    EmojiEvents,
    School,
    ExpandMore,
    ExpandLess,
    Assignment,
    AccessTime,
    TrendingUp,
    TrendingDown,
    Star,
    StarBorder,
    Quiz,
    Refresh,
    Home,
} from "@mui/icons-material";

import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import AnswerSheet from "../courses/quiz/AnswerSheet";

function StandaloneQuizResult() {
    const navigate = useNavigate();
    const theme = useTheme();
    const { state } = useLocation();
    const [showAnswerSheet, setShowAnswerSheet] = useState(false);

    if (!state) {
        return (
            <Container maxWidth="md">
                <Box sx={{ py: 8, textAlign: "center" }}>
                    <Quiz sx={{ fontSize: 64, opacity: 0.2, mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                        Result not found
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        No quiz result data available. Please complete a quiz first.
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => navigate("/student/standalone/quizzes")}
                        startIcon={<School />}
                    >
                        Browse Quizzes
                    </Button>
                </Box>
            </Container>
        );
    }

    const {
        quizId,
        quizTitle,
        attemptId,
        attemptNo,
        score,
        totalMarks,
        percentage,
        passed,
        correctCount,
        wrongCount,
        unattemptedCount,
        totalQuestions,
        passingMarks,
        timeTaken,
        answerSheet = [],
        message = "",
        feedback = null,
    } = state;

    const isPassed = passed === true || passed === "true";

    const formatTime = (seconds) => {
        if (!seconds) return "N/A";
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    };

    const getGrade = () => {
        if (percentage >= 90) return { label: "A+", color: "success" };
        if (percentage >= 80) return { label: "A", color: "success" };
        if (percentage >= 70) return { label: "B+", color: "info" };
        if (percentage >= 60) return { label: "B", color: "info" };
        if (percentage >= 50) return { label: "C+", color: "warning" };
        if (percentage >= 40) return { label: "C", color: "warning" };
        return { label: "F", color: "error" };
    };

    const grade = getGrade();

    const getStars = () => {
        const rating = Math.round(percentage / 20);
        return Array.from({ length: 5 }, (_, i) => (
            <Star key={i} sx={{ color: i < rating ? "warning.main" : "grey.300", fontSize: 28 }} />
        ));
    };

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "grey.50", py: 4 }}>
            <Container maxWidth="lg">
                {/* Header Section */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 4,
                        mb: 3,
                        borderRadius: 3,
                        border: 1,
                        borderColor: isPassed ? "success.light" : "error.light",
                        bgcolor: "background.paper",
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    {/* Decorative Background */}
                    <Box
                        sx={{
                            position: "absolute",
                            top: -100,
                            right: -100,
                            width: 300,
                            height: 300,
                            borderRadius: "50%",
                            bgcolor: isPassed
                                ? alpha(theme.palette.success.main, 0.05)
                                : alpha(theme.palette.error.main, 0.05),
                        }}
                    />

                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        alignItems={{ xs: "center", md: "flex-start" }}
                        spacing={3}
                    >
                        {/* Icon */}
                        <Box
                            sx={{
                                width: 90,
                                height: 90,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                bgcolor: isPassed
                                    ? alpha(theme.palette.success.main, 0.1)
                                    : alpha(theme.palette.error.main, 0.1),
                                flexShrink: 0,
                            }}
                        >
                            {isPassed ? (
                                <EmojiEvents sx={{ fontSize: 52, color: "success.main" }} />
                            ) : (
                                <Cancel sx={{ fontSize: 52, color: "error.main" }} />
                            )}
                        </Box>

                        <Box sx={{ flex: 1, textAlign: { xs: "center", md: "left" } }}>
                            <Typography variant="h4" fontWeight="700">
                                {isPassed ? "🎉 Congratulations!" : "❌ Quiz Failed"}
                            </Typography>
                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                {message || (isPassed
                                    ? "You have successfully completed this quiz."
                                    : "Baga Chaduvuko")}
                            </Typography>

                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{ mt: 2, flexWrap: "wrap", justifyContent: { xs: "center", md: "flex-start" } }}
                            >
                                {quizTitle && (
                                    <Chip
                                        icon={<Assignment />}
                                        label={quizTitle}
                                        variant="outlined"
                                        size="small"
                                    />
                                )}
                                <Chip
                                    icon={<AccessTime sx={{ fontSize: 16 }} />}
                                    label={`Time: ${formatTime(timeTaken)}`}
                                    variant="outlined"
                                    size="small"
                                />
                                <Chip
                                    label={`Attempt #${attemptNo || 1}`}
                                    variant="outlined"
                                    size="small"
                                />
                                <Chip
                                    label={isPassed ? "PASSED" : "FAILED"}
                                    color={isPassed ? "success" : "error"}
                                    size="small"
                                />
                            </Stack>
                        </Box>

                        {/* Grade & Stars */}
                        <Box sx={{ textAlign: "center", flexShrink: 0 }}>
                            <Box sx={{ display: "flex", justifyContent: "center" }}>
                                {getStars()}
                            </Box>
                            <Typography
                                variant="h2"
                                fontWeight="800"
                                color={`${grade.color}.main`}
                                sx={{ lineHeight: 1 }}
                            >
                                {grade.label}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Grade
                            </Typography>
                        </Box>
                    </Stack>

                    {/* Feedback if failed */}
                    {!isPassed && feedback && (
                        <Alert severity="info" sx={{ mt: 3 }}>
                            <Typography variant="body2">
                                <strong>Feedback:</strong> {feedback.message}
                            </Typography>
                        </Alert>
                    )}
                </Paper>

                {/* Stats Grid */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid size={{ xs: 6, md: 3 }}>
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
                            <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                                Score
                            </Typography>
                            <Typography variant="h3" fontWeight="700" color="primary.main">
                                {score}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                out of {totalMarks}
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid size={{ xs: 6, md: 3 }}>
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
                            <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                                Percentage
                            </Typography>
                            <Typography
                                variant="h3"
                                fontWeight="700"
                                color={
                                    percentage >= 70 ? "success.main" :
                                        percentage >= 40 ? "warning.main" :
                                            "error.main"
                                }
                            >
                                {percentage}%
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid size={{ xs: 6, md: 3 }}>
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
                            <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                                Correct / Wrong
                            </Typography>
                            <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 0.5 }}>
                                <Box>
                                    <Typography variant="h5" fontWeight="700" color="success.main">
                                        {correctCount || 0}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Correct
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography variant="h5" fontWeight="700" color="error.main">
                                        {wrongCount || 0}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Wrong
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>

                    <Grid size={{ xs: 6, md: 3 }}>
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
                            <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                                Accuracy
                            </Typography>
                            <Typography variant="h3" fontWeight="700" color="info.main">
                                {totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0}%
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {correctCount}/{totalQuestions} questions
                            </Typography>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Passing Marks Info */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 2.5,
                        mb: 4,
                        bgcolor: "background.paper",
                        borderRadius: 2,
                        border: 1,
                        borderColor: "divider",
                    }}
                >
                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={2}
                    >
                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Passing Marks
                            </Typography>
                            <Typography variant="h6" fontWeight="600">
                                {passingMarks || 0} / {totalMarks} ({Math.round((passingMarks / totalMarks) * 100)}%)
                            </Typography>
                        </Box>
                        <Box sx={{ width: "100%", maxWidth: 300 }}>
                            <LinearProgress
                                variant="determinate"
                                value={Math.min((score / totalMarks) * 100, 100)}
                                sx={{
                                    height: 10,
                                    borderRadius: 5,
                                    bgcolor: alpha(theme.palette.grey[300], 0.3),
                                    "& .MuiLinearProgress-bar": {
                                        bgcolor: isPassed ? "success.main" : "error.main",
                                    },
                                }}
                            />
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                                Your score: {score} / {totalMarks}
                            </Typography>
                        </Box>
                    </Stack>
                </Paper>

                {/* Answer Sheet Section */}
                {answerSheet && answerSheet.length > 0 && (
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            mb: 4,
                            bgcolor: "background.paper",
                            borderRadius: 2,
                            border: 1,
                            borderColor: "divider",
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                cursor: "pointer",
                            }}
                            onClick={() => setShowAnswerSheet(!showAnswerSheet)}
                        >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                <Assignment sx={{ color: "primary.main" }} />
                                <Typography variant="h6" fontWeight="600">
                                    Answer Sheet
                                </Typography>
                                <Chip
                                    label={`${answerSheet.length} Questions`}
                                    size="small"
                                    variant="outlined"
                                />
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Typography variant="caption" color="text.secondary">
                                    {showAnswerSheet ? "Hide" : "View"} Details
                                </Typography>
                                {showAnswerSheet ? <ExpandLess /> : <ExpandMore />}
                            </Box>
                        </Box>

                        <Collapse in={showAnswerSheet}>
                            <Divider sx={{ my: 2 }} />
                            <AnswerSheet
                                answerSheet={answerSheet}
                                showCorrectAnswers={true}
                                compact={false}
                            />
                        </Collapse>
                    </Paper>
                )}

                {/* Action Buttons */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 3,
                        bgcolor: "background.paper",
                        borderRadius: 2,
                        border: 1,
                        borderColor: "divider",
                    }}
                >
                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={2}
                        justifyContent="center"
                        alignItems="center"
                    >
                        {/* {!isPassed && (
                            <Button
                                variant="contained"
                                color="warning"
                                startIcon={<Refresh />}
                                onClick={() => window.location.reload()}
                                sx={{ minWidth: 180 }}
                            >
                                Retry Quiz
                            </Button>
                        )} */}

                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<School />}
                            onClick={() => navigate("/student/standalone/quizzes")}
                            sx={{ minWidth: 180 }}
                        >
                            Browse More Quizzes
                        </Button>

                        {isPassed && (
                            <Button
                                variant="outlined"
                                startIcon={<School />}
                                onClick={() => navigate("/student/dashboard")}
                                sx={{ minWidth: 180 }}
                            >
                                Dashboard
                            </Button>
                        )}
                    </Stack>
                </Paper>
            </Container>
        </Box>
    );
}

export default StandaloneQuizResult;