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
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import QuizIcon from "@mui/icons-material/Quiz";

import { useEffect, useState } from "react";
import {
    useNavigate,
    useParams,
} from "react-router-dom";

import API from "../../../api/API";

function ManageQuizzes() {
    const navigate = useNavigate();

    const { courseId, topicId } =
        useParams();

    const [quizzes, setQuizzes] =
        useState([]);

    const [filteredQuizzes, setFilteredQuizzes] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    useEffect(() => {
        getQuizzes();
    }, []);

    useEffect(() => {
        const filtered =
            quizzes.filter((quiz) =>
                quiz.title
                    .toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )
            );

        setFilteredQuizzes(filtered);
    }, [search, quizzes]);

    const getQuizzes =
        async () => {
            try {
                setLoading(true);

                const response =
                    await API.get(
                        `/trainer/topics/quiz/topic/${topicId}`
                    );

                setQuizzes(
                    response.data.quizzes
                );

                setFilteredQuizzes(
                    response.data.quizzes
                );
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

    const handleDelete =
        async (id) => {
            const confirmDelete =
                window.confirm(
                    "Delete this quiz?"
                );

            if (!confirmDelete)
                return;

            try {
                await API.delete(
                    `/trainer/topics/quiz/${id}`
                );

                getQuizzes();
            } catch (error) {
                console.log(error);
            }
        };

    const handlePublish =
        async (
            id,
            currentStatus
        ) => {
            try {
                await API.put(
                    `/trainer/topics/quiz/${id}`,
                    {
                        isPublished:
                            !currentStatus,
                    }
                );

                getQuizzes();
            } catch (error) {
                console.log(error);
            }
        };

    return (
        <Box>
            {/* Header */}

            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
            >
                <Typography
                    variant="h4"
                    fontWeight="bold"
                >
                    Manage Quizzes
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<QuizIcon />}
                    onClick={() =>
                        navigate(
                            `/trainer/dashboard/courses/topic/${courseId}/${topicId}/quizzes/add`
                        )
                    }
                >
                    Add Quiz
                </Button>
            </Box>

            {/* Search */}

            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <TextField
                        fullWidth
                        label="Search Quiz"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />
                </CardContent>
            </Card>

            {/* Table */}

            <TableContainer
                component={Paper}
            >
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                Order
                            </TableCell>

                            <TableCell>
                                Title
                            </TableCell>

                            <TableCell>
                                Passing Marks
                            </TableCell>

                            <TableCell>
                                Total Marks
                            </TableCell>

                            <TableCell>
                                Time
                            </TableCell>

                            <TableCell>
                                Mandatory
                            </TableCell>

                            <TableCell>
                                Published
                            </TableCell>

                            <TableCell>
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell
                                    colSpan={
                                        8
                                    }
                                    align="center"
                                >
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : filteredQuizzes.length ===
                            0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={
                                        8
                                    }
                                    align="center"
                                >
                                    No Quizzes
                                    Found
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredQuizzes.map(
                                (
                                    quiz
                                ) => (
                                    <TableRow
                                        key={
                                            quiz._id
                                        }
                                    >
                                        <TableCell>
                                            {
                                                quiz.order
                                            }
                                        </TableCell>

                                        <TableCell>
                                            <Typography fontWeight="bold">
                                                {
                                                    quiz.title
                                                }
                                            </Typography>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                {
                                                    quiz.description
                                                }
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            {
                                                quiz.passingMarks
                                            }
                                        </TableCell>

                                        <TableCell>
                                            {
                                                quiz.totalMarks
                                            }
                                        </TableCell>

                                        <TableCell>
                                            {quiz.timeLimit >
                                                0
                                                ? `${quiz.timeLimit} min`
                                                : "No Limit"}
                                        </TableCell>

                                        <TableCell>
                                            <Chip
                                                size="small"
                                                color={
                                                    quiz.isMandatory
                                                        ? "primary"
                                                        : "default"
                                                }
                                                label={
                                                    quiz.isMandatory
                                                        ? "Yes"
                                                        : "No"
                                                }
                                            />
                                        </TableCell>

                                        <TableCell>
                                            <Switch
                                                checked={
                                                    quiz.isPublished
                                                }
                                                onChange={() =>
                                                    handlePublish(
                                                        quiz._id,
                                                        quiz.isPublished
                                                    )
                                                }
                                            />
                                        </TableCell>

                                        <TableCell>
                                            <Button
                                                size="small"
                                                variant="contained"
                                                sx={{
                                                    mr: 1,
                                                    mb: 1,
                                                }}
                                                onClick={() =>
                                                    navigate(
                                                        `/trainer/dashboard/quizzes/${quiz._id}/questions`
                                                    )
                                                }
                                            >
                                                Questions
                                            </Button>

                                            <IconButton
                                                color="primary"
                                                onClick={() =>
                                                    navigate(
                                                        `/trainer/dashboard/courses/topic/${courseId}/${topicId}/quizzes/edit/${quiz._id}`
                                                    )
                                                }
                                            >
                                                <EditIcon />
                                            </IconButton>

                                            <IconButton
                                                color="error"
                                                onClick={() =>
                                                    handleDelete(
                                                        quiz._id
                                                    )
                                                }
                                            >
                                                <DeleteIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                )
                            )
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

export default ManageQuizzes;