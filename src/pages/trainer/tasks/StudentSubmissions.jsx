import React, { useState } from "react";
import {
    Box,
    Paper,
    Grid,
    TextField,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    Tooltip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Stack,
    Typography,
    Divider,
    FormControlLabel,
    Checkbox,
    Button,
    alpha,
    useTheme
} from "@mui/material";
import {
    Grade,
    FactCheck,
    Launch,
    GitHub,
    OpenInNew
} from "@mui/icons-material";
import API from "../../../api/API";

const StudentSubmissions = ({ submissions, batches, tasks, filters, setFilters, onRefresh, setSuccessMessage, setErrorMessage }) => {
    const theme = useTheme();
    const [gradingDialogOpen, setGradingDialogOpen] = useState(false);
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [gradeData, setGradeData] = useState({
        marks: "",
        comments: "",
        isApproved: false
    });

    const handleToggleShowcaseApproval = async (id, isApproved) => {
        try {
            await API.put(`/trainer/tasks/submissions/${id}/approve`, { isApproved });
            setSuccessMessage("Showcase approval status updated!");
            if (onRefresh) onRefresh();
        } catch (err) {
            setErrorMessage(err.response?.data?.message || "Failed to update showcase approval status.");
        }
    };

    const handleGradeSubmission = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setSubmitting(true);
        try {
            await API.put(`/trainer/tasks/submissions/${selectedSubmission._id}/grade`, gradeData);
            setSuccessMessage("Submission graded successfully!");
            setGradingDialogOpen(false);
            if (onRefresh) onRefresh();
        } catch (err) {
            setErrorMessage("Failed to grade submission.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box>
            <Paper sx={{ p: 2, mb: 3, borderRadius: 3, boxShadow: "none", border: `1px solid ${theme.palette.divider}` }}>
                <Grid container spacing={2} alignItems="center">
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            select
                            fullWidth
                            size="small"
                            label="Filter by Batch"
                            value={filters.batch}
                            onChange={(e) => setFilters({ ...filters, batch: e.target.value })}
                        >
                            <MenuItem value="">All Batches</MenuItem>
                            {batches.map(b => <MenuItem key={b._id} value={b._id}>{b.name}</MenuItem>)}
                        </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            select
                            fullWidth
                            size="small"
                            label="Filter by Task"
                            value={filters.task}
                            onChange={(e) => setFilters({ ...filters, task: e.target.value })}
                        >
                            <MenuItem value="">All Tasks</MenuItem>
                            {tasks.map(t => <MenuItem key={t._id} value={t._id}>{t.title}</MenuItem>)}
                        </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            select
                            fullWidth
                            size="small"
                            label="Filter by Status"
                            value={filters.status}
                            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                        >
                            <MenuItem value="">All Submissions</MenuItem>
                            <MenuItem value="submitted">Submitted</MenuItem>
                            <MenuItem value="late">Late Submission</MenuItem>
                            <MenuItem value="graded">Graded</MenuItem>
                        </TextField>
                    </Grid>
                </Grid>
            </Paper>

            {submissions.length === 0 ? (
                <Paper sx={{ p: 5, textAlign: "center", color: "text.secondary", borderRadius: 3, boxShadow: "none", border: `1px solid ${theme.palette.divider}` }}>
                    <FactCheck sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                    <Typography>No student submissions found matching the criteria.</Typography>
                </Paper>
            ) : (
                <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: "none", border: `1px solid ${theme.palette.divider}` }}>
                    <Table>
                        <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
                            <TableRow>
                                <TableCell>Student</TableCell>
                                <TableCell>Task Assigned</TableCell>
                                <TableCell>Batch</TableCell>
                                <TableCell>Submitted At</TableCell>
                                <TableCell align="center">Status</TableCell>
                                <TableCell align="center">Showcase</TableCell>
                                <TableCell align="center">Grade / Max</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {submissions.map((sub) => (
                                <TableRow key={sub._id}>
                                    <TableCell>
                                        <Typography variant="body2" fontWeight={600}>{sub.student?.name}</Typography>
                                        <Typography variant="caption" color="text.secondary">{sub.student?.email}</Typography>
                                    </TableCell>
                                    <TableCell>{sub.task?.title}</TableCell>
                                    <TableCell>{sub.task?.batch?.name}</TableCell>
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
                                        <Tooltip title={sub.isApproved ? "Click to Unapprove Showcase" : "Click to Approve Showcase"}>
                                            <Chip
                                                label={sub.isApproved ? "Approved" : "Not Approved"}
                                                color={sub.isApproved ? "success" : "default"}
                                                size="small"
                                                onClick={() => handleToggleShowcaseApproval(sub._id, !sub.isApproved)}
                                                sx={{ fontWeight: 700, cursor: "pointer" }}
                                            />
                                        </Tooltip>
                                    </TableCell>
                                    <TableCell align="center">
                                        {sub.status === "graded" ? `${sub.marks} / ${sub.task?.maxMarks}` : `- / ${sub.task?.maxMarks}`}
                                    </TableCell>
                                    <TableCell align="right">
                                        <Tooltip title="Review & Grade">
                                            <IconButton
                                                color="primary"
                                                onClick={() => {
                                                    setSelectedSubmission(sub);
                                                    setGradeData({ 
                                                        marks: sub.marks || "", 
                                                        comments: sub.comments || "",
                                                        isApproved: sub.isApproved || false
                                                    });
                                                    setGradingDialogOpen(true);
                                                }}
                                            >
                                                <Grade />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* Grading Dialog */}
            <Dialog open={gradingDialogOpen} onClose={() => setGradingDialogOpen(false)} maxWidth="sm" fullWidth>
                <form onSubmit={handleGradeSubmission}>
                    <DialogTitle>Evaluate Submission</DialogTitle>
                    <DialogContent>
                        {selectedSubmission && (
                            <Stack spacing={2.5} sx={{ mt: 1 }}>
                                <Box>
                                    <Typography variant="caption" color="text.secondary" display="block">Student Detail</Typography>
                                    <Typography variant="body1" fontWeight={600}>
                                        {selectedSubmission.student?.name} ({selectedSubmission.student?.email})
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography variant="caption" color="text.secondary" display="block">Task Assignment</Typography>
                                    <Typography variant="body1" fontWeight={600}>{selectedSubmission.task?.title}</Typography>
                                </Box>
                                <Divider />
                                <Typography variant="subtitle2" fontWeight={700}>Submission Form Answers</Typography>
                                {selectedSubmission.answers?.map((ans, idx) => (
                                    <Box key={idx} sx={{ p: 1.75, bgcolor: "grey.50", borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}>
                                        <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>
                                            {ans.label}
                                        </Typography>
                                        {ans.value?.startsWith("http") ? (
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                startIcon={<OpenInNew />}
                                                href={ans.value}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                sx={{ mt: 0.5, textTransform: "none" }}
                                            >
                                                Open Submission Link
                                            </Button>
                                        ) : (
                                            <Typography variant="body2" sx={{ mt: 0.5 }}>{ans.value || "(Blank)"}</Typography>
                                        )}
                                    </Box>
                                ))}
                                {selectedSubmission.comments && (
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">Student Comments</Typography>
                                        <Typography variant="body2">{selectedSubmission.comments}</Typography>
                                    </Box>
                                )}
                                <Divider />
                                <Grid container spacing={2}>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <TextField
                                            label={`Grade Marks (Max: ${selectedSubmission.task?.maxMarks})`}
                                            type="number"
                                            fullWidth
                                            required
                                            value={gradeData.marks}
                                            onChange={(e) => setGradeData({ ...gradeData, marks: e.target.value })}
                                            inputProps={{ max: selectedSubmission.task?.maxMarks, min: 0 }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12 }}>
                                        <TextField
                                            label="Feedback Comments"
                                            fullWidth
                                            multiline
                                            rows={2}
                                            value={gradeData.comments}
                                            onChange={(e) => setGradeData({ ...gradeData, comments: e.target.value })}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12 }}>
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={gradeData.isApproved}
                                                    onChange={(e) => setGradeData({ ...gradeData, isApproved: e.target.checked })}
                                                    color="success"
                                                />
                                            }
                                            label="Approve Project for Public Showcase"
                                        />
                                    </Grid>
                                </Grid>
                            </Stack>
                        )}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setGradingDialogOpen(false)}>Cancel</Button>
                        <Button type="submit" variant="contained" color="success" disabled={submitting}>Grade</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default StudentSubmissions;
