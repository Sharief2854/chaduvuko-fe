// pages/trainer/CreateStandaloneQuiz.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Grid,
    Chip,
    Stack,
    Alert,
    CircularProgress,
    MenuItem,
    FormControlLabel,
    Switch,
    Divider,
} from "@mui/material";
import { Save, ArrowBack } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../api/API";
import BatchSelector from "../../../components/BatchSelector";

const CreateStandaloneQuiz = () => {
    const navigate = useNavigate();
    const { quizId } = useParams();
    const isEdit = !!quizId;

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        passingMarks: 50,
        totalMarks: 100,
        timeLimit: 0,
        maxAttempts: 3,
        isCodeRequired: false,
        category: "",
        tags: [],
        difficulty: "intermediate",
        image: "",
        batches: [],
    });

    const [tagInput, setTagInput] = useState("");

    useEffect(() => {
        if (isEdit) {
            fetchQuiz();
        }
    }, [quizId]);

    const fetchQuiz = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/standalone/quizzes/${quizId}`);
            if (response.data.success) {
                const quiz = response.data.data.quiz;
                setFormData({
                    ...quiz,
                    batches: quiz.batches ? quiz.batches.map(b => b._id || b) : [],
                });
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch quiz");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleAddTag = () => {
        if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
            setFormData({
                ...formData,
                tags: [...formData.tags, tagInput.trim()],
            });
            setTagInput("");
        }
    };

    const handleRemoveTag = (tagToRemove) => {
        setFormData({
            ...formData,
            tags: formData.tags.filter((tag) => tag !== tagToRemove),
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            const payload = {
                ...formData,
                passingMarks: Number(formData.passingMarks),
                totalMarks: Number(formData.totalMarks),
                timeLimit: Number(formData.timeLimit),
                maxAttempts: Number(formData.maxAttempts),
            };

            let response;
            if (isEdit) {
                response = await API.put(`/trainer/standalone/quizzes/${quizId}`, payload);
            } else {
                response = await API.post("/trainer/standalone/quizzes", payload);
            }

            if (response.data.success) {
                navigate(-1);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to save quiz");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Paper sx={{ p: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={() => navigate("quizzes")}
                        sx={{ mr: 2 }}
                    >
                        Back
                    </Button>
                    <Typography variant="h5" fontWeight="bold">
                        {isEdit ? "Edit Quiz" : "Create New Quiz"}
                    </Typography>
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                        {error}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        {/* Basic Info */}
                        <Grid size={12}>
                            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                                Basic Information
                            </Typography>
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                fullWidth
                                label="Quiz Title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                placeholder="Enter quiz title"
                            />
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                label="Description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe what this quiz is about"
                            />
                        </Grid>

                        {/* Quiz Settings */}
                        <Grid size={12}>
                            <Divider sx={{ my: 1 }} />
                            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                                Quiz Settings
                            </Typography>
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Passing Marks (%)"
                                name="passingMarks"
                                value={formData.passingMarks}
                                onChange={handleChange}
                                required
                                inputProps={{ min: 0, max: 100 }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Total Marks"
                                name="totalMarks"
                                value={formData.totalMarks}
                                onChange={handleChange}
                                required
                                inputProps={{ min: 1 }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Time Limit (minutes)"
                                name="timeLimit"
                                value={formData.timeLimit}
                                onChange={handleChange}
                                helperText="0 = No time limit"
                                inputProps={{ min: 0 }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Max Attempts"
                                name="maxAttempts"
                                value={formData.maxAttempts}
                                onChange={handleChange}
                                inputProps={{ min: 1, max: 10 }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={formData.isCodeRequired}
                                        onChange={handleChange}
                                        name="isCodeRequired"
                                        color="primary"
                                    />
                                }
                                label="Require Access Code"
                            />
                        </Grid>

                        {/* Category & Tags */}
                        <Grid size={12}>
                            <Divider sx={{ my: 1 }} />
                            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                                Categorization
                            </Typography>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                select
                                label="Category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                            >
                                <MenuItem value="">None</MenuItem>
                                <MenuItem value="Programming">Programming</MenuItem>
                                <MenuItem value="Design">Design</MenuItem>
                                <MenuItem value="Business">Business</MenuItem>
                                <MenuItem value="Science">Science</MenuItem>
                                <MenuItem value="Math">Math</MenuItem>
                                <MenuItem value="Language">Language</MenuItem>
                                <MenuItem value="Other">Other</MenuItem>
                            </TextField>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                select
                                label="Difficulty"
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleChange}
                            >
                                <MenuItem value="beginner">Beginner</MenuItem>
                                <MenuItem value="intermediate">Intermediate</MenuItem>
                                <MenuItem value="advanced">Advanced</MenuItem>
                            </TextField>

                            

                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={formData.isCodeRequired}
                                            onChange={handleChange}
                                            name="isCodeRequired"
                                            color="primary"
                                        />
                                    }
                                    label={
                                        <Box>
                                            <Typography variant="body2" fontWeight="500">
                                                Require Access Code
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                Students will need a code to access this quiz
                                            </Typography>
                                        </Box>
                                    }
                                />
                            </Grid>
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                fullWidth
                                label="Tags"
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyPress={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        handleAddTag();
                                    }
                                }}
                                placeholder="Type a tag and press Enter"
                                InputProps={{
                                    endAdornment: (
                                        <Button onClick={handleAddTag} size="small">
                                            Add
                                        </Button>
                                    ),
                                }}
                            />
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 1 }}>
                                {formData.tags.map((tag) => (
                                    <Chip
                                        key={tag}
                                        label={tag}
                                        size="small"
                                        onDelete={() => handleRemoveTag(tag)}
                                    />
                                ))}
                            </Box>
                        </Grid>

                        <Grid size={12}>
                            <BatchSelector
                                value={formData.batches}
                                onChange={(selectedBatches) =>
                                    setFormData({
                                        ...formData,
                                        batches: selectedBatches,
                                    })
                                }
                            />
                        </Grid>

                        {/* Submit */}
                        <Grid size={12}>
                            <Divider sx={{ my: 1 }} />
                            <Stack direction="row" spacing={2} justifyContent="flex-end">
                                <Button
                                    variant="outlined"
                                    onClick={() => navigate(-1)}
                                    disabled={saving}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    startIcon={<Save />}
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : isEdit ? "Update Quiz" : "Create Quiz"}
                                </Button>
                            </Stack>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Container>
    );
};

export default CreateStandaloneQuiz;