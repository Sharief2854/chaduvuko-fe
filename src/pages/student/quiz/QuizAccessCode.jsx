// pages/student/QuizAccessCode.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Alert,
    CircularProgress,
    Stack,
    Card,
    CardContent,
    Chip,
    Divider,
    alpha,
    useTheme,
    Skeleton,
    Snackbar,
    Avatar,
} from "@mui/material";
import {
    Lock,
    Verified,
    ArrowBack,
    Quiz,
    AccessTime,
    TrendingUp,
    Info,
    CheckCircle,
    Cancel,
    History,
    School,
} from "@mui/icons-material";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import API from "../../../api/API";
import { useSnackbar } from "../../../context/SnackbarContext";

const QuizAccessCode = () => {
    const { quizId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();

    const [accessCode, setAccessCode] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");
    const [quiz, setQuiz] = useState(null);
    const [attemptsInfo, setAttemptsInfo] = useState(null);
    const { showSnackbar } = useSnackbar();

    useEffect(() => {
        // Check if user came from a valid route
        if (location.state?.accessGranted) {
            navigate(`/student/standalone/quizzes/${quizId}/take`);
            return;
        }
        fetchQuizDetails();
    }, [quizId]);

    const fetchQuizDetails = async () => {
        try {
            setFetching(true);
            const response = await API.get(`/student/standalone/quizzes/${quizId}`);
            if (response.data.success) {
                setQuiz(response.data.data.quiz);
                if (response.data.data.attempts) {
                    setAttemptsInfo(response.data.data.attempts);
                }
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch quiz details");
        } finally {
            setFetching(false);
        }
    };

    const handleVerify = async () => {
        if (!accessCode.trim()) {
            setError("Please enter the access code");
            return;
        }

        if (accessCode.trim().length !== 8) {
            setError("Access code must be 8 characters long");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await API.post("/student/standalone/access/verify", {
                accessCode: accessCode.trim().toUpperCase(),
                quizId: quizId,
            });

            if (response.data.success) {
                showSnackbar("Access granted! Redirecting to quiz...", "success");
                setTimeout(() => {
                    navigate(`/student/standalone/quizzes/${quizId}/take`, {
                        state: {
                            accessGranted: true,
                            quizData: response.data.data,
                        }
                    });
                }, 1500);
            }
        } catch (error) {
            const errorData = error.response?.data;

            if (errorData?.data?.passed) {
                const data = errorData.data;
                showSnackbar(`You already passed this quiz with ${data.percentage}%`, "info");
                setTimeout(() => {
                    navigate(`/student/standalone/quizzes/${quizId}/attempts`);
                }, 2000);
            } else if (errorData?.data?.maxAttempts) {
                const data = errorData.data;
                showSnackbar(`You have reached the maximum attempts (${data.maxAttempts})`, "warning");
                setTimeout(() => {
                    navigate(`/student/standalone/quizzes/${quizId}/attempts`);
                }, 2000);
            } else {
                setError(errorData?.message || "Invalid access code");
            }
        } finally {
            setLoading(false);
        }
    };

    const handlePasteCode = async () => {
        try {
            const text = await navigator.clipboard.readText();
            if (text) {
                setAccessCode(text.trim().toUpperCase());
            }
        } catch (err) {
            // Clipboard API not available
        }
    };

    const handleViewHistory = () => {
        navigate(`/student/standalone/quizzes/${quizId}/attempts`);
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case "beginner": return "success";
            case "intermediate": return "warning";
            case "advanced": return "error";
            default: return "default";
        }
    };

    const getDifficultyLabel = (difficulty) => {
        switch (difficulty) {
            case "beginner": return "Beginner";
            case "intermediate": return "Intermediate";
            case "advanced": return "Advanced";
            default: return difficulty;
        }
    };

    if (fetching) {
        return (
            <Container maxWidth="sm" sx={{ py: 8 }}>
                <Button
                    variant="text"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate("/student/standalone/quizzes")}
                    sx={{ mb: 3 }}
                >
                    Back to Quizzes
                </Button>
                <Card elevation={0} sx={{ borderRadius: 3, border: 1, borderColor: "divider" }}>
                    <CardContent sx={{ p: 4 }}>
                        <Stack spacing={3}>
                            <Skeleton variant="circular" width={64} height={64} sx={{ mx: "auto" }} />
                            <Skeleton variant="text" height={40} sx={{ mx: "auto", width: "60%" }} />
                            <Skeleton variant="text" height={24} sx={{ mx: "auto", width: "80%" }} />
                            <Skeleton variant="rectangular" height={56} sx={{ borderRadius: 1 }} />
                            <Skeleton variant="rectangular" height={48} sx={{ borderRadius: 1 }} />
                        </Stack>
                    </CardContent>
                </Card>
            </Container>
        );
    }

    if (error && !quiz) {
        return (
            <Container maxWidth="sm" sx={{ py: 8 }}>
                <Button
                    variant="text"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate("/student/standalone/quizzes")}
                    sx={{ mb: 3 }}
                >
                    Back to Quizzes
                </Button>
                <Card elevation={0} sx={{ borderRadius: 3, border: 1, borderColor: "divider" }}>
                    <CardContent sx={{ p: 4, textAlign: "center" }}>
                        <Lock sx={{ fontSize: 64, color: "error.main", opacity: 0.3, mb: 2 }} />
                        <Typography variant="h6" color="error" gutterBottom>
                            Quiz Not Found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {error}
                        </Typography>
                        <Button
                            variant="contained"
                            onClick={() => navigate("/student/standalone/quizzes")}
                            sx={{ mt: 2 }}
                        >
                            Back to Quizzes
                        </Button>
                    </CardContent>
                </Card>
            </Container>
        );
    }

    // Check if attempts exist
    const hasAttempts = attemptsInfo && attemptsInfo.count > 0;
    const isMaxAttempts = hasAttempts && !attemptsInfo.canAttempt && attemptsInfo.count >= quiz?.maxAttempts;
    const hasPassed = hasAttempts && attemptsInfo.hasPassed;

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Button
                variant="text"
                startIcon={<ArrowBack />}
                onClick={() => navigate("/student/standalone/quizzes")}
                sx={{ mb: 3 }}
            >
                Back to Quizzes
            </Button>

            <Card
                elevation={0}
                sx={{
                    borderRadius: 3,
                    border: 1,
                    borderColor: hasPassed ? "success.light" : isMaxAttempts ? "error.light" : "divider",
                    overflow: "hidden",
                }}
            >
                {/* Quiz Header */}
                <Box
                    sx={{
                        p: 3,
                        bgcolor: alpha(theme.palette.primary.main, 0.04),
                        borderBottom: 1,
                        borderColor: "divider",
                    }}
                >
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                        <Avatar
                            sx={{
                                width: 48,
                                height: 48,
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                            }}
                        >
                            <Quiz sx={{ color: "primary.main" }} />
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                            <Typography variant="h6" fontWeight="700">
                                {quiz?.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {quiz?.description || "No description available"}
                            </Typography>
                            <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
                                {quiz?.difficulty && (
                                    <Chip
                                        label={getDifficultyLabel(quiz.difficulty)}
                                        size="small"
                                        color={getDifficultyColor(quiz.difficulty)}
                                    />
                                )}
                                {quiz?.category && (
                                    <Chip label={quiz.category} size="small" variant="outlined" />
                                )}
                                {quiz?.totalMarks && (
                                    <Chip
                                        icon={<TrendingUp sx={{ fontSize: 14 }} />}
                                        label={`${quiz.totalMarks} marks`}
                                        size="small"
                                        variant="outlined"
                                    />
                                )}
                                {quiz?.timeLimit > 0 && (
                                    <Chip
                                        icon={<AccessTime sx={{ fontSize: 14 }} />}
                                        label={`${quiz.timeLimit} min`}
                                        size="small"
                                        variant="outlined"
                                    />
                                )}
                                {attemptsInfo && (
                                    <Chip
                                        label={`${attemptsInfo.count}/${quiz?.maxAttempts || 3} attempts`}
                                        size="small"
                                        color={attemptsInfo.count >= quiz?.maxAttempts ? "error" : "info"}
                                        variant="outlined"
                                    />
                                )}
                                {hasPassed && (
                                    <Chip
                                        icon={<CheckCircle sx={{ fontSize: 14 }} />}
                                        label="Passed ✅"
                                        color="success"
                                        size="small"
                                    />
                                )}
                            </Stack>
                        </Box>
                    </Stack>
                </Box>

                <CardContent sx={{ p: 4 }}>
                    {/* If attempts exist and cannot attempt more */}
                    {hasAttempts && !attemptsInfo.canAttempt ? (
                        <Box sx={{ textAlign: "center", mb: 3 }}>
                            <Avatar
                                sx={{
                                    width: 64,
                                    height: 64,
                                    bgcolor: hasPassed
                                        ? alpha(theme.palette.success.main, 0.1)
                                        : alpha(theme.palette.error.main, 0.1),
                                    mx: "auto",
                                    mb: 2,
                                }}
                            >
                                {hasPassed ? (
                                    <CheckCircle sx={{ fontSize: 32, color: "success.main" }} />
                                ) : (
                                    <Cancel sx={{ fontSize: 32, color: "error.main" }} />
                                )}
                            </Avatar>
                            <Typography variant="h5" fontWeight="700" gutterBottom>
                                {hasPassed ? "🎉 Quiz Already Passed!" : "⚠️ Maximum Attempts Reached"}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                {hasPassed
                                    ? `You successfully passed this quiz with ${attemptsInfo.lastAttempt?.percentage || 0}%`
                                    : `You have used all ${quiz?.maxAttempts || 3} attempts.`}
                            </Typography>
                            <Button
                                variant="contained"
                                color={hasPassed ? "success" : "primary"}
                                onClick={handleViewHistory}
                                startIcon={<History />}
                                sx={{ height: 48 }}
                            >
                                View All Attempts ({attemptsInfo.count})
                            </Button>
                        </Box>
                    ) : (
                        // Normal Access Code Entry
                        <>
                            <Box sx={{ textAlign: "center", mb: 3 }}>
                                <Avatar
                                    sx={{
                                        width: 64,
                                        height: 64,
                                        bgcolor: alpha(theme.palette.warning.main, 0.1),
                                        mx: "auto",
                                        mb: 2,
                                    }}
                                >
                                    <Lock sx={{ fontSize: 32, color: "warning.main" }} />
                                </Avatar>
                                <Typography variant="h5" fontWeight="700" gutterBottom>
                                    Enter Access Code
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    This quiz is protected. Enter the access code provided by your instructor.
                                </Typography>
                                {hasAttempts && (
                                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
                                        You have {quiz?.maxAttempts - attemptsInfo.count} attempt(s) remaining
                                    </Typography>
                                )}
                            </Box>

                            {error && (
                                <Alert
                                    severity="error"
                                    sx={{ mb: 2 }}
                                    onClose={() => setError("")}
                                    icon={<Info />}
                                >
                                    {error}
                                </Alert>
                            )}

                            <TextField
                                fullWidth
                                label="Access Code"
                                value={accessCode}
                                onChange={(e) => setAccessCode(e.target.value.toUpperCase().replace(/\s/g, ''))}
                                placeholder="Enter 8-digit code"
                                disabled={loading}
                                sx={{ mb: 2 }}
                                InputProps={{
                                    sx: {
                                        textTransform: "uppercase",
                                        letterSpacing: 2,
                                        fontFamily: "monospace",
                                        fontSize: "1.2rem",
                                    },
                                    endAdornment: (
                                        <Button
                                            size="small"
                                            onClick={handlePasteCode}
                                            disabled={loading}
                                            sx={{ mr: 0.5 }}
                                        >
                                            Paste
                                        </Button>
                                    ),
                                }}
                                onKeyPress={(e) => {
                                    if (e.key === "Enter") {
                                        handleVerify();
                                    }
                                }}
                                helperText={
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <span>Enter the code exactly as provided (case insensitive)</span>
                                        {accessCode.length > 0 && (
                                            <Chip
                                                label={`${accessCode.length}/8`}
                                                size="small"
                                                color={accessCode.length === 8 ? "success" : "default"}
                                            />
                                        )}
                                    </Stack>
                                }
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                onClick={handleVerify}
                                disabled={loading || !accessCode.trim() || accessCode.trim().length !== 8}
                                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Verified />}
                                sx={{ height: 48, borderRadius: 2 }}
                            >
                                {loading ? "Verifying..." : "Verify & Access Quiz"}
                            </Button>

                            <Divider sx={{ my: 3 }}>
                                <Chip label="Need Help?" size="small" variant="outlined" />
                            </Divider>

                            <Box sx={{ textAlign: "center" }}>
                                <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                                    Don't have an access code?
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Contact your instructor to get one.
                                </Typography>
                            </Box>
                        </>
                    )}

                    {/* View History Link */}
                    {hasAttempts && (
                        <Box sx={{ textAlign: "center", mt: 2 }}>
                            <Button
                                variant="text"
                                size="small"
                                onClick={handleViewHistory}
                                startIcon={<History />}
                                sx={{ color: "text.secondary" }}
                            >
                                View All Attempts ({attemptsInfo.count})
                            </Button>
                        </Box>
                    )}
                </CardContent>
            </Card>


        </Container>
    );
};

export default QuizAccessCode;