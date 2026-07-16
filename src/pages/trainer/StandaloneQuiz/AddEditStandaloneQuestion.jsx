// pages/trainer/AddEditStandaloneQuestion.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Stack,
    Alert,
    CircularProgress,
    Divider,
    IconButton,
    FormHelperText,
    alpha,
    useTheme,
} from "@mui/material";
import {
    Save,
    ArrowBack,
    Add,
    Image,
    Clear,
    // HelpOutline,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../api/API";

const AddEditStandaloneQuestion = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const { quizId, questionId } = useParams();
    const isEdit = !!questionId;

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [quiz, setQuiz] = useState(null);
    const [error, setError] = useState("");
    const [imageError, setImageError] = useState(false);
    const [formData, setFormData] = useState({
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        explanation: "",
        marks: 1,
        order: 1,
        image: "",
    });

    useEffect(() => {
        fetchQuizDetails();
        if (isEdit) {
            fetchQuestion();
        }
    }, [quizId, questionId]);

    const fetchQuizDetails = async () => {
        try {
            const response = await API.get(`/trainer/standalone/quizzes/${quizId}`);
            if (response.data.success) {
                setQuiz(response.data.data.quiz);
                if (!isEdit) {
                    const questionCount = response.data.data.totalQuestions || 0;
                    setFormData(prev => ({
                        ...prev,
                        order: questionCount + 1,
                    }));
                }
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch quiz details");
        }
    };

    const fetchQuestion = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/standalone/questions/${questionId}`);
            if (response.data.success) {
                const question = response.data.data;
                setFormData({
                    question: question.question || "",
                    options: question.options || ["", "", "", ""],
                    correctAnswer: question.correctAnswer ?? 0,
                    explanation: question.explanation || "",
                    marks: question.marks || 1,
                    order: question.order || 1,
                    image: question.image || "",
                });
                setImageError(false);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch question");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleOptionChange = (index, value) => {
        const newOptions = [...formData.options];
        newOptions[index] = value;
        setFormData({
            ...formData,
            options: newOptions,
        });
    };

    const handleAddOption = () => {
        if (formData.options.length < 8) {
            setFormData({
                ...formData,
                options: [...formData.options, ""],
            });
        }
    };

    const handleRemoveOption = (index) => {
        if (formData.options.length <= 2) {
            setError("Minimum 2 options required");
            return;
        }
        const newOptions = formData.options.filter((_, i) => i !== index);
        const correctAnswer = formData.correctAnswer;
        if (correctAnswer >= newOptions.length) {
            setFormData({
                ...formData,
                options: newOptions,
                correctAnswer: newOptions.length - 1,
            });
        } else {
            setFormData({
                ...formData,
                options: newOptions,
            });
        }
    };

    const validateForm = () => {
        if (!formData.question.trim()) {
            setError("Question is required");
            return false;
        }

        const validOptions = formData.options.filter(opt => opt.trim() !== "");
        if (validOptions.length < 2) {
            setError("At least 2 valid options are required");
            return false;
        }

        if (formData.correctAnswer === undefined || formData.correctAnswer === null) {
            setError("Please select the correct answer");
            return false;
        }

        if (formData.correctAnswer >= formData.options.length) {
            setError("Correct answer must be a valid option");
            return false;
        }

        if (!formData.marks || formData.marks < 1) {
            setError("Marks must be at least 1");
            return false;
        }

        if (!formData.order || formData.order < 1) {
            setError("Order must be at least 1");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        if (!validateForm()) {
            setSaving(false);
            return;
        }

        try {
            const payload = {
                ...formData,
                options: formData.options.map(opt => opt.trim()),
                marks: Number(formData.marks),
                order: Number(formData.order),
            };

            let response;
            if (isEdit) {
                response = await API.put(
                    `/trainer/standalone/questions/${questionId}`,
                    payload
                );
            } else {
                response = await API.post(
                    `/trainer/standalone/quizzes/${quizId}/questions`,
                    payload
                );
            }

            if (response.data.success) {
                navigate(-1);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to save question");
        } finally {
            setSaving(false);
        }
    };

    const handleImageError = () => {
        setImageError(true);
    };

    const handleImageLoad = () => {
        setImageError(false);
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
                <CircularProgress />
            </Box>
        );
    }

    const optionLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, borderRadius: 2 }}>
                {/* Header */}
                <Box sx={{ display: "flex", alignItems: "center", mb: 3, flexWrap: "wrap", gap: 1 }}>
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={() => navigate(-1)}
                        sx={{ mr: { xs: 0, sm: 2 } }}
                    >
                        Back
                    </Button>
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="h5" fontWeight="bold">
                            {isEdit ? "Edit Question" : "Add New Question"}
                        </Typography>
                        {quiz && (
                            <Typography variant="body2" color="text.secondary">
                                Quiz: {quiz.title}
                            </Typography>
                        )}
                    </Box>
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                        {error}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        {/* Question */}
                        <Grid size={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={2}
                                label="Question"
                                name="question"
                                value={formData.question}
                                onChange={handleChange}
                                required
                                placeholder="Enter the question"
                            />
                        </Grid>

                        {/* Options */}
                        <Grid size={12}>
                            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                                Options
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>
                                Minimum 2 options required. Select the correct answer.
                            </Typography>

                            {formData.options.map((option, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        mb: 1.5,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 32,
                                            height: 32,
                                            borderRadius: "50%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            bgcolor: index === formData.correctAnswer
                                                ? "success.main"
                                                : "grey.200",
                                            color: index === formData.correctAnswer
                                                ? "white"
                                                : "text.secondary",
                                            fontWeight: 600,
                                            fontSize: "0.875rem",
                                            flexShrink: 0,
                                            transition: "all 0.2s ease",
                                        }}
                                    >
                                        {optionLabels[index]}
                                    </Box>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        value={option}
                                        onChange={(e) => handleOptionChange(index, e.target.value)}
                                        placeholder={`Option ${optionLabels[index]}`}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                bgcolor: index === formData.correctAnswer
                                                    ? alpha(theme.palette.success.main, 0.04)
                                                    : "transparent",
                                            },
                                        }}
                                    />
                                    {formData.options.length > 2 && (
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => handleRemoveOption(index)}
                                        >
                                            <Clear fontSize="small" />
                                        </IconButton>
                                    )}
                                </Box>
                            ))}

                            {formData.options.length < 8 && (
                                <Button
                                    variant="outlined"
                                    size="small"
                                    startIcon={<Add />}
                                    onClick={handleAddOption}
                                    sx={{ mt: 1 }}
                                >
                                    Add Option
                                </Button>
                            )}
                        </Grid>

                        {/* Correct Answer Selection */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormControl fullWidth required>
                                <InputLabel>Correct Answer</InputLabel>
                                <Select
                                    name="correctAnswer"
                                    value={formData.correctAnswer}
                                    onChange={handleChange}
                                    label="Correct Answer"
                                >
                                    {formData.options.map((option, index) => (
                                        <MenuItem key={index} value={index} disabled={!option.trim()}>
                                            {optionLabels[index]} - {option || `Option ${optionLabels[index]}`}
                                        </MenuItem>
                                    ))}
                                </Select>
                                <FormHelperText>
                                    Select the correct option
                                </FormHelperText>
                            </FormControl>
                        </Grid>

                        {/* Marks */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Marks"
                                name="marks"
                                value={formData.marks}
                                onChange={handleChange}
                                required
                                inputProps={{ min: 1, step: 1 }}
                            />
                        </Grid>

                        {/* Order */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Order"
                                name="order"
                                value={formData.order}
                                onChange={handleChange}
                                required
                                inputProps={{ min: 1, step: 1 }}
                                helperText="Position of this question in the quiz"
                            />
                        </Grid>

                        {/* Explanation */}
                        <Grid size={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                label="Explanation (Optional)"
                                name="explanation"
                                value={formData.explanation}
                                onChange={handleChange}
                                placeholder="Explain why the correct answer is right"
                            />
                        </Grid>

                        {/* Image URL */}
                        <Grid size={12}>
                            <TextField
                                fullWidth
                                label="Image URL (Optional)"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                                InputProps={{
                                    startAdornment: (
                                        <Image sx={{ mr: 1, color: "text.secondary" }} />
                                    ),
                                }}
                            />
                        </Grid>

                        {/* Image Preview */}
                        {formData.image && (
                            <Grid size={12}>
                                <Typography variant="caption" color="text.secondary" gutterBottom>
                                    Image Preview:
                                </Typography>
                                <Box
                                    sx={{
                                        position: "relative",
                                        display: "inline-block",
                                        mt: 1,
                                        border: 1,
                                        borderColor: "divider",
                                        borderRadius: 1,
                                        overflow: "hidden",
                                        maxWidth: "100%",
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={formData.image}
                                        alt="Question image"
                                        onError={handleImageError}
                                        onLoad={handleImageLoad}
                                        sx={{
                                            maxWidth: "100%",
                                            maxHeight: 200,
                                            display: imageError ? "none" : "block",
                                        }}
                                    />
                                    {imageError && (
                                        <Box
                                            sx={{
                                                p: 3,
                                                textAlign: "center",
                                                bgcolor: "grey.50",
                                                minWidth: 200,
                                            }}
                                        >
                                            <Image sx={{ fontSize: 40, color: "text.disabled", mb: 1 }} />
                                            <Typography variant="caption" color="text.secondary">
                                                Image not available
                                            </Typography>
                                        </Box>
                                    )}
                                </Box>
                            </Grid>
                        )}

                        {/* Actions */}
                        <Grid size={12}>
                            <Divider sx={{ my: 2 }} />
                            <Stack
                                direction={{ xs: "column", sm: "row" }}
                                spacing={2}
                                justifyContent="flex-end"
                            >
                                <Button
                                    variant="outlined"
                                    onClick={() => navigate(`/trainer/standalone/quizzes/${quizId}`)}
                                    disabled={saving}
                                    fullWidth={false}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    startIcon={<Save />}
                                    disabled={saving}
                                    fullWidth={false}
                                >
                                    {saving ? "Saving..." : isEdit ? "Update Question" : "Add Question"}
                                </Button>
                            </Stack>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Container>
    );
};

export default AddEditStandaloneQuestion;