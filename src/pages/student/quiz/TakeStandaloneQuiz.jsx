// pages/student/TakeStandaloneQuiz.jsx
import { useState, useEffect, useRef } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    Button,
    Radio,
    RadioGroup,
    FormControlLabel,
    CircularProgress,
    Alert,
    LinearProgress,
    Stack,
    Divider,
    Chip,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    useTheme,
    alpha,
    Snackbar,
} from "@mui/material";
import {
    ArrowBack,
    ArrowForward,
    AccessTime,
    CheckCircle,
    Cancel,
    Flag,
    Warning,
    Timer,
    Help,
} from "@mui/icons-material";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import API from "../../../api/API";
import { useSnackbar } from "../../../context/SnackbarContext";

const TakeStandaloneQuiz = () => {
    const { quizId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [quiz, setQuiz] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(0);
    const [startTime, setStartTime] = useState(null);
    const [error, setError] = useState("");
    const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
    const [flaggedQuestions, setFlaggedQuestions] = useState([]);
    const { showSnackbar } = useSnackbar();

    const timerRef = useRef(null);

    useEffect(() => {
        // Check if access is granted
        if (!location.state?.accessGranted) {
            navigate(`/student/standalone/quizzes/${quizId}/access`);
            return;
        }
        fetchQuizDetails();
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, [quizId]);

    useEffect(() => {
        if (timeLeft <= 0 || !timeLeft) return;

        timerRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    handleAutoSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, [timeLeft]);

    const fetchQuizDetails = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/student/standalone/quizzes/${quizId}`);
            if (response.data.success) {
                const data = response.data.data;
                setQuiz(data.quiz);
                setQuestions(data.questions);
                setTimeLeft(data.quiz.timeLimit * 60);
                setStartTime(Date.now());
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to load quiz");
            showSnackbar("Failed to load quiz", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleAnswerChange = (questionId, value) => {
        setAnswers({ ...answers, [questionId]: Number(value) });
        // Remove from flagged if answered
        setFlaggedQuestions(flaggedQuestions.filter(id => id !== questionId));
    };

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleFlagQuestion = () => {
        const questionId = questions[currentIndex]?._id;
        if (!questionId) return;

        if (flaggedQuestions.includes(questionId)) {
            setFlaggedQuestions(flaggedQuestions.filter(id => id !== questionId));
        } else {
            setFlaggedQuestions([...flaggedQuestions, questionId]);
            showSnackbar("Question flagged for review", "info");
        }
    };

    const getAnsweredCount = () => {
        return Object.keys(answers).length;
    };

    const getProgress = () => {
        return ((currentIndex + 1) / questions.length) * 100;
    };

    const getTimeColor = () => {
        if (timeLeft < 60) return "error";
        if (timeLeft < 120) return "warning";
        return "primary";
    };

    const handleAutoSubmit = () => {
        showSnackbar("Time's up! Auto-submitting your quiz...", "warning");
        setTimeout(() => {
            handleSubmit();
        }, 1500);
    };

    const handleSubmit = async () => {
        try {
            setSubmitting(true);

            const timeTaken = Math.floor((Date.now() - startTime) / 1000);

            const payload = {
                answers: Object.keys(answers).map((qId) => ({
                    question: qId,
                    selectedOption: answers[qId],
                })),
                timeTaken: timeTaken,
            };

            const response = await API.post(
                `/student/standalone/quizzes/${quizId}/submit`,
                payload
            );

            if (response.data.success) {
                navigate(`/student/standalone/quizzes/${quizId}/result`, {
                    state: response.data.data,
                });
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to submit quiz");
            showSnackbar("Failed to submit quiz", "error");
        } finally {
            setSubmitting(false);
            setSubmitDialogOpen(false);
        }
    };

    if (loading) {
        return (
            <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="60vh" gap={2}>
                <CircularProgress size={48} />
                <Typography variant="body2" color="text.secondary">
                    Loading quiz...
                </Typography>
            </Box>
        );
    }

    if (error || !quiz) {
        return (
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error || "Quiz not found"}
                </Alert>
                <Button
                    variant="contained"
                    onClick={() => navigate("/student/standalone/quizzes")}
                >
                    Back to Quizzes
                </Button>
            </Container>
        );
    }

    const currentQuestion = questions[currentIndex];
    const isAnswered = answers[currentQuestion?._id] !== undefined;
    const isFlagged = flaggedQuestions.includes(currentQuestion?._id);

    const totalQuestions = questions.length;
    const answeredCount = getAnsweredCount();

    return (
        <Container maxWidth="lg" sx={{ py: 3 }}>
            {/* Header */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, sm: 3 },
                    mb: 3,
                    borderBottom: 1,
                    borderColor: "divider",
                    borderRadius: 2,
                }}
            >
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={2}
                >
                    <Box>
                        <Typography variant="h5" fontWeight="700">
                            {quiz.title}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5, flexWrap: "wrap" }}>
                            <Chip
                                label={`${answeredCount}/${totalQuestions} Answered`}
                                size="small"
                                color={answeredCount === totalQuestions ? "success" : "warning"}
                            />
                            <Chip
                                label={`${flaggedQuestions.length} Flagged`}
                                size="small"
                                variant="outlined"
                                color="warning"
                            />
                            <Chip
                                label={`${quiz.totalMarks} marks`}
                                size="small"
                                variant="outlined"
                            />
                        </Stack>
                    </Box>

                    <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Timer sx={{ color: getTimeColor() }} />
                            <Typography
                                variant="h5"
                                fontWeight="700"
                                color={getTimeColor()}
                                sx={{
                                    fontVariantNumeric: "tabular-nums",
                                    letterSpacing: "2px",
                                }}
                            >
                                {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                                {String(timeLeft % 60).padStart(2, "0")}
                            </Typography>
                        </Stack>
                        {timeLeft < 60 && timeLeft > 0 && (
                            <Typography variant="caption" color="error">
                                ⚠️ Time is running out!
                            </Typography>
                        )}
                    </Box>
                </Stack>
            </Paper>

            {/* Progress */}
            <Box sx={{ mb: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                        Question {currentIndex + 1} of {totalQuestions}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {Math.round(getProgress())}% Complete
                    </Typography>
                </Stack>
                <LinearProgress
                    variant="determinate"
                    value={getProgress()}
                    sx={{ height: 8, borderRadius: 4 }}
                />
            </Box>

            {/* Main Content */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, sm: 3, md: 4 },
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                }}
            >
                {/* Question */}
                <Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                            Question {currentIndex + 1} • {currentQuestion?.marks} mark{currentQuestion?.marks > 1 ? 's' : ''}
                        </Typography>
                        <Stack direction="row" spacing={1}>
                            {isFlagged && (
                                <Chip
                                    label="Flagged"
                                    size="small"
                                    color="warning"
                                    icon={<Flag sx={{ fontSize: 14 }} />}
                                />
                            )}
                            <Button
                                size="small"
                                variant={isFlagged ? "contained" : "outlined"}
                                color="warning"
                                startIcon={<Flag />}
                                onClick={handleFlagQuestion}
                            >
                                {isFlagged ? "Unflag" : "Flag"}
                            </Button>
                        </Stack>
                    </Stack>

                    <Typography variant="h6" gutterBottom>
                        {currentQuestion?.question}
                    </Typography>

                    {currentQuestion?.image && (
                        <Box sx={{ mt: 2, mb: 2 }}>
                            <img
                                src={currentQuestion.image}
                                alt="Question"
                                style={{
                                    maxWidth: "100%",
                                    maxHeight: 250,
                                    borderRadius: 8,
                                    border: `1px solid ${theme.palette.divider}`,
                                }}
                                onError={(e) => {
                                    e.target.style.display = "none";
                                }}
                            />
                        </Box>
                    )}

                    <Divider sx={{ my: 3 }} />

                    <RadioGroup
                        value={answers[currentQuestion?._id] ?? ""}
                        onChange={(e) => handleAnswerChange(currentQuestion?._id, e.target.value)}
                    >
                        {currentQuestion?.options.map((option, index) => (
                            <FormControlLabel
                                key={index}
                                value={index}
                                control={<Radio />}
                                label={option}
                                sx={{
                                    mb: 1,
                                    p: 1.5,
                                    borderRadius: 1,
                                    width: "100%",
                                    "&:hover": {
                                        bgcolor: alpha(theme.palette.primary.main, 0.04),
                                    },
                                    "&.Mui-checked": {
                                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                                    },
                                }}
                            />
                        ))}
                    </RadioGroup>
                </Box>

                {/* Navigation */}
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={2}
                    sx={{ mt: 4 }}
                >
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={handlePrevious}
                        disabled={currentIndex === 0}
                        sx={{ minWidth: { sm: 120 } }}
                    >
                        Previous
                    </Button>

                    <Stack direction="row" spacing={2}>
                        <Button
                            variant="outlined"
                            color="error"
                            onClick={() => setSubmitDialogOpen(true)}
                            disabled={submitting}
                        >
                            Submit Quiz
                        </Button>
                    </Stack>

                    {currentIndex === totalQuestions - 1 ? (
                        <Button
                            variant="contained"
                            color="success"
                            onClick={() => setSubmitDialogOpen(true)}
                            disabled={submitting}
                            sx={{ minWidth: { sm: 120 } }}
                        >
                            Finish
                        </Button>
                    ) : (
                        <Button
                            variant="contained"
                            endIcon={<ArrowForward />}
                            onClick={handleNext}
                            sx={{ minWidth: { sm: 120 } }}
                        >
                            Next
                        </Button>
                    )}
                </Stack>
            </Paper>

            {/* Question Palette */}
            <Paper
                elevation={0}
                sx={{
                    p: 2,
                    mt: 3,
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                }}
            >
                <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                    Question Palette
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {questions.map((q, index) => {
                        const isAnswered = answers[q._id] !== undefined;
                        const isCurrent = currentIndex === index;
                        const isFlagged = flaggedQuestions.includes(q._id);

                        let color = "default";
                        if (isCurrent) color = "primary";
                        else if (isAnswered) color = "success";
                        else if (isFlagged) color = "warning";

                        return (
                            <Button
                                key={q._id}
                                variant={isCurrent ? "contained" : "outlined"}
                                color={color}
                                size="small"
                                sx={{
                                    minWidth: 36,
                                    height: 36,
                                    borderRadius: 2,
                                    fontSize: "0.75rem",
                                    fontWeight: isCurrent ? 700 : 400,
                                }}
                                onClick={() => setCurrentIndex(index)}
                            >
                                {index + 1}
                            </Button>
                        );
                    })}
                </Box>
                <Stack direction="row" spacing={2} sx={{ mt: 2, flexWrap: "wrap" }}>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                        <Box sx={{ width: 16, height: 16, borderRadius: "50%", bgcolor: "primary.main" }} />
                        <Typography variant="caption" color="text.secondary">Current</Typography>
                    </Stack>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                        <Box sx={{ width: 16, height: 16, borderRadius: "50%", bgcolor: "success.main" }} />
                        <Typography variant="caption" color="text.secondary">Answered</Typography>
                    </Stack>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                        <Box sx={{ width: 16, height: 16, borderRadius: "50%", bgcolor: "warning.main" }} />
                        <Typography variant="caption" color="text.secondary">Flagged</Typography>
                    </Stack>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                        <Box sx={{ width: 16, height: 16, borderRadius: "50%", bgcolor: "grey.300" }} />
                        <Typography variant="caption" color="text.secondary">Unanswered</Typography>
                    </Stack>
                </Stack>
            </Paper>

            {/* Submit Confirmation Dialog */}
            <Dialog open={submitDialogOpen} onClose={() => setSubmitDialogOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>
                    <Typography variant="h6" fontWeight="700">
                        Submit Quiz?
                    </Typography>
                </DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        You have answered {answeredCount} out of {totalQuestions} questions.
                        {totalQuestions - answeredCount > 0 && (
                            <Typography color="warning.main" sx={{ mt: 1 }}>
                                ⚠️ {totalQuestions - answeredCount} question(s) are still unanswered.
                            </Typography>
                        )}
                        {flaggedQuestions.length > 0 && (
                            <Typography color="info.main" sx={{ mt: 1 }}>
                                📌 {flaggedQuestions.length} question(s) are flagged for review.
                            </Typography>
                        )}
                        <Typography sx={{ mt: 2 }}>
                            Are you sure you want to submit your quiz?
                        </Typography>
                    </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button onClick={() => setSubmitDialogOpen(false)} disabled={submitting}>
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        color="success"
                        onClick={handleSubmit}
                        disabled={submitting}
                        startIcon={submitting ? <CircularProgress size={20} color="inherit" /> : null}
                    >
                        {submitting ? "Submitting..." : "Submit Quiz"}
                    </Button>
                </DialogActions>
            </Dialog>

        </Container>
    );
};

export default TakeStandaloneQuiz;