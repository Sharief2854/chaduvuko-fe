import {
    Box,
    Button,
    MenuItem,
    Paper,
    TextField,
    Typography,
    Grid,
    Stack,
    Divider,
    CircularProgress,
    useTheme,
    Radio,
    FormControlLabel,
    RadioGroup
} from "@mui/material";
import {
    ArrowBack,
    Save,
    CheckCircle
} from "@mui/icons-material";

import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useSnackbar } from "../../../../context/SnackbarContext";
import API from "../../../../api/API";

function AddQuestion() {
    const navigate = useNavigate();
    const { quizId } = useParams();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { showSnackbar } = useSnackbar();

    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        explanation: "",
        marks: 1,
        order: 1,
    });

    const handleOptionChange = (index, value) => {
        const updatedOptions = [...formData.options];
        updatedOptions[index] = value;
        setFormData({ ...formData, options: updatedOptions });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.question.trim()) {
            showSnackbar("Question text is required", "error");
            return;
        }
        if (formData.options.some((opt) => !opt.trim())) {
            showSnackbar("All 4 options must be filled out", "error");
            return;
        }

        try {
            setSaving(true);
            await API.post("/trainer/topics/quiz/questions", {
                ...formData,
                quiz: quizId,
            });

            showSnackbar("Question added successfully! 🎉", "success");
            navigate(`/trainer/dashboard/quizzes/${quizId}/questions`);
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to add question", "error");
        } finally {
            setSaving(false);
        }
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1100, margin: "0 auto" }}>
            
            {/* Header */}
            <Paper elevation={0} sx={{
                p: { xs: 2.5, md: 3.5 },
                borderRadius: 4,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                mb: 3,
                boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
            }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={() => navigate(`/trainer/dashboard/quizzes/${quizId}/questions`)}
                        sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700 }}
                    >
                        Back to Questions
                    </Button>

                    <Box>
                        <Typography variant="h4" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                            Add New Question
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Create a multiple-choice question with answer explanation
                        </Typography>
                    </Box>
                </Stack>
            </Paper>

            {/* Form */}
            <Paper elevation={0} sx={{
                p: { xs: 3, md: 4.5 },
                borderRadius: 4,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
            }}>
                <form onSubmit={handleSubmit}>
                    <Stack spacing={3.5}>
                        <TextField
                            fullWidth
                            required
                            multiline
                            rows={3}
                            label="Question Text *"
                            value={formData.question}
                            onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                            placeholder="Type question prompt here..."
                        />

                        <Box>
                            <Typography variant="h6" fontWeight={800} mb={2} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                Multiple Choice Options & Correct Answer
                            </Typography>
                            <RadioGroup
                                value={formData.correctAnswer}
                                onChange={(e) => setFormData({ ...formData, correctAnswer: Number(e.target.value) })}
                            >
                                <Grid container spacing={2}>
                                    {formData.options.map((option, index) => {
                                        const isCorrect = formData.correctAnswer === index;
                                        return (
                                            <Grid size={{ xs: 12, sm: 6 }} key={index}>
                                                <Paper elevation={0} sx={{
                                                    p: 2,
                                                    borderRadius: 3,
                                                    bgcolor: isCorrect ? (isDark ? "rgba(16, 185, 129, 0.12)" : "#ECFDF5") : (isDark ? "#0F172A" : "#F8FAFC"),
                                                    border: `2px solid ${isCorrect ? "#10B981" : (isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0")}`
                                                }}>
                                                    <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                                                        <FormControlLabel
                                                            value={index}
                                                            control={<Radio color="success" size="small" />}
                                                            label={<Typography fontWeight={800}>Option {String.fromCharCode(65 + index)} {isCorrect ? "(Correct Answer)" : ""}</Typography>}
                                                        />
                                                    </Stack>
                                                    <TextField
                                                        fullWidth
                                                        size="small"
                                                        required
                                                        placeholder={`Enter option ${String.fromCharCode(65 + index)} content...`}
                                                        value={option}
                                                        onChange={(e) => handleOptionChange(index, e.target.value)}
                                                    />
                                                </Paper>
                                            </Grid>
                                        );
                                    })}
                                </Grid>
                            </RadioGroup>
                        </Box>

                        <Grid container spacing={2}>
                            <Grid size={{ xs: 6 }}>
                                <TextField
                                    fullWidth
                                    type="number"
                                    label="Marks / Points"
                                    value={formData.marks}
                                    onChange={(e) => setFormData({ ...formData, marks: Number(e.target.value) })}
                                    inputProps={{ min: 1 }}
                                />
                            </Grid>
                            <Grid size={{ xs: 6 }}>
                                <TextField
                                    fullWidth
                                    type="number"
                                    label="Display Order"
                                    value={formData.order}
                                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                                    inputProps={{ min: 1 }}
                                />
                            </Grid>
                        </Grid>

                        <TextField
                            fullWidth
                            multiline
                            rows={3}
                            label="Answer Explanation (Optional)"
                            value={formData.explanation}
                            onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                            placeholder="Explain why the correct answer is right to assist students after submitting..."
                        />
                    </Stack>

                    <Divider sx={{ my: 4 }} />

                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                        <Button
                            variant="outlined"
                            onClick={() => navigate(`/trainer/dashboard/quizzes/${quizId}/questions`)}
                            sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700, px: 3 }}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            disabled={saving}
                            startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <Save />}
                            sx={{ bgcolor: "#0056D2", borderRadius: 2.5, textTransform: "none", fontWeight: 800, px: 4, py: 1.2 }}
                        >
                            {saving ? "Saving Question..." : "Save Question"}
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Box>
    );
}

export default AddQuestion;