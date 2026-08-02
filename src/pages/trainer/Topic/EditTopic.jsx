import {
    Paper,
    Typography,
    TextField,
    Button,
    CircularProgress,
    Box,
    Stack,
    Grid,
    Chip,
    Alert,
    Divider,
    useTheme
} from "@mui/material";
import {
    ArrowBack,
    Save,
    VideoLibrary,
    Article
} from "@mui/icons-material";
import {
    useNavigate,
    useParams,
} from "react-router-dom";
import {
    useEffect,
    useState,
} from "react";
import { useSnackbar } from "../../../context/SnackbarContext";
import API from "../../../api/API";

function EditTopic() {
    const navigate = useNavigate();
    const { topicId, courseId } = useParams();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { showSnackbar } = useSnackbar();

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        topicName: "",
        description: "",
        videoUrl: "",
        order: "",
    });

    useEffect(() => {
        getTopic();
    }, [topicId]);

    const getTopic = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/topics/${topicId}`);
            if (response.data && response.data.topic) {
                const t = response.data.topic;
                setFormData({
                    topicName: t.topicName || "",
                    description: t.description || "",
                    videoUrl: t.videoUrl || "",
                    order: t.order || 1,
                });
            }
        } catch (error) {
            showSnackbar("Failed to load topic details", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            await API.put(`/trainer/topics/${topicId}`, formData);
            showSnackbar("Topic settings updated successfully! 🎉", "success");
            navigate(`/trainer/dashboard/courses/topic/${courseId}/${topicId}/hub`);
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to update topic", "error");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 400 }}>
                <CircularProgress />
            </Box>
        );
    }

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
                <Stack direction="row" spacing={2} alignItems="center">
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}`)}
                        sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700 }}
                    >
                        Back
                    </Button>

                    <Box>
                        <Typography variant="h4" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                            Edit Topic: {formData.topicName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Update topic metadata, order sequence, and video URL
                        </Typography>
                    </Box>
                </Stack>
            </Paper>

            {/* Main Form */}
            <Paper elevation={0} sx={{
                p: { xs: 3, md: 4.5 },
                borderRadius: 4,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
            }}>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3.5}>
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Typography variant="h6" fontWeight={800} mb={2.5} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                Topic Metadata Configuration
                            </Typography>

                            <Stack spacing={3}>
                                <TextField
                                    fullWidth
                                    label="Topic Name *"
                                    value={formData.topicName}
                                    onChange={(e) => setFormData({ ...formData, topicName: e.target.value })}
                                    required
                                />

                                <TextField
                                    fullWidth
                                    multiline
                                    rows={4}
                                    label="Description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />

                                <Grid container spacing={2}>
                                    <Grid size={{ xs: 8 }}>
                                        <TextField
                                            fullWidth
                                            label="Video URL (Optional)"
                                            value={formData.videoUrl}
                                            onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                                            placeholder="https://drive.google.com/file/d/xxxxx/preview"
                                            helperText="Optional. Leave blank for text notes-only topics."
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 4 }}>
                                        <TextField
                                            fullWidth
                                            type="number"
                                            label="Order Number *"
                                            value={formData.order}
                                            onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                                            required
                                        />
                                    </Grid>
                                </Grid>
                            </Stack>
                        </Grid>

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
                                            LECTURE MODE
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
                                        To manage Markdown notes, OneCompiler code snippets, and quizzes, use the <strong>Topic Details Hub</strong>!
                                    </Alert>
                                </Stack>
                            </Paper>
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 4 }} />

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
                            disabled={saving}
                            startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <Save />}
                            sx={{ bgcolor: "#0056D2", borderRadius: 2.5, textTransform: "none", fontWeight: 800, px: 4, py: 1.2 }}
                        >
                            {saving ? "Updating..." : "Update Topic"}
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Box>
    );
}

export default EditTopic;