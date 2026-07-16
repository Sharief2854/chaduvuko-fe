import React, { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Tabs,
    Tab,
    Typography,
    Stack,
    Grid,
    Card,
    CardContent,
    Button,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Divider,
    Alert,
    Chip,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Tooltip,
    useTheme,
    alpha,
    CircularProgress
} from "@mui/material";
import {
    Assignment,
    CheckCircle,
    CalendarMonth,
    FactCheck,
    Send,
    HourglassEmpty,
    PendingActions,
    Launch,
    Message,
    Quiz
} from "@mui/icons-material";
import API from "../../../api/API";

const StudentTasks = () => {
    const theme = useTheme();
    const [activeTab, setActiveTab] = useState(0);

    const [tasks, setTasks] = useState([]);
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // Submit dialog state
    const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [submitData, setSubmitData] = useState({
        answers: {}, // Key: field label, Value: input value
        comments: ""
    });

    // View Submission dialog state
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [selectedSubmission, setSelectedSubmission] = useState(null);

    useEffect(() => {
        fetchStudentData();
    }, [activeTab]);

    const fetchStudentData = async () => {
        try {
            setLoading(true);
            setError("");
            if (activeTab === 0) {
                const res = await API.get("/student/tasks");
                setTasks(res.data.data || []);
            } else {
                const res = await API.get("/student/tasks/submissions");
                setSubmissions(res.data.data || []);
            }
        } catch (err) {
            setError("Failed to fetch tasks/submissions data.");
        } finally {
            setLoading(false);
        }
    };

    const handleOpenSubmitDialog = (task) => {
        setSelectedTask(task);
        // Initialize fields
        const initialAnswers = {};
        task.fields.forEach(f => {
            initialAnswers[f.label] = "";
        });
        setSubmitData({ answers: initialAnswers, comments: "" });
        setSubmitDialogOpen(true);
    };

    const handleAnswerChange = (label, value) => {
        setSubmitData({
            ...submitData,
            answers: {
                ...submitData.answers,
                [label]: value
            }
        });
    };

    const handleSubmitTask = async (e) => {
        e.preventDefault();
        setError("");

        // Validate required fields
        const missingFields = selectedTask.fields.filter(f => f.required && !submitData.answers[f.label]?.trim());
        if (missingFields.length > 0) {
            return setError(`Please fill out all required fields: ${missingFields.map(f => f.label).join(", ")}`);
        }

        // Map answers object to backend array structure: [{ label, value }]
        const answersArray = Object.keys(submitData.answers).map(label => ({
            label,
            value: submitData.answers[label]
        }));

        try {
            setSubmitting(true);
            await API.post(`/student/tasks/${selectedTask._id}/submit`, {
                answers: answersArray,
                comments: submitData.comments
            });
            setSuccessMessage("Task submitted successfully!");
            setSubmitDialogOpen(false);
            fetchStudentData();
        } catch (err) {
            setError(err.response?.data?.message || "Failed to submit task.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 4 } }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: "-0.02em" }}>
                        Tasks & Projects
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        Complete assignments and submit your work for grading.
                    </Typography>
                </Box>
            </Stack>

            {successMessage && (
                <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccessMessage("")}>
                    {successMessage}
                </Alert>
            )}

            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                    {error}
                </Alert>
            )}

            <Paper sx={{ borderRadius: 3, overflow: "hidden", mb: 4 }}>
                <Tabs
                    value={activeTab}
                    onChange={(e, val) => setActiveTab(val)}
                    indicatorColor="primary"
                    textColor="primary"
                    variant="fullWidth"
                >
                    <Tab label="Assigned Tasks" icon={<PendingActions />} iconPosition="start" />
                    <Tab label="My Submissions" icon={<FactCheck />} iconPosition="start" />
                </Tabs>
            </Paper>

            {/* TAB 0: Assigned Tasks */}
            {activeTab === 0 && (
                <Box>
                    {loading ? (
                        <Box display="flex" justifyContent="center" py={5}><CircularProgress /></Box>
                    ) : tasks.length === 0 ? (
                        <Paper sx={{ p: 5, textAlign: "center", color: "text.secondary", borderRadius: 3 }}>
                            <Assignment sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                            <Typography>No tasks assigned to your batch yet.</Typography>
                        </Paper>
                    ) : (
                        <Grid container spacing={3}>
                            {tasks.map((task) => {
                                const isSubmitted = !!task.submission;
                                const isOverdue = new Date() > new Date(task.dueDate);

                                return (
                                    <Grid size={{ xs: 12, md: 6 }} key={task._id}>
                                        <Card
                                            sx={{
                                                borderRadius: 4,
                                                border: `1px solid ${theme.palette.divider}`,
                                                display: "flex",
                                                flexDirection: "column",
                                                height: "100%",
                                                boxShadow: "none",
                                                transition: "all 0.25s ease",
                                                "&:hover": {
                                                    transform: "translateY(-4px)",
                                                    boxShadow: "0 12px 30px rgba(0,0,0,0.04)",
                                                    borderColor: theme.palette.primary.main
                                                }
                                            }}
                                        >
                                            <CardContent sx={{ p: 3, flex: 1 }}>
                                                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                                                    <Typography variant="subtitle1" fontWeight={800} sx={{ mr: 2, lineHeight: 1.3 }}>
                                                        {task.title}
                                                    </Typography>
                                                    <Stack spacing={0.5} alignItems="flex-end">
                                                        <Chip
                                                            label={isSubmitted ? "Submitted" : isOverdue ? "Overdue" : "Pending"}
                                                            color={isSubmitted ? "success" : isOverdue ? "error" : "warning"}
                                                            size="small"
                                                            sx={{ fontWeight: 700, borderRadius: 1.5 }}
                                                        />
                                                        {isSubmitted && (
                                                            task.submission?.isApproved ? (
                                                                <Chip
                                                                    label="Approved"
                                                                    color="success"
                                                                    size="small"
                                                                    variant="soft"
                                                                    sx={{ fontWeight: 700, fontSize: "0.7rem" }}
                                                                />
                                                            ) : (
                                                                <Chip
                                                                    label="Not Approved"
                                                                    color="default"
                                                                    size="small"
                                                                    variant="soft"
                                                                    sx={{ fontWeight: 600, fontSize: "0.7rem" }}
                                                                />
                                                            )
                                                        )}
                                                    </Stack>
                                                </Stack>
                                                <Typography variant="body2" color="text.secondary" paragraph>
                                                    {task.description || "No description provided."}
                                                </Typography>
                                                <Stack spacing={1} sx={{ mt: 2 }}>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <CalendarMonth fontSize="small" color="action" />
                                                        <Typography variant="caption" color="text.secondary">
                                                            Due Date: <strong>{new Date(task.dueDate).toLocaleString()}</strong>
                                                        </Typography>
                                                    </Stack>
                                                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        <Quiz fontSize="small" color="action" />
                                                        <Typography variant="caption" color="text.secondary">
                                                            Max Marks: <strong>{task.maxMarks}</strong>
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                                
                                                {task.images && task.images.length > 0 && (
                                                    <Box sx={{ mt: 3 }}>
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
                                                                                height: 60,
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
                                            <Box sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.01), display: "flex", justifyContent: "flex-end" }}>
                                                {isSubmitted ? (
                                                    <Button
                                                        variant="outlined"
                                                        startIcon={<CheckCircle color="success" />}
                                                        onClick={() => {
                                                            setSelectedSubmission({ ...task.submission, task });
                                                            setViewDialogOpen(true);
                                                        }}
                                                        sx={{ borderRadius: 2 }}
                                                    >
                                                        View Submission
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        variant="contained"
                                                        startIcon={<Send />}
                                                        onClick={() => handleOpenSubmitDialog(task)}
                                                        sx={{ borderRadius: 2 }}
                                                    >
                                                        Submit Work
                                                    </Button>
                                                )}
                                            </Box>
                                        </Card>
                                    </Grid>
                                );
                            })}
                        </Grid>
                    )}
                </Box>
            )}

            {/* TAB 1: Submissions */}
            {activeTab === 1 && (
                <Box>
                    {loading ? (
                        <Box display="flex" justifyContent="center" py={5}><CircularProgress /></Box>
                    ) : submissions.length === 0 ? (
                        <Paper sx={{ p: 5, textAlign: "center", color: "text.secondary", borderRadius: 3 }}>
                            <FactCheck sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                            <Typography>You have not submitted any tasks yet.</Typography>
                        </Paper>
                    ) : (
                        <TableContainer component={Paper} sx={{ borderRadius: 4, boxShadow: "none", border: `1px solid ${theme.palette.divider}`, overflowX: "auto" }}>
                            <Table>
                                <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
                                    <TableRow>
                                        <TableCell>Task</TableCell>
                                        <TableCell>Submitted At</TableCell>
                                        <TableCell align="center">Status</TableCell>
                                        <TableCell align="center">Score</TableCell>
                                        <TableCell align="right">Details</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {submissions.map((sub) => (
                                        <TableRow key={sub._id}>
                                            <TableCell>
                                                <Typography variant="body2" fontWeight={600}>{sub.task?.title}</Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    Grader: {sub.task?.trainer?.name}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>{new Date(sub.submittedAt).toLocaleString()}</TableCell>
                                            <TableCell align="center">
                                                <Chip
                                                    label={sub.status.toUpperCase()}
                                                    color={sub.status === "graded" ? "success" : sub.status === "late" ? "error" : "warning"}
                                                    size="small"
                                                    sx={{ fontWeight: 600 }}
                                                />
                                            </TableCell>
                                            <TableCell align="center">
                                                {sub.status === "graded" ? `${sub.marks} / ${sub.task?.maxMarks}` : `- / ${sub.task?.maxMarks}`}
                                            </TableCell>
                                            <TableCell align="right">
                                                <Tooltip title="View feedback & submission details">
                                                    <IconButton
                                                        color="primary"
                                                        onClick={() => {
                                                            setSelectedSubmission(sub);
                                                            setViewDialogOpen(true);
                                                        }}
                                                    >
                                                        <Launch />
                                                    </IconButton>
                                                </Tooltip>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </Box>
            )}

            {/* Task Submission Form Dialog */}
            <Dialog open={submitDialogOpen} onClose={() => setSubmitDialogOpen(false)} maxWidth="sm" fullWidth>
                <form onSubmit={handleSubmitTask}>
                    <DialogTitle>Submit Task: {selectedTask?.title}</DialogTitle>
                    <DialogContent>
                        {selectedTask && (
                            <Stack spacing={2} sx={{ mt: 1 }}>
                                <Alert severity="info" sx={{ borderRadius: 2 }}>
                                    Fill out the submission template requested by the trainer.
                                </Alert>
                                {selectedTask.fields.map((field, idx) => (
                                    <Box key={idx}>
                                        {field.type === "textarea" ? (
                                            <TextField
                                                label={field.label}
                                                required={field.required}
                                                fullWidth
                                                multiline
                                                rows={4}
                                                value={submitData.answers[field.label] || ""}
                                                onChange={(e) => handleAnswerChange(field.label, e.target.value)}
                                            />
                                        ) : (
                                            <TextField
                                                label={field.label}
                                                required={field.required}
                                                fullWidth
                                                type={field.type === "url" ? "url" : "text"}
                                                value={submitData.answers[field.label] || ""}
                                                onChange={(e) => handleAnswerChange(field.label, e.target.value)}
                                                placeholder={field.type === "url" ? "https://..." : ""}
                                            />
                                        )}
                                    </Box>
                                ))}
                                <Divider />
                                <TextField
                                    label="Student Comments / Notes (Optional)"
                                    fullWidth
                                    multiline
                                    rows={2}
                                    value={submitData.comments}
                                    onChange={(e) => setSubmitData({ ...submitData, comments: e.target.value })}
                                />
                            </Stack>
                        )}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setSubmitDialogOpen(false)}>Cancel</Button>
                        <Button type="submit" variant="contained" disabled={submitting}>Submit Task</Button>
                    </DialogActions>
                </form>
            </Dialog>

            {/* View Submission Details Dialog */}
            <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Submission Details</DialogTitle>
                <DialogContent>
                    {selectedSubmission && (
                        <Stack spacing={2.5} sx={{ mt: 1 }}>
                            <Box>
                                <Typography variant="caption" color="text.secondary">Task Name</Typography>
                                <Typography variant="subtitle1" fontWeight={700}>{selectedSubmission.task?.title}</Typography>
                            </Box>
                            <Box>
                                <Typography variant="caption" color="text.secondary">Submitted At</Typography>
                                <Typography variant="body2">{new Date(selectedSubmission.submittedAt).toLocaleString()}</Typography>
                            </Box>
                            <Box>
                                <Typography variant="caption" color="text.secondary">Showcase Status</Typography>
                                <Box sx={{ mt: 0.5 }}>
                                    {selectedSubmission.isApproved ? (
                                        <Chip
                                            label="Approved for Public Showcase"
                                            color="success"
                                            size="small"
                                            sx={{ fontWeight: 700 }}
                                        />
                                    ) : (
                                        <Chip
                                            label="Not Approved for Showcase"
                                            color="default"
                                            size="small"
                                            sx={{ fontWeight: 600 }}
                                        />
                                    )}
                                </Box>
                            </Box>
                            <Divider />
                            <Typography variant="subtitle2" fontWeight={700}>Your Answers</Typography>
                            {selectedSubmission.answers?.map((ans, idx) => (
                                <Box key={idx} sx={{ p: 1.5, borderRadius: 2, bgcolor: "grey.50", border: `1px solid ${theme.palette.divider}` }}>
                                    <Typography variant="caption" color="text.secondary" fontWeight={600} display="block">
                                        {ans.label}
                                    </Typography>
                                    <Typography variant="body2" style={{ wordBreak: "break-all" }}>
                                        {ans.value.startsWith("http") ? (
                                            <a href={ans.value} target="_blank" rel="noopener noreferrer">
                                                {ans.value}
                                            </a>
                                        ) : ans.value}
                                    </Typography>
                                </Box>
                            ))}
                            {selectedSubmission.comments && (
                                <Box>
                                    <Typography variant="caption" color="text.secondary">Your Comments</Typography>
                                    <Typography variant="body2">{selectedSubmission.comments}</Typography>
                                </Box>
                            )}
                            <Divider />
                            <Box sx={{ p: 2, borderRadius: 3, bgcolor: selectedSubmission.status === "graded" ? alpha(theme.palette.success.main, 0.05) : "transparent", border: selectedSubmission.status === "graded" ? `1px solid ${alpha(theme.palette.success.main, 0.2)}` : "none" }}>
                                <Typography variant="subtitle2" fontWeight={700} color={selectedSubmission.status === "graded" ? "success.main" : "text.primary"}>
                                    Grading & Evaluation
                                </Typography>
                                {selectedSubmission.status === "graded" ? (
                                    <Stack spacing={1} sx={{ mt: 1 }}>
                                        <Typography variant="body2">
                                            Score: <strong>{selectedSubmission.marks} / {selectedSubmission.task?.maxMarks}</strong>
                                        </Typography>
                                        {selectedSubmission.comments && (
                                            <Box>
                                                <Typography variant="caption" color="text.secondary" display="block">Trainer Feedback:</Typography>
                                                <Typography variant="body2" sx={{ fontStyle: "italic" }}>
                                                    "{selectedSubmission.comments}"
                                                </Typography>
                                            </Box>
                                        )}
                                    </Stack>
                                ) : (
                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                                        <HourglassEmpty color="warning" fontSize="small" />
                                        <Typography variant="body2" color="text.secondary">
                                            Awaiting review and grading from trainer.
                                        </Typography>
                                    </Stack>
                                )}
                            </Box>
                        </Stack>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setViewDialogOpen(false)} variant="contained">Close</Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default StudentTasks;
