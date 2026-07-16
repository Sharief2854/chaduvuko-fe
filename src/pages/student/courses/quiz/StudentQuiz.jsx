// pages/student/StudentQuiz.jsx
import {
    Box,
    Paper,
    Typography,
    CircularProgress,
    Button,
    Stack,
    Radio,
    RadioGroup,
    FormControlLabel,
    Divider,
    Chip,
    Alert,
    Snackbar,
    alpha,
    useTheme,
} from "@mui/material";

import {
    ArrowBack,
    ArrowForward,
    AccessTime,
    CheckCircle,
    RadioButtonUnchecked,
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../../api/API";
import { useSnackbar } from "../../../../context/SnackbarContext";

function StudentQuiz() {
    const { quizId } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [quiz, setQuiz] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(0);
    const [startTime, setStartTime] = useState(null);
    const { showSnackbar } = useSnackbar();

    useEffect(() => {
        getQuiz();
    }, []);

    useEffect(() => {
        if (!timeLeft || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const getQuiz = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/student/courses/quizzes/${quizId}`);

            setQuiz(response.data.quiz);
            setQuestions(response.data.questions || []);

            const timeLimit = response.data.quiz.timeLimit || 10;
            setTimeLeft(timeLimit * 60);
            setStartTime(Date.now());

        } catch (error) {
            console.error("Error fetching quiz:", error);
            showSnackbar(error.response?.data?.message || "Failed to load quiz", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleOptionChange = (questionId, option) => {
        setAnswers((prev) => ({
            ...prev,
            [questionId]: Number(option),
        }));
    };

    const nextQuestion = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        }
    };

    const previousQuestion = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const handleSubmit = async (autoSubmit = false) => {
        if (!autoSubmit) {
            const totalQuestions = questions.length;
            const answeredQuestions = Object.keys(answers).length;

            if (answeredQuestions < totalQuestions) {
                const confirmSubmit = window.confirm(
                    `You have answered ${answeredQuestions} out of ${totalQuestions} questions. 
                    ${totalQuestions - answeredQuestions} question(s) are unanswered. 
                    Do you want to submit anyway?`
                );
                if (!confirmSubmit) return;
            }
        }

        try {
            setSubmitting(true);

            const timeTaken = Math.floor((Date.now() - startTime) / 1000);

            const payload = {
                answers: Object.keys(answers).map((questionId) => ({
                    question: questionId,
                    selectedOption: answers[questionId],
                })),
                timeTaken: timeTaken,
            };

            const response = await API.post(
                `/student/courses/quizzes/${quizId}/submit`,
                payload
            );

            navigate("quiz-result", {
                state: response.data.data,
            });

        } catch (error) {
            console.error("Error submitting quiz:", error);
            showSnackbar(error.response?.data?.message || "Failed to submit quiz", "error");
        } finally {
            setSubmitting(false);
        }
    };

    const getAnsweredCount = () => {
        return Object.keys(answers).length;
    };

    const getTotalQuestions = () => {
        return questions.length;
    };

    const getTimeColor = () => {
        if (timeLeft < 60) return "error";
        if (timeLeft < 120) return "warning";
        return "primary";
    };

    if (loading) {
        return (
            <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="70vh" gap={2}>
                <CircularProgress size={48} />
                <Typography variant="body2" color="text.secondary">
                    Loading quiz...
                </Typography>
            </Box>
        );
    }

    if (!quiz || questions.length === 0) {
        return (
            <Box sx={{ py: 8, textAlign: "center" }}>
                <Typography variant="h6" color="text.secondary">
                    No quiz found
                </Typography>
                <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate(-1)}>
                    Go Back
                </Button>
            </Box>
        );
    }

    const question = questions[currentQuestion];
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const totalQuestions = getTotalQuestions();
    const answeredCount = getAnsweredCount();

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
            {/* Header */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, sm: 3 },
                    mb: 3,
                    borderBottom: 1,
                    borderColor: "divider",
                    borderRadius: 0,
                    bgcolor: "background.paper",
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
                                label={`${totalQuestions} Questions`}
                                size="small"
                                variant="outlined"
                            />
                            <Chip
                                label={`${answeredCount} Answered`}
                                size="small"
                                color={answeredCount === totalQuestions ? "success" : "warning"}
                            />
                            {quiz.passingMarks && (
                                <Chip
                                    label={`Passing: ${quiz.passingMarks} marks`}
                                    size="small"
                                    variant="outlined"
                                />
                            )}
                        </Stack>
                    </Box>

                    <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                            Time Left
                        </Typography>
                        <Typography
                            variant="h4"
                            fontWeight="700"
                            color={getTimeColor()}
                            sx={{
                                fontVariantNumeric: "tabular-nums",
                                letterSpacing: "2px",
                            }}
                        >
                            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
                        </Typography>
                        {timeLeft < 60 && (
                            <Typography variant="caption" color="error" sx={{ display: "block" }}>
                                ⚠️ Time is running out!
                            </Typography>
                        )}
                    </Box>
                </Stack>
            </Paper>

            <Box sx={{ px: { xs: 2, sm: 3 } }}>
                <Stack
                    direction={{ xs: "column", lg: "row" }}
                    spacing={3}
                    sx={{ alignItems: { xs: "stretch", lg: "flex-start" } }}
                >
                    {/* Question Palette */}
                    <Paper
                        elevation={0}
                        sx={{
                            width: { xs: "100%", lg: 220 },
                            p: 2.5,
                            flexShrink: 0,
                            bgcolor: "background.paper",
                            border: 1,
                            borderColor: "divider",
                            borderRadius: 2,
                            position: { lg: "sticky" },
                            top: { lg: 20 },
                        }}
                    >
                        <Typography variant="subtitle2" fontWeight="600" sx={{ mb: 2 }}>
                            Question Palette
                        </Typography>
                        <Box display="flex" flexWrap="wrap" gap={1}>
                            {questions.map((q, index) => {
                                const isAnswered = answers[q._id] !== undefined;
                                const isCurrent = currentQuestion === index;

                                return (
                                    <Button
                                        key={q._id}
                                        variant={isCurrent ? "contained" : isAnswered ? "outlined" : "text"}
                                        color={isCurrent ? "primary" : isAnswered ? "success" : "inherit"}
                                        size="small"
                                        sx={{
                                            minWidth: 36,
                                            height: 36,
                                            borderRadius: 2,
                                            fontWeight: isCurrent ? 700 : 400,
                                            borderColor: isAnswered ? "success.main" : "divider",
                                            "&:hover": {
                                                bgcolor: isAnswered
                                                    ? alpha(theme.palette.success.main, 0.1)
                                                    : alpha(theme.palette.primary.main, 0.05),
                                            },
                                        }}
                                        onClick={() => setCurrentQuestion(index)}
                                    >
                                        {index + 1}
                                    </Button>
                                );
                            })}
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Stack spacing={1}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <RadioButtonUnchecked sx={{ fontSize: 16, color: "text.disabled" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Unanswered
                                </Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <CheckCircle sx={{ fontSize: 16, color: "success.main" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Answered
                                </Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Box sx={{ width: 16, height: 16, borderRadius: "50%", bgcolor: "primary.main" }} />
                                <Typography variant="caption" color="text.secondary">
                                    Current
                                </Typography>
                            </Box>
                        </Stack>
                    </Paper>

                    {/* Question */}
                    <Paper
                        elevation={0}
                        sx={{
                            flex: 1,
                            p: { xs: 2, sm: 3 },
                            bgcolor: "background.paper",
                            border: 1,
                            borderColor: "divider",
                            borderRadius: 2,
                            minHeight: { xs: "auto", sm: 400 },
                        }}
                    >
                        <Box sx={{ mb: 3 }}>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
                                Question {currentQuestion + 1}
                            </Typography>
                            <Typography variant="h6" fontWeight="600">
                                {question.question}
                            </Typography>
                            {question.image && (
                                <Box sx={{ mt: 2 }}>
                                    <img
                                        src={question.image}
                                        alt="Question"
                                        style={{ maxWidth: "100%", maxHeight: 200, borderRadius: 8 }}
                                    />
                                </Box>
                            )}
                        </Box>

                        <Divider sx={{ mb: 3 }} />

                        <RadioGroup
                            value={answers[question._id] ?? ""}
                            onChange={(e) => handleOptionChange(question._id, e.target.value)}
                        >
                            {question.options.map((option, index) => (
                                <FormControlLabel
                                    key={index}
                                    value={index}
                                    control={<Radio />}
                                    label={option}
                                    sx={{
                                        mb: 1,
                                        p: 1,
                                        borderRadius: 1,
                                        "&:hover": {
                                            bgcolor: alpha(theme.palette.primary.main, 0.04),
                                        },
                                    }}
                                />
                            ))}
                        </RadioGroup>

                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            justifyContent="space-between"
                            spacing={2}
                            sx={{ mt: 4 }}
                        >
                            <Button
                                variant="outlined"
                                startIcon={<ArrowBack />}
                                disabled={currentQuestion === 0}
                                onClick={previousQuestion}
                                sx={{ minWidth: { sm: 120 } }}
                            >
                                Previous
                            </Button>

                            {currentQuestion === totalQuestions - 1 ? (
                                <Button
                                    variant="contained"
                                    color="success"
                                    onClick={() => handleSubmit(false)}
                                    disabled={submitting}
                                    sx={{ minWidth: { sm: 120 } }}
                                >
                                    {submitting ? "Submitting..." : "Finish Quiz"}
                                </Button>
                            ) : (
                                <Button
                                    variant="contained"
                                    endIcon={<ArrowForward />}
                                    onClick={nextQuestion}
                                    sx={{ minWidth: { sm: 120 } }}
                                >
                                    Next
                                </Button>
                            )}
                        </Stack>
                    </Paper>
                </Stack>
            </Box>

        </Box>
    );
}

export default StudentQuiz;