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
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
// import FileExcel from "@mui/icons-material/FileExcel";
import Close from "@mui/icons-material/Close";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BulkQuestionUpload from "./BulkQuestionUpload";
import API from "../../../../api/API";

function ManageQuestions() {
    const navigate = useNavigate();
    const { quizId } = useParams();

    const [questions, setQuestions] = useState([]);
    const [filteredQuestions, setFilteredQuestions] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [bulkUploadOpen, setBulkUploadOpen] = useState(false);

    useEffect(() => {
        getQuestions();
    }, []);

    useEffect(() => {
        const filtered = questions.filter((question) =>
            question.question.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredQuestions(filtered);
    }, [search, questions]);

    const getQuestions = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/topics/quiz/questions/quiz/${quizId}`);
            setQuestions(response.data.questions);
            setFilteredQuestions(response.data.questions);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this question?");
        if (!confirmDelete) return;

        try {
            await API.delete(`/trainer/topics/quiz/questions/${id}`);
            getQuestions();
        } catch (error) {
            console.log(error);
        }
    };

    const handleBulkUploadSuccess = () => {
        getQuestions();
        setBulkUploadOpen(false);
    };

    return (
        <Box>
            {/* Header */}
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
                flexWrap="wrap"
                gap={1}
            >
                <Typography variant="h4" fontWeight="bold">
                    Manage Questions
                </Typography>

                <Box display="flex" gap={1}>
                    <Button
                        variant="outlined"
                        // startIcon={<FileExcel />}
                        onClick={() => setBulkUploadOpen(true)}
                    >
                        Bulk Upload
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() =>
                            navigate(`/trainer/dashboard/quizzes/${quizId}/questions/add`)
                        }
                    >
                        Add Question
                    </Button>
                </Box>
            </Box>

            {/* Search */}
            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <TextField
                        fullWidth
                        label="Search Question"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </CardContent>
            </Card>

            {/* Table */}
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Order</TableCell>
                            <TableCell>Question</TableCell>
                            <TableCell>Correct Answer</TableCell>
                            <TableCell>Marks</TableCell>
                            <TableCell>Options</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center">
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : filteredQuestions.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center">
                                    No Questions Found
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredQuestions.map((question) => (
                                <TableRow key={question._id}>
                                    <TableCell>{question.order}</TableCell>
                                    <TableCell>
                                        <Typography fontWeight="bold">
                                            {question.question}
                                        </Typography>
                                        {question.explanation && (
                                            <Typography variant="caption" color="text.secondary">
                                                {question.explanation}
                                            </Typography>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={question.options[question.correctAnswer]}
                                            color="success"
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell>{question.marks}</TableCell>
                                    <TableCell>
                                        <Box display="flex" flexDirection="column" gap={0.5}>
                                            {question.options.map((option, index) => (
                                                <Typography key={index} variant="body2">
                                                    <strong>
                                                        {String.fromCharCode(65 + index)}.
                                                    </strong>{" "}
                                                    {option}
                                                </Typography>
                                            ))}
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <IconButton
                                            color="primary"
                                            onClick={() =>
                                                navigate(
                                                    `/trainer/dashboard/quizzes/${quizId}/questions/edit/${question._id}`
                                                )
                                            }
                                        >
                                            <EditIcon />
                                        </IconButton>
                                        <IconButton
                                            color="error"
                                            onClick={() => handleDelete(question._id)}
                                        >
                                            <DeleteIcon />
                                        </IconButton>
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
                    sx: { borderRadius: 2, maxHeight: "90vh" },
                }}
            >
                <DialogTitle>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Typography variant="h6" fontWeight="600">
                            Bulk Upload Questions
                        </Typography>
                        <IconButton onClick={() => setBulkUploadOpen(false)} size="small">
                            <Close />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent dividers>
                    <BulkQuestionUpload
                        quizId={quizId}
                        onUploadComplete={handleBulkUploadSuccess}
                        onClose={() => setBulkUploadOpen(false)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setBulkUploadOpen(false)}>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default ManageQuestions;