import React, { useState } from "react";
import {
    Box,
    Grid,
    Card,
    CardContent,
    Stack,
    Avatar,
    Typography,
    Divider,
    Button,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Chip,
    alpha,
    useTheme
} from "@mui/material";
import {
    Add,
    Delete,
    Groups,
    CalendarMonth,
    Grade,
    PhotoCamera,
    Task as TaskIcon
} from "@mui/icons-material";
import API from "../../../api/API";

const AssignedTasks = ({ tasks, batches, templates, onRefresh, setSuccessMessage, setErrorMessage }) => {
    const theme = useTheme();
    const [taskDialogOpen, setTaskDialogOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [selectedImages, setSelectedImages] = useState([]);
    const [newTask, setNewTask] = useState({
        title: "",
        description: "",
        batch: "",
        dueDate: "",
        maxMarks: "100",
        templateId: ""
    });

    const handleCreateTask = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setSubmitting(true);

        try {
            const formData = new FormData();
            formData.append("title", newTask.title);
            formData.append("description", newTask.description);
            formData.append("batch", newTask.batch);
            formData.append("dueDate", newTask.dueDate);
            formData.append("maxMarks", newTask.maxMarks);
            formData.append("templateId", newTask.templateId);

            selectedImages.forEach((image) => {
                formData.append("images", image);
            });

            await API.post("/trainer/tasks", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            setSuccessMessage("Task assigned successfully!");
            setTaskDialogOpen(false);
            setNewTask({
                title: "",
                description: "",
                batch: "",
                dueDate: "",
                maxMarks: "100",
                templateId: ""
            });
            setSelectedImages([]);
            if (onRefresh) onRefresh();
        } catch (err) {
            setErrorMessage(err.response?.data?.message || "Failed to assign task.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task? All student submissions will also be deleted.")) return;
        try {
            await API.delete(`/trainer/tasks/${id}`);
            setSuccessMessage("Task deleted successfully.");
            if (onRefresh) onRefresh();
        } catch (err) {
            setErrorMessage("Failed to delete task.");
        }
    };

    return (
        <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="subtitle1" fontWeight={700}>Active Tasks</Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => setTaskDialogOpen(true)}
                    sx={{ borderRadius: 2 }}
                >
                    Assign New Task
                </Button>
            </Stack>

            {tasks.length === 0 ? (
                <Card sx={{ p: 5, textAlign: "center", color: "text.secondary", borderRadius: 3, boxShadow: "none", border: `1px solid ${theme.palette.divider}` }}>
                    <TaskIcon sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                    <Typography>No tasks assigned yet. Click "Assign New Task" to begin.</Typography>
                </Card>
            ) : (
                <Grid container spacing={3}>
                    {tasks.map((task) => (
                        <Grid size={{ xs: 12, md: 6, lg: 4 }} key={task._id}>
                            <Card sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}`, height: "100%", display: "flex", flexDirection: "column", boxShadow: "none" }}>
                                <CardContent sx={{ flex: 1 }}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
                                        <Typography variant="subtitle1" fontWeight={700}>{task.title}</Typography>
                                        <IconButton color="error" size="small" onClick={() => handleDeleteTask(task._id)}>
                                            <Delete fontSize="small" />
                                        </IconButton>
                                    </Stack>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, height: 60, overflow: "hidden" }}>
                                        {task.description || "No description provided."}
                                    </Typography>
                                    <Stack spacing={1}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Groups fontSize="small" color="action" />
                                            <Typography variant="caption" color="text.secondary">
                                                Batch: <strong>{task.batch?.name} ({task.batch?.code})</strong>
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <CalendarMonth fontSize="small" color="action" />
                                            <Typography variant="caption" color="text.secondary">
                                                Due Date: <strong>{new Date(task.dueDate).toLocaleString()}</strong>
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Grade fontSize="small" color="action" />
                                            <Typography variant="caption" color="text.secondary">
                                                Max Marks: <strong>{task.maxMarks}</strong>
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                    
                                    {task.images && task.images.length > 0 && (
                                        <Box sx={{ mt: 2 }}>
                                            <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" mb={1}>
                                                Reference Images ({task.images.length}):
                                            </Typography>
                                            <Grid container spacing={1}>
                                                {task.images.map((img, idx) => {
                                                    const imgUrl = `${API.defaults.baseURL.replace(/\/api$/, "")}${img}`;
                                                    return (
                                                        <Grid size={{ xs: 4 }} key={idx}>
                                                            <Box
                                                                component="img"
                                                                src={imgUrl}
                                                                alt={`Reference ${idx + 1}`}
                                                                sx={{
                                                                    width: "100%",
                                                                    height: 50,
                                                                    objectFit: "cover",
                                                                    borderRadius: 1.5,
                                                                    border: `1px solid ${theme.palette.divider}`,
                                                                    cursor: "pointer",
                                                                    "&:hover": { opacity: 0.8 }
                                                                }}
                                                                onClick={() => window.open(imgUrl, "_blank")}
                                                            />
                                                        </Grid>
                                                    );
                                                })}
                                            </Grid>
                                        </Box>
                                    )}
                                </CardContent>
                                <Divider />
                                <Box sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
                                    <Typography variant="caption" color="primary" fontWeight={600}>
                                        Forms template: {task.fields?.length} fields defined
                                    </Typography>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Task Creation Dialog */}
            <Dialog open={taskDialogOpen} onClose={() => setTaskDialogOpen(false)} maxWidth="sm" fullWidth>
                <form onSubmit={handleCreateTask}>
                    <DialogTitle>Assign New Task</DialogTitle>
                    <DialogContent>
                        <Stack spacing={2} sx={{ mt: 1 }}>
                            <TextField
                                label="Task Title"
                                fullWidth
                                required
                                value={newTask.title}
                                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                            />
                            <TextField
                                label="Task Description (Optional)"
                                fullWidth
                                multiline
                                rows={3}
                                value={newTask.description}
                                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                            />
                            <TextField
                                select
                                label="Target Batch"
                                fullWidth
                                required
                                value={newTask.batch}
                                onChange={(e) => setNewTask({ ...newTask, batch: e.target.value })}
                            >
                                {batches.map(b => <MenuItem key={b._id} value={b._id}>{b.name}</MenuItem>)}
                            </TextField>
                            <TextField
                                select
                                label="Submission Form Template"
                                fullWidth
                                required
                                value={newTask.templateId}
                                onChange={(e) => setNewTask({ ...newTask, templateId: e.target.value })}
                                helperText="Select a template structure that students must fill out."
                            >
                                {templates.map(t => <MenuItem key={t._id} value={t._id}>{t.name}</MenuItem>)}
                            </TextField>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        label="Due Date & Time"
                                        type="datetime-local"
                                        fullWidth
                                        required
                                        InputLabelProps={{ shrink: true }}
                                        value={newTask.dueDate}
                                        onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        label="Max Marks"
                                        type="number"
                                        fullWidth
                                        required
                                        value={newTask.maxMarks}
                                        onChange={(e) => setNewTask({ ...newTask, maxMarks: e.target.value })}
                                    />
                                </Grid>
                            </Grid>
                            
                            <Box sx={{ mt: 1 }}>
                                <Typography variant="subtitle2" fontWeight={600} mb={1}>
                                    Reference Images (Max 5)
                                </Typography>
                                <Button
                                    variant="outlined"
                                    component="label"
                                    size="small"
                                    startIcon={<PhotoCamera />}
                                    sx={{ borderRadius: 2 }}
                                >
                                    Choose Images
                                    <input
                                        type="file"
                                        hidden
                                        multiple
                                        accept="image/*"
                                        onChange={(e) => {
                                            const files = Array.from(e.target.files);
                                            if (files.length + selectedImages.length > 5) {
                                                alert("You can upload a maximum of 5 images");
                                                return;
                                            }
                                            setSelectedImages([...selectedImages, ...files]);
                                        }}
                                    />
                                </Button>
                                <Stack direction="row" spacing={1} flexWrap="wrap" mt={1}>
                                    {selectedImages.map((file, idx) => (
                                        <Chip
                                            key={idx}
                                            label={file.name}
                                            onDelete={() => {
                                                setSelectedImages(selectedImages.filter((_, i) => i !== idx));
                                            }}
                                            size="small"
                                        />
                                    ))}
                                </Stack>
                            </Box>
                        </Stack>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setTaskDialogOpen(false)}>Cancel</Button>
                        <Button type="submit" variant="contained" disabled={submitting}>Assign</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default AssignedTasks;
