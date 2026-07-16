// pages/trainer/ManageQuizQuestions.jsx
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
    IconButton,
    Chip,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Stack,
    Alert,
    Tooltip,
} from "@mui/material";
import {
    Add,
    Edit,
    Delete,
    ArrowBack,
    Upload,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import BulkQuestionUpload from "./BulkQuestionUpload";
import API from "../../../api/API";
const ManageQuizQuestions = () => {
    const navigate = useNavigate();
    const { quizId } = useParams();
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [quiz, setQuiz] = useState(null);
    const [error, setError] = useState("");
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedQuestion, setSelectedQuestion] = useState(null);
    const [bulkUploadOpen, setBulkUploadOpen] = useState(false);

    useEffect(() => {
        fetchQuizAndQuestions();
    }, [quizId]);

    const fetchQuizAndQuestions = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/standalone/quizzes/${quizId}`);
            if (response.data.success) {
                setQuiz(response.data.data.quiz);
                setQuestions(response.data.data.questions || []);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch data");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteQuestion = async () => {
        try {
            await API.delete(`/trainer/standalone/questions/${selectedQuestion._id}`);
            setQuestions(questions.filter((q) => q._id !== selectedQuestion._id));
            setDeleteDialogOpen(false);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to delete question");
        }
    };

    const handleBulkUploadSuccess = () => {
        fetchQuizAndQuestions();
        setBulkUploadOpen(false);
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ display: "flex", alignItems: "center", mb: 3, flexWrap: "wrap", gap: 2 }}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(-1)}
                    sx={{ mr: { xs: 0, sm: 2 } }}
                >
                    Back
                </Button>
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" fontWeight="bold">
                        Manage Questions
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {quiz?.title} • {questions.length} questions
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<Upload />}
                        onClick={() => setBulkUploadOpen(true)}
                    >
                        Bulk Upload
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() =>
                            navigate(`questions/add`)
                        }
                    >
                        Add Question
                    </Button>
                </Stack>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
                    {error}
                </Alert>
            )}

            {/* Questions Table */}
            <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: "grey.50" }}>
                        <TableRow>
                            <TableCell width={50}>#</TableCell>
                            <TableCell>Question</TableCell>
                            <TableCell>Options</TableCell>
                            <TableCell align="center">Correct Answer</TableCell>
                            <TableCell align="center">Marks</TableCell>
                            <TableCell align="right" width={150}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {questions.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                                    <Typography color="text.secondary">
                                        No questions added yet. Add your first question!
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            questions.map((question, index) => (
                                <TableRow key={question._id} hover>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>
                                        <Typography variant="body2" fontWeight="500">
                                            {question.question}
                                        </Typography>
                                        {question.explanation && (
                                            <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                                                Explanation: {question.explanation}
                                            </Typography>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Stack spacing={0.5}>
                                            {question.options.map((option, i) => (
                                                <Typography key={i} variant="caption">
                                                    {String.fromCharCode(65 + i)}. {option}
                                                </Typography>
                                            ))}
                                        </Stack>
                                    </TableCell>
                                    <TableCell align="center">
                                        <Chip
                                            label={String.fromCharCode(65 + question.correctAnswer)}
                                            color="success"
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Chip label={question.marks} size="small" variant="outlined" />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                                            <Tooltip title="Edit Question">
                                                <IconButton
                                                    size="small"
                                                    color="primary"
                                                    onClick={() =>
                                                        navigate(
                                                            `questions/${question._id}/edit`
                                                        )
                                                    }
                                                >
                                                    <Edit fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Delete Question">
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => {
                                                        setSelectedQuestion(question);
                                                        setDeleteDialogOpen(true);
                                                    }}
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

            {/* Footer Stats */}
            {questions.length > 0 && (
                <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography variant="caption" color="text.secondary">
                        Total Questions: {questions.length}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Total Marks: {questions.reduce((sum, q) => sum + (q.marks || 1), 0)}
                    </Typography>
                </Box>
            )}

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth>
                <DialogTitle>Delete Question</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this question? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button variant="contained" color="error" onClick={handleDeleteQuestion}>
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Bulk Upload Dialog */}
            <Dialog
                open={bulkUploadOpen}
                onClose={() => setBulkUploadOpen(false)}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: 2, maxHeight: "90vh" },
                }}
            >
                <DialogTitle>
                    <Typography variant="h6" fontWeight="600">
                        Bulk Upload Questions
                    </Typography>
                </DialogTitle>
                <DialogContent dividers>
                    <BulkQuestionUpload
                        quizId={quizId}
                        onUploadComplete={handleBulkUploadSuccess}
                        onClose={() => setBulkUploadOpen(false)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setBulkUploadOpen(false)}>Close</Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default ManageQuizQuestions;