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
    useTheme,
    alpha,
} from "@mui/material";

import {
    Edit,
    Delete,
    Add,
    FileUpload,
    Download,
    VideoLibrary,
    Search as SearchIcon,
    Refresh,
    CheckCircle,
    Cancel,
    MenuBook,
    DragIndicator
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useSnackbar } from "../../context/SnackbarContext";
import BulkTopicUpload from "./BulkTopicUpload";
import API from "../../api/API";

function CourseTopics() {
    const navigate = useNavigate();
    const { courseId } = useParams();
    const { showSnackbar } = useSnackbar();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const [topics, setTopics] = useState([]);
    const [filteredTopics, setFilteredTopics] = useState([]);
    const [course, setCourse] = useState(null);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [topicToDelete, setTopicToDelete] = useState(null);
    const [bulkUploadOpen, setBulkUploadOpen] = useState(false);

    useEffect(() => {
        getCourseDetails();
        getTopics();
    }, [courseId]);

    useEffect(() => {
        const filtered = topics.filter((t) =>
            t.topicName.toLowerCase().includes(search.toLowerCase()) ||
            (t.description && t.description.toLowerCase().includes(search.toLowerCase()))
        );
        setFilteredTopics(filtered);
    }, [search, topics]);

    const getCourseDetails = async () => {
        try {
            const res = await API.get(`/trainer/courses/${courseId}`);
            setCourse(res.data.course);
        } catch (error) {
            console.error("Error fetching course details:", error);
        }
    };

    const getTopics = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/trainer/topics/course/${courseId}`);
            const fetchedTopics = response.data.topics || [];
            // Sort by order ascending
            fetchedTopics.sort((a, b) => a.order - b.order);
            setTopics(fetchedTopics);
            setFilteredTopics(fetchedTopics);
        } catch (error) {
            showSnackbar("Failed to load course topics", "error");
        } finally {
            setLoading(false);
        }
    };

    // Handle Drag & Drop Topic Reordering
    const handleDragEnd = async (result) => {
        if (!result.destination) return;
        const sourceIndex = result.source.index;
        const destIndex = result.destination.index;
        if (sourceIndex === destIndex) return;

        const reordered = Array.from(filteredTopics);
        const [moved] = reordered.splice(sourceIndex, 1);
        reordered.splice(destIndex, 0, moved);

        // Reassign 1-based order
        const updated = reordered.map((t, idx) => ({
            ...t,
            order: idx + 1
        }));

        setTopics(updated);
        setFilteredTopics(updated);

        try {
            const topicOrders = updated.map((t) => ({
                topicId: t._id,
                order: t.order
            }));
            await API.put("/trainer/topics/reorder", {
                courseId,
                topicOrders
            });
            showSnackbar("Topic order updated & saved! 🔄", "success");
        } catch (err) {
            showSnackbar("Failed to save topic order", "error");
            getTopics();
        }
    };

    const handleDelete = async () => {
        if (!topicToDelete) return;
        try {
            await API.delete(`/trainer/topics/${topicToDelete._id}`);
            showSnackbar("Topic deleted successfully", "success");
            setDeleteDialogOpen(false);
            setTopicToDelete(null);
            getTopics();
        } catch (error) {
            showSnackbar("Failed to delete topic", "error");
        }
    };

    const handleBulkUploadSuccess = () => {
        setBulkUploadOpen(false);
        showSnackbar("Bulk topics uploaded successfully!", "success");
        getTopics();
    };

    const getPublishStatusColor = (isPublished) => isPublished ? "success" : "default";
    const getPublishStatusLabel = (isPublished) => isPublished ? "Published" : "Draft";

    return (
        <Box sx={{ p: { xs: 2, md: 4 } }}>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
                <Box>
                    <Typography variant="h4" fontWeight="900" sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                        Course Topics & Modules
                    </Typography>
                    {course && (
                        <Typography variant="subtitle1" color="text.secondary">
                            {course.title} • {topics.length} Total Topics
                        </Typography>
                    )}
                </Box>

                <Stack direction="row" spacing={1.5} flexWrap="wrap">
                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={getTopics}
                        disabled={loading}
                        sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                    >
                        Refresh
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<FileUpload />}
                        onClick={() => setBulkUploadOpen(true)}
                        sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                    >
                        Bulk Upload Topics
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate(`/trainer/dashboard/courses/${courseId}/topics/add`)}
                        sx={{ bgcolor: "#0056D2", borderRadius: 2.5, textTransform: "none", fontWeight: 800, px: 3 }}
                    >
                        Add Topic
                    </Button>
                </Stack>
            </Box>

            {/* Drag & Drop Hint Banner */}
            <Alert severity="info" icon={<DragIndicator />} sx={{ mb: 3, borderRadius: 3, fontWeight: 600 }}>
                <strong>Drag & Drop Reordering Enabled:</strong> Click and drag the handle <DragIndicator sx={{ fontSize: 16, verticalAlign: "middle" }} /> to reorder topics. Click any topic row to open the Centralized Topic Management Hub.
            </Alert>

            {/* Search Bar */}
            <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search topics by name or description..."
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

            {/* Drag & Drop Reorderable Topics Table */}
            <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 3.5, border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`, overflow: "hidden" }}>
                <DragDropContext onDragEnd={handleDragEnd}>
                    <Table>
                        <TableHead sx={{ bgcolor: isDark ? "#0F172A" : "#F8FAFC" }}>
                            <TableRow>
                                <TableCell width={50} align="center">Reorder</TableCell>
                                <TableCell width={80}>Order</TableCell>
                                <TableCell>Topic Name</TableCell>
                                <TableCell>Description</TableCell>
                                <TableCell>Topic Mode</TableCell>
                                <TableCell align="center" width={140}>Publish Status</TableCell>
                            </TableRow>
                        </TableHead>

                        <Droppable droppableId="topics-droppable-list">
                            {(provided) => (
                                <TableBody ref={provided.innerRef} {...provided.droppableProps}>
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
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        filteredTopics.map((topic, index) => (
                                            <Draggable key={topic._id} draggableId={topic._id} index={index}>
                                                {(providedDraggable, snapshot) => (
                                                    <TableRow
                                                        ref={providedDraggable.innerRef}
                                                        {...providedDraggable.draggableProps}
                                                        hover
                                                        onClick={() =>
                                                            navigate(`/trainer/dashboard/courses/topic/${courseId}/${topic._id}/hub`)
                                                        }
                                                        sx={{
                                                            cursor: "pointer",
                                                            bgcolor: snapshot.isDragging
                                                                ? isDark ? "rgba(56, 189, 248, 0.15)" : "#E0F2FE"
                                                                : "inherit",
                                                            boxShadow: snapshot.isDragging ? "0 10px 25px rgba(0,0,0,0.2)" : "none"
                                                        }}
                                                    >
                                                        {/* Drag Handle */}
                                                        <TableCell
                                                            align="center"
                                                            onClick={(e) => e.stopPropagation()}
                                                            {...providedDraggable.dragHandleProps}
                                                            sx={{ cursor: "grab", "&:active": { cursor: "grabbing" } }}
                                                        >
                                                            <DragIndicator sx={{ color: "text.secondary", fontSize: 20 }} />
                                                        </TableCell>

                                                        <TableCell>
                                                            <Chip
                                                                label={`#${topic.order}`}
                                                                size="small"
                                                                color="primary"
                                                                variant="outlined"
                                                                sx={{ fontWeight: 800 }}
                                                            />
                                                        </TableCell>
                                                        <TableCell>
                                                            <Typography
                                                                fontWeight="800"
                                                                sx={{
                                                                    color: "primary.main",
                                                                    "&:hover": { textDecoration: "underline" }
                                                                }}
                                                            >
                                                                {topic.topicName}
                                                            </Typography>
                                                        </TableCell>
                                                        <TableCell>
                                                            <Typography
                                                                variant="body2"
                                                                color="text.secondary"
                                                                sx={{
                                                                    maxWidth: 360,
                                                                    overflow: "hidden",
                                                                    textOverflow: "ellipsis",
                                                                    whiteSpace: "nowrap",
                                                                }}
                                                            >
                                                                {topic.description || "No description provided."}
                                                            </Typography>
                                                        </TableCell>
                                                        <TableCell>
                                                            {topic.videoUrl ? (
                                                                <Chip
                                                                    label="🎥 Video & Notes"
                                                                    size="small"
                                                                    color="primary"
                                                                    sx={{ fontWeight: 800 }}
                                                                />
                                                            ) : (
                                                                <Chip
                                                                    label="📖 Notes Only"
                                                                    size="small"
                                                                    variant="outlined"
                                                                    color="info"
                                                                    sx={{ fontWeight: 800 }}
                                                                />
                                                            )}
                                                        </TableCell>
                                                        <TableCell align="center">
                                                            <Chip
                                                                label={getPublishStatusLabel(topic.isPublished)}
                                                                color={getPublishStatusColor(topic.isPublished)}
                                                                size="small"
                                                                icon={topic.isPublished ? <CheckCircle /> : <Cancel />}
                                                                sx={{ fontWeight: 800 }}
                                                            />
                                                        </TableCell>
                                                    </TableRow>
                                                )}
                                            </Draggable>
                                        ))
                                    )}
                                    {provided.placeholder}
                                </TableBody>
                            )}
                        </Droppable>
                    </Table>
                </DragDropContext>
            </TableContainer>

            {/* Footer */}
            {topics.length > 0 && (
                <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                        Showing {filteredTopics.length} of {topics.length} topics
                    </Typography>
                    <Chip
                        label={`${topics.filter(t => t.isPublished).length} Published`}
                        color="success"
                        size="small"
                        variant="outlined"
                        sx={{ fontWeight: 800 }}
                    />
                </Box>
            )}

            {/* Bulk Upload Dialog */}
            <Dialog
                open={bulkUploadOpen}
                onClose={() => setBulkUploadOpen(false)}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: 3, maxHeight: "90vh" },
                }}
            >
                <DialogTitle>
                    <Typography variant="h6" fontWeight="800">
                        Bulk Upload Topics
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