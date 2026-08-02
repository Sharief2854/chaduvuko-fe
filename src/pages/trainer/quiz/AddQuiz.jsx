import {
    Box,
    Button,
    Checkbox,
    FormControlLabel,
    Paper,
    TextField,
    Typography,
    Stack,
    Grid,
    Divider,
    Switch,
    CircularProgress,
    useTheme
} from "@mui/material";
import {
    ArrowBack,
    Save,
    Quiz as QuizIcon
} from "@mui/icons-material";

import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useSnackbar } from "../../../context/SnackbarContext";
import API from "../../../api/API";

function AddQuiz() {
    const navigate = useNavigate();
    const { courseId, topicId } = useParams();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { showSnackbar } = useSnackbar();

    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        passingMarks: 70,
        totalMarks: 100,
        timeLimit: 15,
        order: 1,
        isMandatory: true,
        isPublished: true,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title.trim()) {
            showSnackbar("Quiz title is required", "error");
            return;
        }

        try {
            setSaving(true);
            await API.post("/trainer/topics/quiz", {
                ...formData,
                topic: topicId,
            });

            showSnackbar("Quiz created successfully! 🎉", "success");
            navigate(`/trainer/dashboard/courses/topic/${courseId}/${topicId}/hub/quizzes`);
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to create quiz", "error");
        } finally {
            setSaving(false);
        }
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1000, margin: "0 auto" }}>
            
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
                        onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}/${topicId}/hub/quizzes`)}
                        sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700 }}
                    >
                        Back
                    </Button>

                    <Box>
                        <Typography variant="h4" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                            Create Topic Quiz
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Configure benchmark scoring criteria and time limits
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
                    <Stack spacing={3}>
                        <TextField
                            fullWidth
                            required
                            label="Quiz Title *"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g., Topic 1 Benchmark Quiz"
                        />

                        <TextField
                            fullWidth
                            multiline
                            rows={3}
                            label="Quiz Description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Instructions for students taking this quiz..."
                        />

                        <Grid container spacing={2.5}>
                            <Grid size={{ xs: 6, sm: 3 }}>
                                <TextField
                                    fullWidth
                                    type="number"
                                    label="Passing Benchmark (%)"
                                    name="passingMarks"
                                    value={formData.passingMarks}
                                    onChange={handleChange}
                                />
                            </Grid>
                            <Grid size={{ xs: 6, sm: 3 }}>
                                <TextField
                                    fullWidth
                                    type="number"
                                    label="Total Marks"
                                    name="totalMarks"
                                    value={formData.totalMarks}
                                    onChange={handleChange}
                                />
                            </Grid>
                            <Grid size={{ xs: 6, sm: 3 }}>
                                <TextField
                                    fullWidth
                                    type="number"
                                    label="Time Limit (Mins)"
                                    name="timeLimit"
                                    value={formData.timeLimit}
                                    onChange={handleChange}
                                />
                            </Grid>
                            <Grid size={{ xs: 6, sm: 3 }}>
                                <TextField
                                    fullWidth
                                    type="number"
                                    label="Display Order"
                                    name="order"
                                    value={formData.order}
                                    onChange={handleChange}
                                />
                            </Grid>
                        </Grid>

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={3} pt={1}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        name="isMandatory"
                                        checked={formData.isMandatory}
                                        onChange={handleChange}
                                        color="primary"
                                    />
                                }
                                label={<Typography fontWeight={700}>Mandatory for Topic Unlock</Typography>}
                            />

                            <FormControlLabel
                                control={
                                    <Switch
                                        name="isPublished"
                                        checked={formData.isPublished}
                                        onChange={handleChange}
                                        color="success"
                                    />
                                }
                                label={<Typography fontWeight={700}>Publish Immediately</Typography>}
                            />
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 4 }} />

                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                        <Button
                            variant="outlined"
                            onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}/${topicId}/hub/quizzes`)}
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
                            {saving ? "Creating Quiz..." : "Save Quiz"}
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Box>
    );
}

export default AddQuiz;