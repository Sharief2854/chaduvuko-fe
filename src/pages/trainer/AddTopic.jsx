// pages/trainer/AddTopic.jsx
import {
    Paper,
    Typography,
    TextField,
    Button,
    Box,
    Alert,
    Stack,
    Divider,
    Chip,
    CircularProgress,
    Grid,
    useTheme,
    alpha,
    Card,
    CardContent,
    Tabs,
    Tab
} from "@mui/material";
import {
    CloudUpload,
    ArrowBack,
    School,
    Save,
    Add,
    VideoLibrary,
    Article,
} from "@mui/icons-material";
import {
    useNavigate,
    useParams,
} from "react-router-dom";
import { useState } from "react";
import { useSnackbar } from "../../context/SnackbarContext";
import API from "../../api/API";
import BulkTopicUpload from "./BulkTopicUpload";

function AddTopic() {
    const navigate = useNavigate();
    const { courseId } = useParams();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { showSnackbar } = useSnackbar();

    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState(0); // 0: Single, 1: Bulk

    const [formData, setFormData] = useState({
        topicName: "",
        description: "",
        videoUrl: "",
        order: 1,
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.topicName.trim()) {
            showSnackbar("Topic name is required", "error");
            return;
        }
        if (!formData.order) {
            showSnackbar("Order number is required", "error");
            return;
        }

        try {
            setLoading(true);

            const res = await API.post("/trainer/topics", {
                ...formData,
                course: courseId,
                order: Number(formData.order),
            });

            showSnackbar("Topic created successfully! Redirecting to Topic Hub... 🎉", "success");
            
            const newTopicId = res.data?.topic?._id || res.data?.data?._id;
            if (newTopicId) {
                navigate(`/trainer/dashboard/courses/topic/${courseId}/${newTopicId}/hub`);
            } else {
                navigate(`/trainer/dashboard/courses/topic/${courseId}`);
            }
        } catch (err) {
            showSnackbar(err.response?.data?.message || "Failed to add topic", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleBulkUploadSuccess = () => {
        showSnackbar("Bulk topics uploaded successfully!", "success");
        navigate(`/trainer/dashboard/courses/topic/${courseId}`);
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1200, margin: "0 auto" }}>
            
            {/* Header Bar */}
            <Paper elevation={0} sx={{
                p: { xs: 2.5, md: 3.5 },
                borderRadius: 4,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                mb: 3,
                boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
            }}>
                <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Button
                            variant="outlined"
                            startIcon={<ArrowBack />}
                            onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}`)}
                            sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700 }}
                        >
                            Back to Topics
                        </Button>

                        <Box>
                            <Typography variant="h4" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                Add Course Topic
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Create single topic modules or bulk import multiple lessons via CSV/Excel
                            </Typography>
                        </Box>
                    </Stack>
                </Stack>
            </Paper>

            {/* Mode Switcher Tabs */}
            <Paper elevation={0} sx={{
                borderRadius: 3.5,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                mb: 3,
                overflow: "hidden"
            }}>
                <Box sx={{ borderBottom: 1, borderColor: "divider", bgcolor: isDark ? "rgba(255,255,255,0.02)" : "#F8FAFC", px: 2 }}>
                    <Tabs value={activeTab} onChange={(e, val) => setActiveTab(val)}>
                        <Tab icon={<School sx={{ fontSize: 18 }} />} iconPosition="start" label="Add Single Topic" sx={{ textTransform: "none", fontWeight: 800, py: 2 }} />
                        <Tab icon={<CloudUpload sx={{ fontSize: 18 }} />} iconPosition="start" label="Bulk Import CSV / Excel" sx={{ textTransform: "none", fontWeight: 800, py: 2 }} />
                    </Tabs>
                </Box>
            </Paper>

            {/* Single Topic Creation Form */}
            {activeTab === 0 && (
                <Paper elevation={0} sx={{
                    p: { xs: 3, md: 4.5 },
                    borderRadius: 4,
                    bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                    boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
                }}>
                    <form onSubmit={handleSubmit}>
                        <Grid container spacing={3.5}>
                            
                            {/* Left Main Form Inputs */}
                            <Grid size={{ xs: 12, md: 7 }}>
                                <Typography variant="h6" fontWeight={800} mb={2.5} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                    Topic Metadata Configuration
                                </Typography>

                                <Stack spacing={3}>
                                    <TextField
                                        fullWidth
                                        label="Topic Name *"
                                        name="topicName"
                                        value={formData.topicName}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., Introduction to React & State Management"
                                        variant="outlined"
                                    />

                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={4}
                                        label="Topic Description"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Provide a overview of key concepts covered in this lesson..."
                                        variant="outlined"
                                    />

                                    <Grid container spacing={2}>
                                        <Grid size={{ xs: 8 }}>
                                            <TextField
                                                fullWidth
                                                label="Video Embed URL (Optional)"
                                                name="videoUrl"
                                                value={formData.videoUrl}
                                                onChange={handleChange}
                                                placeholder="https://drive.google.com/file/d/xxxxx/preview"
                                                helperText="Leave blank for Notes & Text-only topics."
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 4 }}>
                                            <TextField
                                                fullWidth
                                                type="number"
                                                label="Order Number *"
                                                name="order"
                                                value={formData.order}
                                                onChange={handleChange}
                                                required
                                                inputProps={{ min: 1 }}
                                            />
                                        </Grid>
                                    </Grid>
                                </Stack>
                            </Grid>

                            {/* Right Side Format Preview & Status Card */}
                            <Grid size={{ xs: 12, md: 5 }}>
                                <Paper elevation={0} sx={{
                                    p: 3.5,
                                    borderRadius: 3.5,
                                    bgcolor: isDark ? "#0F172A" : "#F8FAFC",
                                    border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}`
                                }}>
                                    <Typography variant="subtitle1" fontWeight={800} mb={2} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                        Topic Mode Preview
                                    </Typography>

                                    <Stack spacing={2.5}>
                                        <Paper elevation={0} sx={{ p: 2, borderRadius: 2.5, bgcolor: isDark ? "rgba(255,255,255,0.03)" : "#FFFFFF", border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "#CBD5E1"}` }}>
                                            <Typography variant="caption" color="text.secondary" fontWeight={800}>
                                                DETECTED FORMAT MODE
                                            </Typography>
                                            <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
                                                {formData.videoUrl ? (
                                                    <Chip icon={<VideoLibrary sx={{ fontSize: 16 }} />} label="🎥 Video Lecture & Notes Mode" color="primary" sx={{ fontWeight: 800 }} />
                                                ) : (
                                                    <Chip icon={<Article sx={{ fontSize: 16 }} />} label="📖 Text Notes & Documentation Only" color="info" sx={{ fontWeight: 800 }} />
                                                )}
                                            </Stack>
                                        </Paper>

                                        <Alert severity="info" sx={{ borderRadius: 2.5 }}>
                                            After saving, you will be automatically taken to the <strong>Topic Details Hub</strong> where you can add Markdown notes, code snippets, and quizzes!
                                        </Alert>
                                    </Stack>
                                </Paper>
                            </Grid>

                        </Grid>

                        <Divider sx={{ my: 4 }} />

                        {/* Action Buttons */}
                        <Stack direction="row" spacing={2} justifyContent="flex-end">
                            <Button
                                variant="outlined"
                                onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}`)}
                                sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700, px: 3 }}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                variant="contained"
                                disabled={loading}
                                startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Save />}
                                sx={{ bgcolor: "#0056D2", borderRadius: 2.5, textTransform: "none", fontWeight: 800, px: 4, py: 1.2 }}
                            >
                                {loading ? "Creating Topic..." : "Save & Open Topic Details Hub"}
                            </Button>
                        </Stack>
                    </form>
                </Paper>
            )}

            {/* Bulk Upload View */}
            {activeTab === 1 && (
                <BulkTopicUpload
                    courseId={courseId}
                    onUploadComplete={handleBulkUploadSuccess}
                />
            )}

        </Box>
    );
}

export default AddTopic;