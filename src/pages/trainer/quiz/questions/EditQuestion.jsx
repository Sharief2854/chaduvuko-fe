import {
    Box,
    Button,
    CircularProgress,
    MenuItem,
    Paper,
    TextField,
    Typography,
} from "@mui/material";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    useEffect,
    useState,
} from "react";
import API from "../../../../api/API";


function EditQuestion() {
    const navigate = useNavigate();

    const {
        quizId,
        questionId,
    } = useParams();

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({
            question: "",
            options: [
                "",
                "",
                "",
                "",
            ],
            correctAnswer: 0,
            explanation: "",
            marks: 1,
            order: 1,
        });

    useEffect(() => {
        getQuestion();
    }, []);

    const getQuestion =
        async () => {
            try {
                setLoading(true);

                const response =
                    await API.get(
                        `/trainer/topics/quiz/questions/${questionId}`
                    );

                setFormData(
                    response.data.question
                );
            } catch (error) {
                console.log(error);

                alert(
                    error.response?.data
                        ?.message ||
                    "Failed to load question"
                );
            } finally {
                setLoading(false);
            }
        };

    const handleOptionChange = (
        index,
        value
    ) => {
        const updatedOptions = [
            ...formData.options,
        ];

        updatedOptions[index] =
            value;

        setFormData({
            ...formData,
            options:
                updatedOptions,
        });
    };

    const handleSubmit = async (
        e
    ) => {
        e.preventDefault();

        try {
            setLoading(true);

            await API.put(
                `/trainer/topics/quiz/questions/${questionId}`,
                {
                    question:
                        formData.question,
                    options:
                        formData.options,
                    correctAnswer:
                        formData.correctAnswer,
                    explanation:
                        formData.explanation,
                    marks:
                        formData.marks,
                    order:
                        formData.order,
                }
            );

            navigate(
                `/trainer/dashboard/quizzes/${quizId}/questions`
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                "Failed to update question"
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                mt={5}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Paper
            sx={{
                p: 4,
                maxWidth: 800,
                mx: "auto",
            }}
        >
            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                Edit Question
            </Typography>

            <form
                onSubmit={
                    handleSubmit
                }
            >
                <TextField
                    fullWidth
                    required
                    multiline
                    rows={3}
                    label="Question"
                    margin="normal"
                    value={
                        formData.question
                    }
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            question:
                                e.target
                                    .value,
                        })
                    }
                />

                <Typography
                    variant="h6"
                    mt={3}
                    mb={2}
                >
                    Options
                </Typography>

                {formData.options.map(
                    (
                        option,
                        index
                    ) => (
                        <TextField
                            key={index}
                            fullWidth
                            required
                            margin="normal"
                            label={`Option ${index + 1
                                }`}
                            value={option}
                            onChange={(
                                e
                            ) =>
                                handleOptionChange(
                                    index,
                                    e.target
                                        .value
                                )
                            }
                        />
                    )
                )}

                <Box
                    display="grid"
                    gridTemplateColumns={{
                        xs: "1fr",
                        sm: "1fr 1fr",
                    }}
                    gap={2}
                    mt={3}
                >
                    <TextField
                        select
                        label="Correct Answer"
                        value={
                            formData.correctAnswer
                        }
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                correctAnswer:
                                    Number(
                                        e
                                            .target
                                            .value
                                    ),
                            })
                        }
                    >
                        {formData.options.map(
                            (
                                option,
                                index
                            ) => (
                                <MenuItem
                                    key={
                                        index
                                    }
                                    value={
                                        index
                                    }
                                >
                                    Option{" "}
                                    {index +
                                        1}
                                </MenuItem>
                            )
                        )}
                    </TextField>

                    <TextField
                        type="number"
                        label="Marks"
                        value={
                            formData.marks
                        }
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                marks:
                                    Number(
                                        e
                                            .target
                                            .value
                                    ),
                            })
                        }
                    />

                    <TextField
                        type="number"
                        label="Display Order"
                        value={
                            formData.order
                        }
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                order:
                                    Number(
                                        e
                                            .target
                                            .value
                                    ),
                            })
                        }
                    />
                </Box>

                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    margin="normal"
                    label="Explanation"
                    value={
                        formData.explanation
                    }
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            explanation:
                                e.target
                                    .value,
                        })
                    }
                />

                <Box
                    mt={4}
                    display="flex"
                    gap={2}
                >
                    <Button
                        type="submit"
                        variant="contained"
                    >
                        Update Question
                    </Button>

                    <Button
                        variant="outlined"
                        onClick={() =>
                            navigate(
                                `/trainer/dashboard/quizzes/${quizId}/questions`
                            )
                        }
                    >
                        Cancel
                    </Button>
                </Box>
            </form>
        </Paper>
    );
}

export default EditQuestion;