// pages/trainer/ManageQuestions.jsx
import {
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Stack,
    useTheme
} from "@mui/material";

import {
    Add as AddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Close,
    ArrowBack,
    CloudUpload,
    Search as SearchIcon,
    CheckCircle
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSnackbar } from "../../../../context/SnackbarContext";
import BulkQuestionUpload from "./BulkQuestionUpload";
import API from "../../../../api/API";

function ManageQuestions() {
    const navigate = useNavigate();
    const { quizId } = useParams();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { showSnackbar } = useSnackbar();

    const [questions, setQuestions] = useState([]);
    const [filteredQuestions, setFilteredQuestions] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [bulkUploadOpen, setBulkUploadOpen] = useState(false);

    useEffect(() => {
        getQuestions();
    }, [quizId]);

    useEffect(() => {
        const filtered = questions.filter((q) =>
            q.question.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredQuestions(filtered);
    }, [search, questions]);

    const getQuestions = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/topics/quiz/questions/quiz/${quizId}`);
            const fetched = response.data.questions || [];
            setQuestions(fetched);
            setFilteredQuestions(fetched);
        } catch (error) {
            showSnackbar("Failed to load quiz questions", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this question?")) return;

        try {
            await API.delete(`/trainer/topics/quiz/questions/${id}`);
            showSnackbar("Question deleted successfully", "success");
            getQuestions();
        } catch (error) {
            showSnackbar("Failed to delete question", "error");
        }
    };

    const handleBulkUploadSuccess = () => {
        showSnackbar("Questions uploaded successfully!", "success");
        getQuestions();
        setBulkUploadOpen(false);
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1400, margin: "0 auto" }}>
            
            {/* Header Bar */}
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
                            onClick={() => navigate(-1)}
                            sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700 }}
                        >
                            Back
                        </Button>

                        <Box>
                            <Typography variant="h4" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                Manage Quiz Question Bank
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {questions.length} Questions Configured for this Quiz
                            </Typography>
                        </Box>
                    </Stack>

                    <Stack direction="row" spacing={1.5}>
                        <Button
                            variant="outlined"
                            startIcon={<CloudUpload />}
                            onClick={() => setBulkUploadOpen(true)}
                            sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700 }}
                        >
                            Bulk Import
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => navigate(`/trainer/dashboard/quizzes/${quizId}/questions/add`)}
                            sx={{ bgcolor: "#0056D2", borderRadius: 2.5, textTransform: "none", fontWeight: 800, px: 3 }}
                        >
                            Add Question
                        </Button>
                    </Stack>
                </Stack>
            </Paper>

            {/* Search */}
            <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search question text..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: <SearchIcon sx={{ mr: 1, color: "text.secondary" }} />,
                        }}
                    />
                </CardContent>
            </Card>

            {/* Table */}
            <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 3.5, border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`, overflow: "hidden" }}>
                <Table>
                    <TableHead sx={{ bgcolor: isDark ? "#0F172A" : "#F8FAFC" }}>
                        <TableRow>
                            <TableCell width={60}>Order</TableCell>
                            <TableCell>Question & Explanation</TableCell>
                            <TableCell>Correct Option</TableCell>
                            <TableCell align="center" width={80}>Marks</TableCell>
                            <TableCell>Multiple Choice Options</TableCell>
                            <TableCell align="center" width={120}>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                                    <CircularProgress size={36} />
                                    <Typography variant="body2" color="text.secondary" mt={1}>
                                        Loading question bank...
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : filteredQuestions.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                                    <Typography variant="body1" color="text.secondary">
                                        {search ? "No questions match your search" : "No questions added to this quiz yet"}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredQuestions.map((q) => (
                                <TableRow key={q._id} hover>
                                    <TableCell>
                                        <Chip label={`#${q.order}`} size="small" color="primary" variant="outlined" sx={{ fontWeight: 800 }} />
                                    </TableCell>
                                    <TableCell>
                                        <Typography fontWeight="800" sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                            {q.question}
                                        </Typography>
                                        {q.explanation && (
                                            <Typography variant="caption" color="text.secondary" display="block">
                                                💡 Explanation: {q.explanation}
                                            </Typography>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            icon={<CheckCircle sx={{ fontSize: 14 }} />}
                                            label={`Option ${String.fromCharCode(65 + q.correctAnswer)}: ${q.options[q.correctAnswer] || ""}`}
                                            color="success"
                                            size="small"
                                            sx={{ fontWeight: 800 }}
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Typography variant="body2" fontWeight={800} color="primary.main">
                                            {q.marks || 1} pt
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Stack spacing={0.5}>
                                            {q.options.map((opt, idx) => (
                                                <Typography key={idx} variant="caption" sx={{ color: idx === q.correctAnswer ? "success.main" : "text.secondary", fontWeight: idx === q.correctAnswer ? 800 : 500 }}>
                                                    <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                                                </Typography>
                                            ))}
                                        </Stack>
                                    </TableCell>
                                    <TableCell align="center">
                                        <Stack direction="row" spacing={0.5} justifyContent="center">
                                            <IconButton
                                                color="primary"
                                                size="small"
                                                onClick={() => navigate(`/trainer/dashboard/quizzes/${quizId}/questions/edit/${q._id}`)}
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                            <IconButton
                                                color="error"
                                                size="small"
                                                onClick={() => handleDelete(q._id)}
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

            {/* Bulk Upload Dialog */}
            <Dialog
                open={bulkUploadOpen}
                onClose={() => setBulkUploadOpen(false)}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: 3.5, maxHeight: "90vh" },
                }}
            >
                <DialogTitle sx={{ fontWeight: 800, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    Bulk Import Questions
                    <IconButton onClick={() => setBulkUploadOpen(false)} size="small">
                        <Close />
                    </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                    <BulkQuestionUpload
                        quizId={quizId}
                        onUploadComplete={handleBulkUploadSuccess}
                        onClose={() => setBulkUploadOpen(false)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setBulkUploadOpen(false)} sx={{ fontWeight: 700 }}>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default ManageQuestions;