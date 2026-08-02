import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    IconButton,
    Paper,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
    Stack,
    Tooltip,
    useTheme,
    alpha
} from "@mui/material";

import {
    Edit as EditIcon,
    Delete as DeleteIcon,
    Quiz as QuizIcon,
    ArrowBack,
    Add,
    Search as SearchIcon,
    Timer,
    AssignmentTurnedIn,
    CheckCircle,
    Cancel
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSnackbar } from "../../../context/SnackbarContext";
import API from "../../../api/API";

function ManageQuizzes() {
    const navigate = useNavigate();
    const { courseId, topicId } = useParams();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { showSnackbar } = useSnackbar();

    const [quizzes, setQuizzes] = useState([]);
    const [filteredQuizzes, setFilteredQuizzes] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        getQuizzes();
    }, [topicId]);

    useEffect(() => {
        const filtered = quizzes.filter((quiz) =>
            quiz.title.toLowerCase().includes(search.toLowerCase()) ||
            (quiz.description && quiz.description.toLowerCase().includes(search.toLowerCase()))
        );
        setFilteredQuizzes(filtered);
    }, [search, quizzes]);

    const getQuizzes = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/topics/quiz/topic/${topicId}`);
            const fetched = response.data.quizzes || [];
            setQuizzes(fetched);
            setFilteredQuizzes(fetched);
        } catch (error) {
            showSnackbar("Failed to load topic quizzes", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this quiz?")) return;

        try {
            await API.delete(`/trainer/topics/quiz/${id}`);
            showSnackbar("Quiz deleted successfully", "success");
            getQuizzes();
        } catch (error) {
            showSnackbar("Failed to delete quiz", "error");
        }
    };

    const handlePublish = async (id, currentStatus) => {
        try {
            await API.put(`/trainer/topics/quiz/${id}`, {
                isPublished: !currentStatus,
            });
            showSnackbar(`Quiz ${!currentStatus ? "Published" : "Unpublished"}!`, "success");
            getQuizzes();
        } catch (error) {
            showSnackbar("Failed to change quiz status", "error");
        }
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1400, margin: "0 auto" }}>
            
            {/* Header */}
            <Paper elevation={0} sx={{
                p: { xs: 2.5, md: 3.5 },
                borderRadius: 4,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                mb: 3,
                boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
            }}>
                <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Button
                            variant="outlined"
                            startIcon={<ArrowBack />}
                            onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}/${topicId}/hub/quizzes`)}
                            sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700 }}
                        >
                            Back to Topic Hub
                        </Button>

                        <Box>
                            <Typography variant="h4" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                Manage Topic Quizzes
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Configure benchmark assessments and question banks for this topic
                            </Typography>
                        </Box>
                    </Stack>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}/${topicId}/quizzes/add`)}
                        sx={{ bgcolor: "#0056D2", borderRadius: 2.5, textTransform: "none", fontWeight: 800, px: 3, py: 1.2 }}
                    >
                        Add Quiz
                    </Button>
                </Stack>
            </Paper>

            {/* Search Bar */}
            <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search quizzes by title or description..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: <SearchIcon sx={{ mr: 1, color: "text.secondary" }} />,
                        }}
                    />
                </CardContent>
            </Card>

            {/* Quizzes Table */}
            <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 3.5, border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`, overflow: "hidden" }}>
                <Table>
                    <TableHead sx={{ bgcolor: isDark ? "#0F172A" : "#F8FAFC" }}>
                        <TableRow>
                            <TableCell width={70}>Order</TableCell>
                            <TableCell>Quiz Details</TableCell>
                            <TableCell align="center">Passing Benchmark</TableCell>
                            <TableCell align="center">Time Limit</TableCell>
                            <TableCell align="center">Mandatory</TableCell>
                            <TableCell align="center">Published</TableCell>
                            <TableCell align="center" width={220}>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                                    <CircularProgress size={36} />
                                    <Typography variant="body2" color="text.secondary" mt={1}>
                                        Loading quizzes...
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : filteredQuizzes.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                                    <Typography variant="body1" color="text.secondary">
                                        {search ? "No quizzes match your search criteria" : "No quizzes created for this topic yet"}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredQuizzes.map((quiz) => (
                                <TableRow key={quiz._id} hover>
                                    <TableCell>
                                        <Chip label={`#${quiz.order}`} size="small" color="primary" variant="outlined" sx={{ fontWeight: 800 }} />
                                    </TableCell>

                                    <TableCell>
                                        <Typography fontWeight="800" sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                            {quiz.title}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary" display="block">
                                            {quiz.description || "No description provided."}
                                        </Typography>
                                    </TableCell>

                                    <TableCell align="center">
                                        <Chip label={`${quiz.passingMarks || 70}%`} color="primary" size="small" sx={{ fontWeight: 800 }} />
                                    </TableCell>

                                    <TableCell align="center">
                                        <Typography variant="body2" fontWeight={700}>
                                            {quiz.timeLimit > 0 ? `${quiz.timeLimit} mins` : "No Limit"}
                                        </Typography>
                                    </TableCell>

                                    <TableCell align="center">
                                        <Chip
                                            size="small"
                                            color={quiz.isMandatory ? "warning" : "default"}
                                            label={quiz.isMandatory ? "Required" : "Optional"}
                                            sx={{ fontWeight: 800 }}
                                        />
                                    </TableCell>

                                    <TableCell align="center">
                                        <Switch
                                            checked={quiz.isPublished}
                                            onChange={() => handlePublish(quiz._id, quiz.isPublished)}
                                            color="success"
                                        />
                                    </TableCell>

                                    <TableCell align="center">
                                        <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
                                            <Button
                                                size="small"
                                                variant="contained"
                                                onClick={() => navigate(`/trainer/dashboard/quizzes/${quiz._id}/questions`)}
                                                sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2, fontSize: "0.78rem" }}
                                            >
                                                Questions ({quiz.totalQuestions || 0})
                                            </Button>

                                            <IconButton
                                                color="primary"
                                                size="small"
                                                onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}/${topicId}/quizzes/edit/${quiz._id}`)}
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>

                                            <IconButton
                                                color="error"
                                                size="small"
                                                onClick={() => handleDelete(quiz._id)}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

export default ManageQuizzes;