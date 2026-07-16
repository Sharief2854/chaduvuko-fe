// pages/trainer/ManageQuizAccess.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    Button,
    TextField,
    Alert,
    CircularProgress,
    Stack,
    Card,
    CardContent,
    Divider,
    IconButton,
    Tooltip,
    useTheme,
    alpha,
    Snackbar,
    Chip,
} from "@mui/material";
import {
    ArrowBack,
    QrCode,
    ContentCopy,
    Refresh,
    Delete,
    CheckCircle,
    Lock,
    LockOpen,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../api/API";

const ManageQuizAccess = () => {
    const navigate = useNavigate();
    const { quizId } = useParams();
    const theme = useTheme();

    const [loading, setLoading] = useState(true);
    const [quiz, setQuiz] = useState(null);
    const [accessCode, setAccessCode] = useState(null);
    const [isCodeRequired, setIsCodeRequired] = useState(false);
    const [generating, setGenerating] = useState(false);
    const [error, setError] = useState("");
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    useEffect(() => {
        fetchQuizDetails();
    }, [quizId]);

    const fetchQuizDetails = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/standalone/quizzes/${quizId}`);
            if (response.data.success) {
                const quizData = response.data.data.quiz;
                setQuiz(quizData);
                setAccessCode(quizData.accessCode || null);
                setIsCodeRequired(quizData.isCodeRequired || false);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch quiz details");
        } finally {
            setLoading(false);
        }
    };

    const handleGenerateCode = async () => {
        try {
            setGenerating(true);
            setError("");
            const response = await API.post(`/trainer/standalone/quizzes/${quizId}/access-code`);

            if (response.data.success) {
                setAccessCode(response.data.data.accessCode);
                setIsCodeRequired(true);
                showSnackbar("Access code generated successfully!", "success");
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to generate access code");
        } finally {
            setGenerating(false);
        }
    };

    const handleDisableCode = async () => {
        try {
            const confirm = window.confirm(
                "Disabling access code will remove access for all students. Continue?"
            );
            if (!confirm) return;

            await API.delete(`/trainer/standalone/quizzes/${quizId}/access-code`);
            setAccessCode(null);
            setIsCodeRequired(false);
            showSnackbar("Access code disabled successfully", "success");
        } catch (error) {
            setError(error.response?.data?.message || "Failed to disable access code");
        }
    };

    const handleCopyCode = () => {
        if (accessCode) {
            navigator.clipboard.writeText(accessCode);
            showSnackbar("Access code copied to clipboard");
        }
    };

    const showSnackbar = (message, severity = "success") => {
        setSnackbar({ open: true, message, severity });
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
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
                        Access Code Management
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {quiz?.title}
                    </Typography>
                </Box>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
                    {error}
                </Alert>
            )}

            {/* Status Card */}
            <Paper sx={{ p: 3, mb: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                        sx={{
                            p: 1,
                            borderRadius: 2,
                            bgcolor: isCodeRequired && accessCode
                                ? alpha(theme.palette.success.main, 0.1)
                                : alpha(theme.palette.grey[500], 0.1),
                        }}
                    >
                        {isCodeRequired && accessCode ? (
                            <Lock sx={{ color: "success.main" }} />
                        ) : (
                            <LockOpen sx={{ color: "text.secondary" }} />
                        )}
                    </Box>
                    <Box>
                        <Typography variant="subtitle1" fontWeight="600">
                            {isCodeRequired && accessCode ? "Access Code Active" : "Access Code Disabled"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {isCodeRequired && accessCode
                                ? "Students need this code to access the quiz"
                                : "No access code required or code not generated"}
                        </Typography>
                    </Box>
                </Stack>
            </Paper>

            {/* Access Code Display */}
            <Card
                elevation={0}
                sx={{
                    mb: 3,
                    border: 2,
                    borderColor: isCodeRequired && accessCode ? "success.light" : "divider",
                    borderRadius: 2,
                }}
            >
                <CardContent sx={{ p: 4, textAlign: "center" }}>
                    {isCodeRequired && accessCode ? (
                        <>
                            <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: 1 }}>
                                Access Code
                            </Typography>
                            <Typography
                                variant="h2"
                                fontWeight="700"
                                sx={{
                                    letterSpacing: 10,
                                    fontFamily: "monospace",
                                    color: "primary.main",
                                    my: 2,
                                }}
                            >
                                {accessCode}
                            </Typography>
                            <Stack direction="row" spacing={1} justifyContent="center">
                                <Tooltip title="Copy Code">
                                    <IconButton
                                        onClick={handleCopyCode}
                                        color="primary"
                                        sx={{
                                            bgcolor: alpha(theme.palette.primary.main, 0.08),
                                            "&:hover": {
                                                bgcolor: alpha(theme.palette.primary.main, 0.15),
                                            },
                                        }}
                                    >
                                        <ContentCopy />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Regenerate Code">
                                    <IconButton
                                        onClick={handleGenerateCode}
                                        disabled={generating}
                                        sx={{
                                            bgcolor: alpha(theme.palette.warning.main, 0.08),
                                            "&:hover": {
                                                bgcolor: alpha(theme.palette.warning.main, 0.15),
                                            },
                                        }}
                                    >
                                        <Refresh />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Disable Access Code">
                                    <IconButton
                                        onClick={handleDisableCode}
                                        sx={{
                                            bgcolor: alpha(theme.palette.error.main, 0.08),
                                            "&:hover": {
                                                bgcolor: alpha(theme.palette.error.main, 0.15),
                                            },
                                        }}
                                    >
                                        <Delete />
                                    </IconButton>
                                </Tooltip>
                            </Stack>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 2 }}>
                                This code is required for students to access the quiz
                            </Typography>
                        </>
                    ) : (
                        <>
                            <QrCode sx={{ fontSize: 64, color: "text.secondary", opacity: 0.3, mb: 2 }} />
                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                No Access Code Generated
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Generate a unique access code to restrict quiz access
                            </Typography>
                            <Button
                                variant="contained"
                                startIcon={<QrCode />}
                                onClick={handleGenerateCode}
                                disabled={generating}
                            >
                                {generating ? "Generating..." : "Generate Access Code"}
                            </Button>
                        </>
                    )}
                </CardContent>
            </Card>

            {/* Info Cards */}
            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                <Paper sx={{ p: 3, flex: 1 }}>
                    <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                        How it works:
                    </Typography>
                    <Box component="ul" sx={{ pl: 2, m: 0 }}>
                        <li>
                            <Typography variant="body2" color="text.secondary">
                                Students need the access code to attempt this quiz
                            </Typography>
                        </li>
                        <li>
                            <Typography variant="body2" color="text.secondary">
                                Each student can attempt the quiz {quiz?.maxAttempts || 3} times
                            </Typography>
                        </li>
                        <li>
                            <Typography variant="body2" color="text.secondary">
                                Access code can be regenerated anytime
                            </Typography>
                        </li>
                        <li>
                            <Typography variant="body2" color="text.secondary">
                                Disabling code will stop new attempts
                            </Typography>
                        </li>
                    </Box>
                </Paper>

                <Paper sx={{ p: 3, flex: 1 }}>
                    <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                        Quiz Statistics:
                    </Typography>
                    <Stack direction="row" spacing={3} sx={{ mt: 1 }}>
                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Total Attempts
                            </Typography>
                            <Typography variant="h6">{quiz?.totalAttempts || 0}</Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Average Score
                            </Typography>
                            <Typography variant="h6">{quiz?.averageScore || 0}%</Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" color="text.secondary">
                                Status
                            </Typography>
                            <Chip
                                label={quiz?.isPublished ? "Published" : "Draft"}
                                color={quiz?.isPublished ? "success" : "default"}
                                size="small"
                            />
                        </Box>
                    </Stack>
                </Paper>
            </Stack>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant="filled">
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default ManageQuizAccess;