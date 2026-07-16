import {
    Box,
    Button,
    MenuItem,
    Paper,
    TextField,
    Typography,
} from "@mui/material";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import { useState } from "react";
import API from "../../../../api/API";


function AddQuestion() {
    const navigate = useNavigate();

    const { quizId } = useParams();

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
            options: updatedOptions,
        });
    };

    const handleSubmit = async (
        e
    ) => {
        e.preventDefault();

        try {
            await API.post(
                "/trainer/topics/quiz/questions",
                {
                    ...formData,
                    quiz: quizId,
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
                "Failed to add question"
            );
        }
    };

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
                Add Question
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
                    label="Explanation"
                    margin="normal"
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
                        variant="contained"
                        type="submit"
                    >
                        Save Question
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

export default AddQuestion;