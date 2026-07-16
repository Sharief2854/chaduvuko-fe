// pages/trainer/StandaloneQuizDashboard.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Typography,
    Paper,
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
    TextField,
    InputAdornment,
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
    Switch,
    Tooltip,
    Pagination,
    Snackbar,
} from "@mui/material";
import {
    Add,
    Search,
    Edit,
    Delete,
    Visibility,
    QrCode,
    CheckCircle,
    Cancel,
    FileCopy,
    Refresh,
    Publish,
    Unpublished,
    Analytics as AnalyticsIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import API from "../../../api/API";
import PublishSettingsDialog from "../../../components/PublishSettingsDialog";

const StandaloneQuizDashboard = () => {
    const navigate = useNavigate();
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedQuiz, setSelectedQuiz] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
    const [accessCodeDialog, setAccessCodeDialog] = useState({ open: false, code: "", title: "" });
    const [publishDialogOpen, setPublishDialogOpen] = useState(false);
    const [selectedQuizForPublish, setSelectedQuizForPublish] = useState(null);

    useEffect(() => {
        fetchQuizzes();
    }, [page, search]);

    const fetchQuizzes = async () => {
        try {
            setLoading(true);
            const response = await API.get("/trainer/standalone/quizzes", {
                params: { page, limit: 10, search },
            });
            if (response.data.success) {
                setQuizzes(response.data.data.quizzes);
                setTotalPages(response.data.data.totalPages);
            }
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to fetch quizzes", "error");
        } finally {
            setLoading(false);
        }
    };

    const showSnackbar = (message, severity = "success") => {
        setSnackbar({ open: true, message, severity });
    };

    const handleDelete = async () => {
        try {
            await API.delete(`/trainer/standalone/quizzes/${selectedQuiz._id}`);
            showSnackbar("Quiz deleted successfully");
            fetchQuizzes();
            setDeleteDialogOpen(false);
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to delete quiz", "error");
        }
    };

    const handlePublishToggle = async (quiz) => {
        try {
            const response = await API.put(
                `/trainer/standalone/quizzes/${quiz._id}/publish`,
                { isPublished: !quiz.isPublished }
            );

            if (response.data.success) {
                const isPublished = !quiz.isPublished;
                let message = isPublished
                    ? "✅ Quiz published successfully!"
                    : "❌ Quiz unpublished successfully";

                showSnackbar(message, "success");

                fetchQuizzes();
            }
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to update publish status", "error");
        }
    };

    const handlePublishSubmit = async (settings) => {
        await API.put(`/trainer/standalone/quizzes/${selectedQuizForPublish._id}`, {
            isCodeRequired: settings.isCodeRequired,
            accessCode: settings.accessCode,
            batches: settings.batches,
        });

        if (!selectedQuizForPublish.isPublished) {
            const response = await API.put(
                `/trainer/standalone/quizzes/${selectedQuizForPublish._id}/publish`,
                { isPublished: true }
            );

            if (response.data.success) {
                showSnackbar("✅ Quiz published successfully!", "success");
            }
        } else {
            showSnackbar("✅ Quiz access settings updated successfully!", "success");
        }

        fetchQuizzes();
    };

    const handleCopyAccessCode = (code) => {
        navigator.clipboard.writeText(code);
        showSnackbar("Access code copied to clipboard");
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Box>
                    <Typography variant="h4" fontWeight="bold">
                        Standalone Quizzes
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Create and manage quizzes independent of courses
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => navigate("create")}
                >
                    Create Quiz
                </Button>
            </Box>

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

            {/* Search & Filters */}
            <Paper sx={{ p: 2, mb: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <TextField
                        fullWidth
                        placeholder="Search quizzes by title or description..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <Button variant="outlined" startIcon={<Refresh />} onClick={fetchQuizzes} disabled={loading}>
                        Refresh
                    </Button>
                </Stack>
            </Paper>

            {/* Table */}
            <TableContainer component={Paper}>
                <Table>
                    <TableHead sx={{ bgcolor: "grey.50" }}>
                        <TableRow>
                            <TableCell>Title</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Difficulty</TableCell>
                            <TableCell align="center">Questions</TableCell>
                            <TableCell align="center">Attempts</TableCell>
                            <TableCell align="center">Status</TableCell>
                            <TableCell align="center">Access Code</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : quizzes.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                                    <Typography color="text.secondary">
                                        No quizzes found. Create your first standalone quiz!
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            quizzes.map((quiz) => (
                                <TableRow key={quiz._id} hover>
                                    <TableCell>
                                        <Typography fontWeight="500">{quiz.title}</Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {quiz.description?.substring(0, 50)}
                                            {quiz.description?.length > 50 && "..."}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        {quiz.category ? (
                                            <Chip label={quiz.category} size="small" variant="outlined" />
                                        ) : (
                                            <Typography variant="caption" color="text.secondary">
                                                -
                                            </Typography>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={quiz.difficulty}
                                            size="small"
                                            color={
                                                quiz.difficulty === "beginner"
                                                    ? "success"
                                                    : quiz.difficulty === "intermediate"
                                                        ? "warning"
                                                        : "error"
                                            }
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Chip label={quiz.questionCount || 0} size="small" />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Chip label={quiz.attemptCount || 0} size="small" variant="outlined" />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                                            <Switch
                                                checked={quiz.isPublished}
                                                onChange={() => {
                                                    if (quiz.isPublished) {
                                                        handlePublishToggle(quiz);
                                                    } else {
                                                        setSelectedQuizForPublish(quiz);
                                                        setPublishDialogOpen(true);
                                                    }
                                                }}
                                                color="success"
                                                size="small"
                                            />
                                            <Typography variant="caption" color="text.secondary">
                                                {quiz.isPublished ? "Published" : "Draft"}
                                            </Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell align="center">
                                        {quiz.isPublished && quiz.isCodeRequired && quiz.accessCode ? (
                                            <Tooltip title="Copy access code">
                                                <Chip
                                                    label={quiz.accessCode}
                                                    size="small"
                                                    color="primary"
                                                    variant="outlined"
                                                    onClick={() => handleCopyAccessCode(quiz.accessCode)}
                                                    icon={<FileCopy sx={{ fontSize: 14 }} />}
                                                    sx={{ cursor: "pointer" }}
                                                />
                                            </Tooltip>
                                        ) : quiz.isPublished && !quiz.isCodeRequired ? (
                                            <Chip
                                                label="No code"
                                                size="small"
                                                variant="outlined"
                                                color="default"
                                            />
                                        ) : (
                                            <Typography variant="caption" color="text.secondary">
                                                Not published
                                            </Typography>
                                        )}
                                    </TableCell>
                                    <TableCell align="right">
                                        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                                            {quiz.attemptCount > 0 && (
                                                <Tooltip title="View Analytics">
                                                    <IconButton
                                                        size="small"
                                                        color="success"
                                                        onClick={() => navigate(`${quiz._id}/analytics`)}
                                                    >
                                                        <AnalyticsIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            )}
                                            <Tooltip title="View Details">
                                                <IconButton
                                                    size="small"
                                                    color="info"
                                                    onClick={() => navigate(`${quiz._id}`)}
                                                >
                                                    <Visibility fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Edit">
                                                <IconButton
                                                    size="small"
                                                    color="primary"
                                                    onClick={() => navigate(`${quiz._id}/edit`)}
                                                >
                                                    <Edit fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Manage Access & Batches">
                                                <IconButton
                                                    size="small"
                                                    color="secondary"
                                                    onClick={() => {
                                                        setSelectedQuizForPublish(quiz);
                                                        setPublishDialogOpen(true);
                                                    }}
                                                    disabled={!quiz.isPublished}
                                                >
                                                    <QrCode fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Delete">
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => {
                                                        setSelectedQuiz(quiz);
                                                        setDeleteDialogOpen(true);
                                                    }}
                                                    disabled={quiz.isPublished}
                                                >
                                                    <Delete fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {totalPages > 1 && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={(e, value) => setPage(value)}
                        color="primary"
                    />
                </Box>
            )}

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth>
                <DialogTitle>Delete Quiz</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete "{selectedQuiz?.title}"? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button variant="contained" color="error" onClick={handleDelete}>
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            <PublishSettingsDialog
                open={publishDialogOpen}
                onClose={() => {
                    setPublishDialogOpen(false);
                    setSelectedQuizForPublish(null);
                }}
                onPublish={handlePublishSubmit}
                title={selectedQuizForPublish ? selectedQuizForPublish.title : ""}
                type="quiz"
                initialData={selectedQuizForPublish}
            />
        </Container>
    );
};

export default StandaloneQuizDashboard;