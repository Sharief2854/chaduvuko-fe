// pages/student/QuizResult.jsx
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    Divider,
    Grid,
    Typography,
    Collapse,
    Paper,
    alpha,
    useTheme,
    Stack,
    LinearProgress,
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
    LockOpen,
} from "@mui/icons-material";

import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import AnswerSheet from "./AnswerSheet";

function QuizResult() {
    const navigate = useNavigate();
    const theme = useTheme();
    const { state } = useLocation();
    const [showAnswerSheet, setShowAnswerSheet] = useState(false);

    if (!state) {
        return (
            <Box sx={{ py: 8, textAlign: "center" }}>
                <Typography variant="h6" color="text.secondary">
                    Result not found.
                </Typography>
                <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={() => navigate("/student/dashboard")}
                >
                    Go to Dashboard
                </Button>
            </Box>
        );
    }

    const {
        passed,
        score,
        totalMarks,
        percentage,
        attemptNo,
        quizzesCompleted,
        totalQuizzes,
        courseProgress,
        topicCompleted,
        nextTopicUnlocked,
        answerSheet = [],
        correctCount = 0,
        wrongCount = 0,
        totalQuestions = 0,
        message = "",
        quizTitle = "",
        timeTaken = 0,
    } = state;

    const isPassed = passed === true || passed === "true";

    const formatTime = (seconds) => {
        if (!seconds) return "N/A";
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    };

    // Check if all quizzes in the topic are completed
    const allQuizzesCompleted = quizzesCompleted === totalQuizzes && totalQuizzes > 0;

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
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        alignItems={{ xs: "center", md: "flex-start" }}
                        spacing={3}
                    >
                        {/* Icon */}
                        <Box
                            sx={{
                                width: 80,
                                height: 80,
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
                                <CheckCircle sx={{ fontSize: 48, color: "success.main" }} />
                            ) : (
                                <Cancel sx={{ fontSize: 48, color: "error.main" }} />
                            )}
                        </Box>

                        <Box sx={{ flex: 1, textAlign: { xs: "center", md: "left" } }}>
                            <Typography variant="h4" fontWeight="700">
                                {isPassed ? "🎉 Congratulations!" : "❌ Quiz Failed"}
                            </Typography>
                            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                                {message || (isPassed
                                    ? "You have successfully completed this quiz."
                                    : "Don't worry! You can retry this quiz anytime.")}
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
                    </Stack>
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
                                / {totalMarks}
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
                                Status
                            </Typography>
                            <Chip
                                color={isPassed ? "success" : "error"}
                                label={isPassed ? "PASSED" : "FAILED"}
                                sx={{ mt: 0.5, fontWeight: 600, fontSize: "0.875rem" }}
                            />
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
                                Questions
                            </Typography>
                            <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 0.5 }}>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                    <CheckCircle sx={{ fontSize: 16, color: "success.main" }} />
                                    <Typography variant="body2" fontWeight={600} color="success.main">
                                        {correctCount}
                                    </Typography>
                                </Box>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                    <Cancel sx={{ fontSize: 16, color: "error.main" }} />
                                    <Typography variant="body2" fontWeight={600} color="error.main">
                                        {wrongCount}
                                    </Typography>
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                    / {totalQuestions}
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Progress Section */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid size={{ xs: 12, md: 6 }}>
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
                            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                                <Typography variant="subtitle2" fontWeight="600">
                                    Topic Progress
                                </Typography>
                                {topicCompleted && (
                                    <Chip
                                        icon={<CheckCircle sx={{ fontSize: 16 }} />}
                                        label="Topic Completed! 🎯"
                                        color="success"
                                        size="small"
                                    />
                                )}
                                {allQuizzesCompleted && !topicCompleted && (
                                    <Chip
                                        label="All Quizzes Done!"
                                        color="info"
                                        size="small"
                                    />
                                )}
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                <Typography variant="h6" fontWeight="600">
                                    {quizzesCompleted || 0}/{totalQuizzes || 0}
                                </Typography>
                                <LinearProgress
                                    variant="determinate"
                                    value={totalQuizzes > 0 ? (quizzesCompleted / totalQuizzes) * 100 : 0}
                                    sx={{ flex: 1, height: 8, borderRadius: 4 }}
                                />
                                <Typography variant="caption" color="text.secondary">
                                    {totalQuizzes > 0 ? Math.round((quizzesCompleted / totalQuizzes) * 100) : 0}%
                                </Typography>
                            </Box>
                            {totalQuizzes > 0 && (
                                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
                                    {quizzesCompleted === totalQuizzes
                                        ? "✅ All quizzes completed! Moving to next topic..."
                                        : `${totalQuizzes - quizzesCompleted} quiz(es) remaining to complete this topic`}
                                </Typography>
                            )}
                        </Paper>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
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
                            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                                <Typography variant="subtitle2" fontWeight="600">
                                    Course Progress
                                </Typography>
                                {courseProgress === 100 && (
                                    <Chip
                                        icon={<EmojiEvents sx={{ fontSize: 16 }} />}
                                        label="Course Completed! 🏆"
                                        color="success"
                                        size="small"
                                    />
                                )}
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                <Typography variant="h6" fontWeight="600">
                                    {courseProgress || 0}%
                                </Typography>
                                <LinearProgress
                                    variant="determinate"
                                    value={courseProgress || 0}
                                    sx={{ flex: 1, height: 8, borderRadius: 4 }}
                                />
                            </Box>
                            {nextTopicUnlocked && (
                                <Typography variant="caption" color="success.main" sx={{ display: "block", mt: 1 }}>
                                    <LockOpen sx={{ fontSize: 14, verticalAlign: "middle", mr: 0.5 }} />
                                    Next topic has been unlocked!
                                </Typography>
                            )}
                        </Paper>
                    </Grid>
                </Grid>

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
                        {!isPassed && (
                            <Button
                                variant="contained"
                                color="warning"
                                onClick={() => navigate(-1)}
                                sx={{ minWidth: 160 }}
                            >
                                Retry Quiz
                            </Button>
                        )}

                        {isPassed && !topicCompleted && (
                            <Button
                                variant="contained"
                                startIcon={<School />}
                                onClick={() => navigate(-1)}
                                sx={{ minWidth: 160 }}
                            >
                                Continue Learning
                            </Button>
                        )}

                        {nextTopicUnlocked && (
                            <Button
                                variant="contained"
                                color="success"
                                startIcon={<EmojiEvents />}
                                onClick={() => navigate("/student/my-courses")}
                                sx={{ minWidth: 160 }}
                            >
                                Next Topic
                            </Button>
                        )}

                        {allQuizzesCompleted && !nextTopicUnlocked && !topicCompleted && (
                            <Button
                                variant="contained"
                                color="info"
                                startIcon={<LockOpen />}
                                onClick={() => navigate("/student/my-courses")}
                                sx={{ minWidth: 160 }}
                            >
                                Continue Learning
                            </Button>
                        )}

                        <Button
                            variant="outlined"
                            onClick={() => navigate(-3)}
                            sx={{ minWidth: 160 }}
                        >
                            Course
                        </Button>
                    </Stack>
                </Paper>
            </Container>
        </Box>
    );
}

export default QuizResult;