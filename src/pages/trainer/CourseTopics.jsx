// pages/trainer/CourseTopics.jsx
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    CircularProgress,
    Chip,
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
    Tooltip,
    Menu,
    MenuItem,
    Switch,
    useTheme,
    alpha,
} from "@mui/material";

import {
    Edit,
    Delete,
    Add,
    FileUpload,
    Download,
    MoreVert,
    VideoLibrary,
    Search as SearchIcon,
    Refresh,
    Publish,
    Unpublished,
    CheckCircle,
    Cancel,
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../api/API";
import BulkTopicUpload from "./BulkTopicUpload";

function CourseTopics() {
    const navigate = useNavigate();
    const { courseId } = useParams();
    const theme = useTheme();

    const [topics, setTopics] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [bulkUploadOpen, setBulkUploadOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [publishDialogOpen, setPublishDialogOpen] = useState(false);
    const [selectedTopic, setSelectedTopic] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [publishing, setPublishing] = useState(false);

    useEffect(() => {
        getTopics();
    }, []);

    const getTopics = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await API.get(`/trainer/topics/course/${courseId}`);
            setTopics(response.data.topics || []);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch topics");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!selectedTopic) return;

        try {
            await API.delete(`/trainer/topics/${selectedTopic._id}`);
            setSuccess("Topic deleted successfully");
            getTopics();
            setDeleteDialogOpen(false);
            setSelectedTopic(null);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to delete topic");
        }
    };

    const handlePublishToggle = async (topic) => {
        try {
            setPublishing(true);
            setError("");

            if (topic.isPublished) {
                // Unpublish
                const confirmUnpublish = window.confirm(
                    `Unpublishing "${topic.topicName}" will remove it from all students. Continue?`
                );
                if (!confirmUnpublish) {
                    setPublishing(false);
                    return;
                }

                await API.put(`/trainer/topics/${topic._id}/unpublish`);
                setSuccess(`"${topic.topicName}" unpublished successfully`);
            } else {
                // Publish
                const confirmPublish = window.confirm(
                    `Publishing "${topic.topicName}" will make it available to all enrolled students. Continue?`
                );
                if (!confirmPublish) {
                    setPublishing(false);
                    return;
                }

                const response = await API.put(`/trainer/topics/${topic._id}/publish`);
                const syncResult = response.data.data?.syncResult;
                setSuccess(
                    `"${topic.topicName}" published successfully! ` +
                    `Synced with ${syncResult?.students || 0} students, ` +
                    `created ${syncResult?.progressCreated || 0} progress records.`
                );
            }

            getTopics();
        } catch (error) {
            setError(error.response?.data?.message || "Failed to update publish status");
        } finally {
            setPublishing(false);
        }
    };

    const handleMenuOpen = (event, topic) => {
        setAnchorEl(event.currentTarget);
        setSelectedTopic(topic);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleBulkUploadSuccess = () => {
        setBulkUploadOpen(false);
        getTopics();
        setSuccess("Topics uploaded successfully! Publish them to make available to students.");
    };

    const filteredTopics = topics.filter((topic) =>
        topic.topicName.toLowerCase().includes(search.toLowerCase())
    );

    // Get publish status color
    const getPublishStatusColor = (isPublished) => {
        return isPublished ? "success" : "default";
    };

    // Get publish status label
    const getPublishStatusLabel = (isPublished) => {
        return isPublished ? "Published" : "Draft";
    };

    return (
        <Box>
            {/* Header */}
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                flexDirection={{ xs: "column", sm: "row" }}
                gap={2}
                mb={3}
            >
                <Box>
                    <Typography variant="h4" fontWeight="bold">
                        Manage Topics
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {topics.filter(t => t.isPublished).length} published, {topics.filter(t => !t.isPublished).length} draft topics
                    </Typography>
                </Box>

                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<FileUpload />}
                        onClick={() => setBulkUploadOpen(true)}
                    >
                        Bulk Upload
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() =>
                            navigate(`/trainer/dashboard/courses/${courseId}/topics/add`)
                        }
                    >
                        Add Topic
                    </Button>
                </Stack>
            </Box>

            {/* Alerts */}
            {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
                    {error}
                </Alert>
            )}
            {success && (
                <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess("")}>
                    {success}
                </Alert>
            )}

            {/* Search */}
            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <TextField
                        fullWidth
                        label="Search Topic"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: <SearchIcon sx={{ mr: 1, color: "text.secondary" }} />,
                            endAdornment: search && (
                                <Button size="small" onClick={() => setSearch("")}>
                                    Clear
                                </Button>
                            ),
                        }}
                    />
                </CardContent>
            </Card>

            {/* Table */}
            <TableContainer component={Paper}>
                <Table>
                    <TableHead sx={{ bgcolor: "grey.50" }}>
                        <TableRow>
                            <TableCell width={60}>Order</TableCell>
                            <TableCell>Topic Name</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Video</TableCell>
                            <TableCell align="center" width={120}>Status</TableCell>
                            <TableCell align="right" width={300}>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                                    <CircularProgress size={40} />
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                        Loading topics...
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : filteredTopics.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                                    <Typography variant="body1" color="text.secondary">
                                        {search ? "No topics found matching your search" : "No topics added yet"}
                                    </Typography>
                                    {!search && (
                                        <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2 }}>
                                            <Button
                                                variant="contained"
                                                startIcon={<Add />}
                                                onClick={() =>
                                                    navigate(`/trainer/dashboard/courses/${courseId}/topics/add`)
                                                }
                                            >
                                                Add First Topic
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                startIcon={<FileUpload />}
                                                onClick={() => setBulkUploadOpen(true)}
                                            >
                                                Bulk Upload
                                            </Button>
                                        </Stack>
                                    )}
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredTopics.map((topic) => (
                                <TableRow key={topic._id} hover>
                                    <TableCell>
                                        <Chip
                                            label={topic.order}
                                            size="small"
                                            color="primary"
                                            variant="outlined"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Typography fontWeight="500">
                                            {topic.topicName}
                                        </Typography>
                                        {topic.isPublished && (
                                            <Chip
                                                label="Published"
                                                size="small"
                                                color="success"
                                                icon={<CheckCircle sx={{ fontSize: 12 }} />}
                                                sx={{ ml: 1, height: 20, fontSize: "0.6rem" }}
                                            />
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{
                                                maxWidth: 300,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {topic.description || "-"}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Button
                                            variant="text"
                                            size="small"
                                            href={topic.videoUrl}
                                            target="_blank"
                                            startIcon={<VideoLibrary />}
                                        >
                                            View Video
                                        </Button>
                                    </TableCell>
                                    <TableCell align="center">
                                        <Tooltip title={topic.isPublished ? "Published" : "Draft"}>
                                            <Chip
                                                label={getPublishStatusLabel(topic.isPublished)}
                                                color={getPublishStatusColor(topic.isPublished)}
                                                size="small"
                                                icon={topic.isPublished ? <CheckCircle /> : <Cancel />}
                                            />
                                        </Tooltip>
                                    </TableCell>
                                    <TableCell align="right">
                                        <Stack direction="row" spacing={1} justifyContent="flex-end" alignItems="center">
                                            {/* Publish/Unpublish Switch */}
                                            <Tooltip title={topic.isPublished ? "Unpublish" : "Publish"}>
                                                <Switch
                                                    checked={topic.isPublished}
                                                    onChange={() => handlePublishToggle(topic)}
                                                    color="success"
                                                    size="small"
                                                    disabled={publishing}
                                                />
                                            </Tooltip>

                                            <Button
                                                variant="contained"
                                                size="small"
                                                onClick={() =>
                                                    navigate(
                                                        `/trainer/dashboard/courses/topic/${courseId}/${topic._id}/quizzes`
                                                    )
                                                }
                                            >
                                                Quiz
                                            </Button>

                                            <IconButton
                                                color="primary"
                                                size="small"
                                                onClick={() =>
                                                    navigate(
                                                        `/trainer/dashboard/courses/topic/edit/${courseId}/${topic._id}`
                                                    )
                                                }
                                            >
                                                <Edit />
                                            </IconButton>

                                            <IconButton
                                                color="error"
                                                size="small"
                                                onClick={(e) => handleMenuOpen(e, topic)}
                                            >
                                                <MoreVert />
                                            </IconButton>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Footer */}
            {topics.length > 0 && (
                <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Typography variant="caption" color="text.secondary">
                            Showing {filteredTopics.length} of {topics.length} topics
                        </Typography>
                        <Chip
                            label={`${topics.filter(t => t.isPublished).length} Published`}
                            size="small"
                            color="success"
                        />
                        <Chip
                            label={`${topics.filter(t => !t.isPublished).length} Draft`}
                            size="small"
                            color="default"
                        />
                    </Stack>
                    <Button
                        size="small"
                        startIcon={<Refresh />}
                        onClick={getTopics}
                    >
                        Refresh
                    </Button>
                </Box>
            )}

            {/* Action Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem
                    onClick={() => {
                        handleMenuClose();
                        navigate(`/trainer/dashboard/courses/topic/edit/${courseId}/${selectedTopic?._id}`);
                    }}
                >
                    <Edit sx={{ mr: 1, fontSize: 20 }} /> Edit
                </MenuItem>
                <MenuItem
                    onClick={() => {
                        handleMenuClose();
                        setDeleteDialogOpen(true);
                    }}
                    sx={{ color: "error.main" }}
                >
                    <Delete sx={{ mr: 1, fontSize: 20 }} /> Delete
                </MenuItem>
            </Menu>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle>
                    <Typography variant="h6" fontWeight="600">
                        Delete Topic
                    </Typography>
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" color="text.secondary">
                        Are you sure you want to delete "{selectedTopic?.topicName}"?
                        <br />
                        <br />
                        This action cannot be undone. All associated quizzes and student progress will also be removed.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleDelete}
                    >
                        Delete Topic
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Bulk Upload Dialog */}
            <Dialog
                open={bulkUploadOpen}
                onClose={() => setBulkUploadOpen(false)}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: 2, maxHeight: "90vh" },
                }}
            >
                <DialogTitle>
                    <Typography variant="h6" fontWeight="600">
                        Bulk Upload Topics
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Uploaded topics will be created as drafts. Publish them individually.
                    </Typography>
                </DialogTitle>
                <DialogContent dividers>
                    <BulkTopicUpload
                        courseId={courseId}
                        onUploadComplete={handleBulkUploadSuccess}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setBulkUploadOpen(false)}>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default CourseTopics;