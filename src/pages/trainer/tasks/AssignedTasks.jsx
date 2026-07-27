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
    Alert,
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
    Task as TaskIcon,
    FileUpload,
    Download,
    TableChart,
    FactCheck
} from "@mui/icons-material";
import API from "../../../api/API";
import * as XLSX from "xlsx";

const AssignedTasks = ({ tasks, batches, templates, onRefresh, onSelectTask, setSuccessMessage, setErrorMessage }) => {
    const theme = useTheme();
    const [taskDialogOpen, setTaskDialogOpen] = useState(false);
    const [excelDialogOpen, setExcelDialogOpen] = useState(false);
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

    const [excelTask, setExcelTask] = useState({
        title: "",
        description: "",
        batch: "",
        dueDate: "",
        maxMarks: "100"
    });
    const [excelFile, setExcelFile] = useState(null);
    const [googleSheetUrl, setGoogleSheetUrl] = useState("");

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

    const handleCreateTaskWithExcel = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        if (!excelFile && !googleSheetUrl.trim()) {
            setErrorMessage("Please select an Excel/CSV file OR enter a Google Sheets URL.");
            return;
        }

        setSubmitting(true);

        try {
            const formData = new FormData();
            formData.append("title", excelTask.title);
            formData.append("description", excelTask.description);
            formData.append("batch", excelTask.batch);
            formData.append("dueDate", excelTask.dueDate);
            formData.append("maxMarks", excelTask.maxMarks);
            if (googleSheetUrl.trim()) {
                formData.append("googleSheetUrl", googleSheetUrl.trim());
            }
            if (excelFile) {
                formData.append("excel", excelFile);
            }

            const res = await API.post("/trainer/tasks/import-excel", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            setSuccessMessage(res.data.message || "Task & Submissions created successfully!");
            setExcelDialogOpen(false);
            setExcelTask({
                title: "",
                description: "",
                batch: "",
                dueDate: "",
                maxMarks: "100"
            });
            setExcelFile(null);
            setGoogleSheetUrl("");
            if (onRefresh) onRefresh();
        } catch (err) {
            setErrorMessage(err.response?.data?.message || "Failed to import task.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDownloadSampleExcel = () => {
        const sampleData = [
            {
                "Name": "John Doe",
                "Email": "john@example.com",
                "Batch": "Full Stack Web Dev",
                "Github Link": "https://github.com/johndoe/my-project",
                "Deployment Link (Vercel)": "https://my-project.vercel.app",
                "Linkedin Link": "https://linkedin.com/in/johndoe"
            },
            {
                "Name": "Jane Smith",
                "Email": "jane@example.com",
                "Batch": "Full Stack Web Dev",
                "Github Link": "https://github.com/janesmith/portfolio",
                "Deployment Link (Vercel)": "https://portfolio-jane.vercel.app",
                "Linkedin Link": "https://linkedin.com/in/janesmith"
            }
        ];
        const ws = XLSX.utils.json_to_sheet(sampleData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Showcase Projects");
        XLSX.writeFile(wb, "Student_Showcase_Sample.xlsx");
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
                <Stack direction="row" spacing={1.5}>
                    <Button
                        variant="outlined"
                        color="primary"
                        startIcon={<FileUpload />}
                        onClick={() => setExcelDialogOpen(true)}
                        sx={{ borderRadius: 2 }}
                    >
                        Import Task from Excel
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => setTaskDialogOpen(true)}
                        sx={{ borderRadius: 2 }}
                    >
                        Assign New Task
                    </Button>
                </Stack>
            </Stack>

            {tasks.length === 0 ? (
                <Card sx={{ p: 5, textAlign: "center", color: "text.secondary", borderRadius: 3, boxShadow: "none", border: `1px solid ${theme.palette.divider}` }}>
                    <TaskIcon sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                    <Typography>No tasks assigned yet. Click "Assign New Task" or "Import Task from Excel" to begin.</Typography>
                </Card>
            ) : (
                <Grid container spacing={3}>
                    {tasks.map((task) => (
                        <Grid size={{ xs: 12, md: 6, lg: 4 }} key={task._id}>
                            <Card sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}`, height: "100%", display: "flex", flexDirection: "column", boxShadow: "none" }}>
                                <CardContent sx={{ flex: 1 }}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
                                        <Typography
                                            variant="subtitle1"
                                            fontWeight={700}
                                            onClick={() => onSelectTask && onSelectTask(task._id)}
                                            sx={{ cursor: "pointer", "&:hover": { color: "primary.main" } }}
                                        >
                                            {task.title}
                                        </Typography>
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
                                <Box sx={{ p: 1.5, px: 2, bgcolor: alpha(theme.palette.primary.main, 0.02), display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <Typography variant="caption" color="primary" fontWeight={600}>
                                        {task.fields?.length} fields defined
                                    </Typography>
                                    <Button
                                        size="small"
                                        variant="contained"
                                        startIcon={<FactCheck sx={{ fontSize: 16 }} />}
                                        onClick={() => onSelectTask && onSelectTask(task._id)}
                                        sx={{ borderRadius: 1.5, textTransform: "none", fontSize: "0.75rem", py: 0.4 }}
                                    >
                                        View Submissions
                                    </Button>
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

            {/* Excel & Google Sheets Import Dialog */}
            <Dialog open={excelDialogOpen} onClose={() => setExcelDialogOpen(false)} maxWidth="sm" fullWidth>
                <form onSubmit={handleCreateTaskWithExcel}>
                    <DialogTitle>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="h6" fontWeight={700}>Import Task from Excel or Google Sheets</Typography>
                            <Button size="small" variant="text" startIcon={<Download />} onClick={handleDownloadSampleExcel}>
                                Sample Template
                            </Button>
                        </Stack>
                    </DialogTitle>
                    <DialogContent>
                        <Stack spacing={2} sx={{ mt: 1 }}>
                            <Alert severity="info" sx={{ borderRadius: 2 }}>
                                Columns required: <strong>Name</strong>, <strong>Email</strong>, <strong>Batch</strong>, <strong>Github Link</strong>, <strong>Deployment Link (Vercel)</strong>, <strong>Linkedin Link</strong>.
                            </Alert>
                            <TextField
                                label="Task Title"
                                fullWidth
                                required
                                value={excelTask.title}
                                onChange={(e) => setExcelTask({ ...excelTask, title: e.target.value })}
                                placeholder="e.g. Fullstack MERN Capstone Projects"
                            />
                            <TextField
                                label="Task Description (Optional)"
                                fullWidth
                                multiline
                                rows={2}
                                value={excelTask.description}
                                onChange={(e) => setExcelTask({ ...excelTask, description: e.target.value })}
                            />
                            <TextField
                                select
                                label="Target Batch"
                                fullWidth
                                required
                                value={excelTask.batch}
                                onChange={(e) => setExcelTask({ ...excelTask, batch: e.target.value })}
                            >
                                {batches.map(b => <MenuItem key={b._id} value={b._id}>{b.name} ({b.code})</MenuItem>)}
                            </TextField>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        label="Due Date & Time"
                                        type="datetime-local"
                                        fullWidth
                                        required
                                        InputLabelProps={{ shrink: true }}
                                        value={excelTask.dueDate}
                                        onChange={(e) => setExcelTask({ ...excelTask, dueDate: e.target.value })}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        label="Max Marks"
                                        type="number"
                                        fullWidth
                                        required
                                        value={excelTask.maxMarks}
                                        onChange={(e) => setExcelTask({ ...excelTask, maxMarks: e.target.value })}
                                    />
                                </Grid>
                            </Grid>

                            <Divider sx={{ my: 0.5 }}>
                                <Chip label="Option A: Paste Google Sheets Link" size="small" />
                            </Divider>

                            <TextField
                                label="Google Sheets Shareable Link"
                                fullWidth
                                value={googleSheetUrl}
                                onChange={(e) => setGoogleSheetUrl(e.target.value)}
                                placeholder="https://docs.google.com/spreadsheets/d/1ABC.../edit"
                                helperText="Ensure General Access in Google Sheets is set to 'Anyone with the link can view'"
                            />

                            <Divider sx={{ my: 0.5 }}>
                                <Chip label="OR Option B: Upload Excel / CSV File" size="small" />
                            </Divider>

                            <Box sx={{ p: 2, border: `1px dashed ${theme.palette.primary.main}`, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.02), textAlign: "center" }}>
                                <TableChart color="primary" sx={{ fontSize: 32, mb: 0.5, opacity: 0.8 }} />
                                <Typography variant="body2" fontWeight={600} gutterBottom>
                                    Select Excel File (.xlsx, .xls, .csv)
                                </Typography>
                                <Button
                                    variant="contained"
                                    component="label"
                                    size="small"
                                    startIcon={<FileUpload />}
                                    sx={{ mt: 1, borderRadius: 2 }}
                                >
                                    Choose Excel File
                                    <input
                                        type="file"
                                        hidden
                                        accept=".xlsx, .xls, .csv"
                                        onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) {
                                                setExcelFile(e.target.files[0]);
                                            }
                                        }}
                                    />
                                </Button>
                                {excelFile && (
                                    <Typography variant="caption" color="primary" fontWeight={700} display="block" sx={{ mt: 1.5 }}>
                                        Selected File: {excelFile.name} ({(excelFile.size / 1024).toFixed(1)} KB)
                                    </Typography>
                                )}
                            </Box>
                        </Stack>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setExcelDialogOpen(false)}>Cancel</Button>
                        <Button type="submit" variant="contained" disabled={submitting || (!excelFile && !googleSheetUrl.trim())}>
                            {submitting ? "Importing..." : "Upload & Create Task"}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default AssignedTasks;
