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
    Stepper,
    Step,
    StepLabel,
} from "@mui/material";
import {
    CloudUpload,
    // FileExcel,
    Download,
    ArrowBack,
    School,
} from "@mui/icons-material";
import {
    useNavigate,
    useParams,
} from "react-router-dom";
import { useState } from "react";
import API from "../../api/API";
import BulkTopicUpload from "./BulkTopicUpload";

function AddTopic() {
    const navigate = useNavigate();
    const { courseId } = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [activeTab, setActiveTab] = useState("single"); // "single" or "bulk"

    const [formData, setFormData] = useState({
        topicName: "",
        description: "",
        videoUrl: "",
        order: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.topicName.trim()) {
            setError("Topic name is required");
            return;
        }
        if (!formData.videoUrl.trim()) {
            setError("Video URL is required");
            return;
        }
        if (!formData.order) {
            setError("Order is required");
            return;
        }

        try {
            setLoading(true);
            setError("");

            await API.post("/trainer/topics", {
                ...formData,
                course: courseId,
                order: Number(formData.order),
            });

            setSuccess(true);
            setTimeout(() => {
                navigate(`/trainer/dashboard/courses/topic/${courseId}`);
            }, 1500);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to add topic");
        } finally {
            setLoading(false);
        }
    };

    const handleBulkUploadSuccess = () => {
        navigate(`/trainer/dashboard/courses/topic/${courseId}`);
    };

    return (
        <Box>
            {/* Header */}
            <Box display="flex" alignItems="center" gap={2} mb={3}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}`)}
                >
                    Back
                </Button>
                <Typography variant="h4" fontWeight="bold">
                    Add Topics
                </Typography>
            </Box>

            {/* Tabs */}
            <Paper sx={{ mb: 3, p: 1 }}>
                <Stack direction="row" spacing={1}>
                    <Button
                        variant={activeTab === "single" ? "contained" : "outlined"}
                        onClick={() => setActiveTab("single")}
                        startIcon={<School />}
                    >
                        Add Single Topic
                    </Button>
                    <Button
                        variant={activeTab === "bulk" ? "contained" : "outlined"}
                        onClick={() => setActiveTab("bulk")}
                        // startIcon={<FileExcel />}
                    >
                        Bulk Upload
                    </Button>
                </Stack>
            </Paper>

            {/* Single Topic Form */}
            {activeTab === "single" && (
                <Paper sx={{ p: 4 }}>
                    {success && (
                        <Alert severity="success" sx={{ mb: 3 }}>
                            Topic added successfully! Redirecting...
                        </Alert>
                    )}

                    {error && (
                        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                            {error}
                        </Alert>
                    )}

                    <Typography variant="h6" fontWeight="600" gutterBottom>
                        Add New Topic
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Fill in the details below to add a new topic to your course
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            label="Topic Name"
                            name="topicName"
                            margin="normal"
                            value={formData.topicName}
                            onChange={handleChange}
                            required
                            placeholder="e.g., Introduction to React"
                        />

                        <TextField
                            fullWidth
                            multiline
                            rows={4}
                            label="Description"
                            name="description"
                            margin="normal"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe what students will learn in this topic"
                        />

                        <TextField
                            fullWidth
                            label="Video URL"
                            name="videoUrl"
                            margin="normal"
                            value={formData.videoUrl}
                            onChange={handleChange}
                            required
                            placeholder="https://drive.google.com/file/d/xxxxx/preview"
                            helperText="Google Drive embed URL or YouTube URL"
                        />

                        <TextField
                            fullWidth
                            type="number"
                            label="Order"
                            name="order"
                            margin="normal"
                            value={formData.order}
                            onChange={handleChange}
                            required
                            placeholder="1"
                            helperText="Order in which topic appears in the course"
                            inputProps={{ min: 1 }}
                        />

                        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={loading}
                                sx={{ minWidth: 120 }}
                            >
                                {loading ? <CircularProgress size={24} /> : "Save Topic"}
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}`)}
                            >
                                Cancel
                            </Button>
                        </Stack>
                    </form>
                </Paper>
            )}

            {/* Bulk Upload */}
            {activeTab === "bulk" && (
                <BulkTopicUpload
                    courseId={courseId}
                    onUploadComplete={handleBulkUploadSuccess}
                />
            )}
        </Box>
    );
}

export default AddTopic;