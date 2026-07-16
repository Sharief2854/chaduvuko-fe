import {
    Box,
    Button,
    Checkbox,
    CircularProgress,
    FormControlLabel,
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
import API from "../../../api/API";

function EditQuiz() {
    const navigate = useNavigate();

    const {
        courseId,
        topicId,
        quizId,
    } = useParams();

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({
            title: "",
            description: "",
            passingMarks: 50,
            totalMarks: 100,
            timeLimit: 0,
            order: 1,
            isMandatory: true,
            isPublished: false,
        });

    useEffect(() => {
        getQuiz();
    }, []);

    const getQuiz = async () => {
        try {
            setLoading(true);

            const response =
                await API.get(
                    `/trainer/topics/quiz/${quizId}`
                );

            setFormData(
                response.data.quiz
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                "Failed to load quiz"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const {
            name,
            value,
            type,
            checked,
        } = e.target;

        setFormData({
            ...formData,
            [name]:
                type === "checkbox"
                    ? checked
                    : value,
        });
    };

    const handleSubmit = async (
        e
    ) => {
        e.preventDefault();

        try {
            setLoading(true);

            await API.put(
                `/trainer/topics/quiz/${quizId}`,
                formData
            );

            navigate(
                `/trainer/dashboard/courses/topic/${courseId}/${topicId}/quizzes`
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                "Failed to update quiz"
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
                maxWidth: 700,
                mx: "auto",
            }}
        >
            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                Edit Quiz
            </Typography>

            <form
                onSubmit={
                    handleSubmit
                }
            >
                <TextField
                    fullWidth
                    required
                    label="Quiz Title"
                    name="title"
                    margin="normal"
                    value={
                        formData.title
                    }
                    onChange={
                        handleChange
                    }
                />

                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Description"
                    name="description"
                    margin="normal"
                    value={
                        formData.description
                    }
                    onChange={
                        handleChange
                    }
                />

                <Box
                    display="grid"
                    gridTemplateColumns={{
                        xs: "1fr",
                        sm: "1fr 1fr",
                    }}
                    gap={2}
                    mt={2}
                >
                    <TextField
                        type="number"
                        label="Passing Marks"
                        name="passingMarks"
                        value={
                            formData.passingMarks
                        }
                        onChange={
                            handleChange
                        }
                    />

                    <TextField
                        type="number"
                        label="Total Marks"
                        name="totalMarks"
                        value={
                            formData.totalMarks
                        }
                        onChange={
                            handleChange
                        }
                    />

                    <TextField
                        type="number"
                        label="Time Limit (Minutes)"
                        name="timeLimit"
                        value={
                            formData.timeLimit
                        }
                        onChange={
                            handleChange
                        }
                    />

                    <TextField
                        type="number"
                        label="Display Order"
                        name="order"
                        value={
                            formData.order
                        }
                        onChange={
                            handleChange
                        }
                    />
                </Box>

                <Box mt={3}>
                    <FormControlLabel
                        control={
                            <Checkbox
                                name="isMandatory"
                                checked={
                                    formData.isMandatory
                                }
                                onChange={
                                    handleChange
                                }
                            />
                        }
                        label="Mandatory Quiz"
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                name="isPublished"
                                checked={
                                    formData.isPublished
                                }
                                onChange={
                                    handleChange
                                }
                            />
                        }
                        label="Published"
                    />
                </Box>

                <Box
                    mt={4}
                    display="flex"
                    gap={2}
                >
                    <Button
                        type="submit"
                        variant="contained"
                    >
                        Update Quiz
                    </Button>

                    <Button
                        variant="outlined"
                        onClick={() =>
                            navigate(
                                `/trainer/dashboard/courses/topic/${courseId}/${topicId}/quizzes`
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

export default EditQuiz;