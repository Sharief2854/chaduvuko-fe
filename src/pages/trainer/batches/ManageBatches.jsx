// pages/trainer/batches/ManageBatches.jsx
import { useState, useEffect } from "react";
import {
    Box, Container, Grid, Card, CardContent, Typography, Stack,
    Chip, Button, Paper, useTheme, alpha, Skeleton, IconButton,
    Tooltip, Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, MenuItem, Select, InputLabel, FormControl,
    Divider, Avatar, Badge, LinearProgress, Checkbox,
    FormGroup, FormControlLabel, InputAdornment, Alert,
    Snackbar,
} from "@mui/material";
import {
    Add, Edit, Delete, People, CalendarToday, Schedule,
    School, Close, Refresh, ContentCopy, CheckCircle,
    Group, ArrowForward, BookmarkAdded, Info,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import API from "../../../api/API";

// ─── Constants ─────────────────────────────────────────────────────────────────
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const STATUS_COLOR = {
    upcoming: "info",
    active: "success",
    completed: "default",
    cancelled: "error",
};

const EMPTY_FORM = {
    name: "",
    code: "",
    description: "",
    course: "",
    startDate: "",
    endDate: "",
    maxStudents: 50,
    schedule: { days: [], time: "", duration: "" },
    status: "upcoming",
    isActive: true,
};

// ─── Batch Card ─────────────────────────────────────────────────────────────────
const BatchCard = ({ batch, onEdit, onDelete, onViewStudents }) => {
    const theme = useTheme();
    const statusColor = theme.palette[STATUS_COLOR[batch.status]]?.main || theme.palette.grey[500];
    const pct = batch.maxStudents ? Math.round((batch.studentCount / batch.maxStudents) * 100) : 0;

    const fmt = (d) => new Date(d).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });

    return (
        <Card sx={{
            borderRadius: 3,
            border: `1px solid ${alpha(statusColor, 0.25)}`,
            background: theme.palette.mode === "dark"
                ? `linear-gradient(135deg, ${alpha(statusColor, 0.08)} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`
                : `linear-gradient(135deg, ${alpha(statusColor, 0.04)} 0%, ${theme.palette.background.paper} 100%)`,
            transition: "all 0.25s ease",
            position: "relative",
            overflow: "hidden",
            "&:hover": { transform: "translateY(-3px)", boxShadow: `0 12px 32px ${alpha(statusColor, 0.18)}` },
        }}>
            <Box sx={{ position: "absolute", top: -24, right: -24, width: 100, height: 100, borderRadius: "50%", bgcolor: alpha(statusColor, 0.07) }} />
            <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
                {/* Header */}
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1} mb={1.5}>
                    <Box flex={1} minWidth={0}>
                        <Typography variant="h6" fontWeight={700} noWrap sx={{ lineHeight: 1.3 }}>{batch.name}</Typography>
                        <Stack direction="row" alignItems="center" spacing={0.8} mt={0.4}>
                            <Typography variant="caption" color="text.secondary" fontFamily="monospace" sx={{
                                bgcolor: alpha(theme.palette.primary.main, 0.08), px: 1, py: 0.2, borderRadius: 1, fontSize: "0.72rem"
                            }}>
                                {batch.code}
                            </Typography>
                            <Chip label={batch.status} color={STATUS_COLOR[batch.status]} size="small"
                                sx={{ height: 20, fontSize: "0.65rem", fontWeight: 700 }} />
                        </Stack>
                    </Box>
                    <Stack direction="row" spacing={0.5}>
                        <Tooltip title="View Students">
                            <IconButton size="small" onClick={() => onViewStudents(batch)}
                                sx={{ bgcolor: alpha(theme.palette.primary.main, 0.08), "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.16) } }}>
                                <People sx={{ fontSize: 16 }} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit Batch">
                            <IconButton size="small" onClick={() => onEdit(batch)}
                                sx={{ bgcolor: alpha(theme.palette.info.main, 0.08), "&:hover": { bgcolor: alpha(theme.palette.info.main, 0.16) } }}>
                                <Edit sx={{ fontSize: 16 }} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Batch">
                            <IconButton size="small" onClick={() => onDelete(batch)}
                                sx={{ bgcolor: alpha(theme.palette.error.main, 0.08), "&:hover": { bgcolor: alpha(theme.palette.error.main, 0.16) } }}>
                                <Delete sx={{ fontSize: 16 }} />
                            </IconButton>
                        </Tooltip>
                    </Stack>
                </Stack>

                {/* Course */}
                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                    <School sx={{ fontSize: 15, color: "text.secondary" }} />
                    <Typography variant="body2" color="text.secondary" noWrap>{batch.course}</Typography>
                </Stack>

                {/* Dates */}
                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                    <CalendarToday sx={{ fontSize: 15, color: "text.secondary" }} />
                    <Typography variant="body2" color="text.secondary">{fmt(batch.startDate)} — {fmt(batch.endDate)}</Typography>
                </Stack>

                {/* Schedule */}
                {(batch.schedule?.time || batch.schedule?.days?.length > 0) && (
                    <Stack direction="row" spacing={1} alignItems="center" mb={1.5}>
                        <Schedule sx={{ fontSize: 15, color: "text.secondary" }} />
                        <Typography variant="body2" color="text.secondary" noWrap>
                            {batch.schedule?.days?.slice(0, 3).join(", ") || "—"} {batch.schedule?.days?.length > 3 ? `+${batch.schedule.days.length - 3}` : ""}
                            {batch.schedule?.time ? ` • ${batch.schedule.time}` : ""}
                        </Typography>
                    </Stack>
                )}

                {/* Capacity */}
                <Box>
                    <Stack direction="row" justifyContent="space-between" mb={0.5}>
                        <Typography variant="caption" color="text.secondary">
                            <strong>{batch.studentCount}</strong> / {batch.maxStudents} students
                        </Typography>
                        <Typography variant="caption" sx={{ color: statusColor, fontWeight: 700 }}>{pct}%</Typography>
                    </Stack>
                    <LinearProgress variant="determinate" value={Math.min(pct, 100)}
                        sx={{
                            height: 5, borderRadius: 3,
                            bgcolor: alpha(statusColor, 0.12),
                            "& .MuiLinearProgress-bar": { bgcolor: statusColor, borderRadius: 3 },
                        }} />
                </Box>
            </CardContent>
        </Card>
    );
};

// ─── Batch Form Dialog ──────────────────────────────────────────────────────────
const BatchFormDialog = ({ open, onClose, onSave, editData }) => {
    const theme = useTheme();
    const [form, setForm] = useState(EMPTY_FORM);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (editData) {
            setForm({
                name: editData.name || "",
                code: editData.code || "",
                description: editData.description || "",
                course: editData.course || "",
                startDate: editData.startDate ? editData.startDate.slice(0, 10) : "",
                endDate: editData.endDate ? editData.endDate.slice(0, 10) : "",
                maxStudents: editData.maxStudents || 50,
                schedule: {
                    days: editData.schedule?.days || [],
                    time: editData.schedule?.time || "",
                    duration: editData.schedule?.duration || "",
                },
                status: editData.status || "upcoming",
                isActive: editData.isActive !== undefined ? editData.isActive : true,
            });
        } else {
            setForm(EMPTY_FORM);
        }
        setError("");
    }, [editData, open]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
    };

    const handleScheduleChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, schedule: { ...p.schedule, [name]: value } }));
    };

    const handleDayToggle = (day) => {
        setForm((p) => {
            const days = p.schedule.days.includes(day)
                ? p.schedule.days.filter((d) => d !== day)
                : [...p.schedule.days, day];
            return { ...p, schedule: { ...p.schedule, days } };
        });
    };

    const handleSubmit = async () => {
        setError("");
        if (!form.name || !form.course || !form.startDate || !form.endDate) {
            setError("Please fill all required fields (Name, Course, Start Date, End Date)");
            return;
        }
        try {
            setSaving(true);
            await onSave(form, editData?._id);
        } catch (e) {
            setError(e.response?.data?.message || "Failed to save batch");
        } finally {
            setSaving(false);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
            <DialogTitle sx={{ pb: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Typography variant="h6" fontWeight={700}>{editData ? "Edit Batch" : "Create New Batch"}</Typography>
                    <IconButton onClick={onClose} size="small"><Close /></IconButton>
                </Stack>
            </DialogTitle>
            <Divider />
            <DialogContent sx={{ pt: 3 }}>
                {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}
                <Grid container spacing={2.5}>
                    {/* Basic Info */}
                    <Grid size={12}>
                        <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: "0.8px" }}>
                            Basic Information
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 8 }}>
                        <TextField fullWidth label="Batch Name *" name="name" value={form.name} onChange={handleChange}
                            placeholder="e.g. Python Batch 2024-A" />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField fullWidth label="Batch Code" name="code" value={form.code} onChange={handleChange}
                            placeholder="Auto-generated if empty" helperText="Unique code (auto if blank)" />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 8 }}>
                        <TextField fullWidth label="Course Name *" name="course" value={form.course} onChange={handleChange}
                            placeholder="e.g. Full Stack Web Development" />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField fullWidth label="Max Students" name="maxStudents" type="number" value={form.maxStudents}
                            onChange={handleChange} inputProps={{ min: 1, max: 500 }} />
                    </Grid>
                    <Grid size={12}>
                        <TextField fullWidth label="Description" name="description" value={form.description}
                            onChange={handleChange} multiline rows={2} placeholder="Brief description of the batch..." />
                    </Grid>

                    {/* Dates */}
                    <Grid size={12}><Divider /></Grid>
                    <Grid size={12}>
                        <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: "0.8px" }}>
                            Dates & Status
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField fullWidth label="Start Date *" name="startDate" type="date" value={form.startDate}
                            onChange={handleChange} InputLabelProps={{ shrink: true }} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField fullWidth label="End Date *" name="endDate" type="date" value={form.endDate}
                            onChange={handleChange} InputLabelProps={{ shrink: true }} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <FormControl fullWidth>
                            <InputLabel>Status</InputLabel>
                            <Select name="status" value={form.status} label="Status" onChange={handleChange}>
                                {["upcoming", "active", "completed", "cancelled"].map((s) => (
                                    <MenuItem key={s} value={s} sx={{ textTransform: "capitalize" }}>{s}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* Schedule */}
                    <Grid size={12}><Divider /></Grid>
                    <Grid size={12}>
                        <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: "0.8px" }}>
                            Schedule (Optional)
                        </Typography>
                    </Grid>
                    <Grid size={12}>
                        <Typography variant="body2" color="text.secondary" mb={1}>Class Days</Typography>
                        <Stack direction="row" flexWrap="wrap" gap={1}>
                            {DAYS.map((day) => {
                                const selected = form.schedule.days.includes(day);
                                return (
                                    <Chip key={day} label={day.slice(0, 3)} clickable
                                        onClick={() => handleDayToggle(day)}
                                        color={selected ? "primary" : "default"}
                                        variant={selected ? "filled" : "outlined"}
                                        sx={{ fontWeight: selected ? 700 : 400 }} />
                                );
                            })}
                        </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField fullWidth label="Class Time" name="time" value={form.schedule.time}
                            onChange={handleScheduleChange} placeholder="e.g. 10:00 AM - 12:00 PM" />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField fullWidth label="Duration (hours)" name="duration" type="number"
                            value={form.schedule.duration} onChange={handleScheduleChange}
                            inputProps={{ min: 0.5, step: 0.5 }} />
                    </Grid>
                </Grid>
            </DialogContent>
            <Divider />
            <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
                <Button onClick={onClose} sx={{ borderRadius: 2 }}>Cancel</Button>
                <Button variant="contained" onClick={handleSubmit} disabled={saving}
                    sx={{ borderRadius: 2, px: 3 }}>
                    {saving ? "Saving..." : editData ? "Update Batch" : "Create Batch"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

// ─── Students Dialog ────────────────────────────────────────────────────────────
const StudentsDialog = ({ open, onClose, batch, onRemove }) => {
    const theme = useTheme();
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (open && batch) fetchStudents();
    }, [open, batch]);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const res = await API.get(`/trainer/batches/${batch._id}/students`);
            setStudents(res.data.data.students || []);
        } catch { setStudents([]); } finally { setLoading(false); }
    };

    const getInitials = (name) => name?.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2) || "?";

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
            <DialogTitle>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box>
                        <Typography variant="h6" fontWeight={700}>Batch Students</Typography>
                        <Typography variant="caption" color="text.secondary">{batch?.name} • {students.length} enrolled</Typography>
                    </Box>
                    <IconButton onClick={onClose} size="small"><Close /></IconButton>
                </Stack>
            </DialogTitle>
            <Divider />
            <DialogContent sx={{ p: 2 }}>
                {loading ? (
                    <Stack spacing={1.5}>
                        {[0, 1, 2].map((i) => <Skeleton key={i} variant="rounded" height={64} sx={{ borderRadius: 2 }} />)}
                    </Stack>
                ) : students.length === 0 ? (
                    <Box sx={{ py: 6, textAlign: "center", color: "text.secondary" }}>
                        <Group sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                        <Typography>No students enrolled yet</Typography>
                    </Box>
                ) : (
                    <Stack spacing={1}>
                        {students.map((s) => (
                            <Box key={s._id} sx={{
                                display: "flex", alignItems: "center", justifyContent: "space-between",
                                p: 1.5, borderRadius: 2,
                                bgcolor: alpha(theme.palette.primary.main, 0.03),
                                border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                            }}>
                                <Stack direction="row" spacing={1.5} alignItems="center">
                                    <Avatar sx={{ width: 38, height: 38, bgcolor: "primary.main", fontSize: "0.8rem", fontWeight: 700 }}>
                                        {getInitials(s.name)}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="body2" fontWeight={600}>{s.name}</Typography>
                                        <Typography variant="caption" color="text.secondary">{s.email}</Typography>
                                    </Box>
                                </Stack>
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <Chip label={s.isActive ? "Active" : "Inactive"} color={s.isActive ? "success" : "default"}
                                        size="small" sx={{ borderRadius: 1.5, fontWeight: 600 }} />
                                    <Tooltip title="Remove from batch">
                                        <IconButton size="small" onClick={() => onRemove(batch._id, s._id)}
                                            sx={{ color: "error.main" }}>
                                            <Delete sx={{ fontSize: 16 }} />
                                        </IconButton>
                                    </Tooltip>
                                </Stack>
                            </Box>
                        ))}
                    </Stack>
                )}
            </DialogContent>
        </Dialog>
    );
};

// ─── Main Page ──────────────────────────────────────────────────────────────────
const ManageBatches = () => {
    const theme = useTheme();
    const navigate = useNavigate();

    const [batches, setBatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState("all");

    const [formOpen, setFormOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const [studentsDialog, setStudentsDialog] = useState({ open: false, batch: null });
    const [deleteDialog, setDeleteDialog] = useState({ open: false, batch: null, deleting: false });

    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const toast = (message, severity = "success") => setSnackbar({ open: true, message, severity });

    const fetchBatches = async () => {
        try {
            setLoading(true);
            const res = await API.get("/trainer/batches");
            setBatches(res.data.data || []);
        } catch { toast("Failed to load batches", "error"); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchBatches(); }, []);

    const handleSave = async (formData, id) => {
        if (id) {
            await API.put(`/trainer/batches/${id}`, formData);
            toast("Batch updated successfully");
        } else {
            await API.post("/trainer/batches", formData);
            toast("Batch created successfully");
        }
        setFormOpen(false);
        setEditData(null);
        fetchBatches();
    };

    const handleDelete = async () => {
        try {
            setDeleteDialog((p) => ({ ...p, deleting: true }));
            await API.delete(`/trainer/batches/${deleteDialog.batch._id}`);
            toast("Batch deleted");
            setDeleteDialog({ open: false, batch: null, deleting: false });
            fetchBatches();
        } catch (e) {
            toast(e.response?.data?.message || "Failed to delete batch", "error");
            setDeleteDialog((p) => ({ ...p, deleting: false }));
        }
    };

    const handleRemoveStudent = async (batchId, studentId) => {
        try {
            await API.delete(`/trainer/batches/${batchId}/students/${studentId}`);
            toast("Student removed from batch");
            setStudentsDialog((p) => ({ ...p, open: false }));
            fetchBatches();
        } catch { toast("Failed to remove student", "error"); }
    };

    const filtered = filterStatus === "all" ? batches : batches.filter((b) => b.status === filterStatus);

    const stats = {
        total: batches.length,
        active: batches.filter((b) => b.status === "active").length,
        upcoming: batches.filter((b) => b.status === "upcoming").length,
        totalStudents: batches.reduce((s, b) => s + (b.studentCount || 0), 0),
    };

    return (
        <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 4 } }}>
            {/* ── Header ── */}
            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }} spacing={2} mb={4}>
                <Box>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Box sx={{
                            p: 1, borderRadius: 2,
                            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary?.main || theme.palette.primary.light})`,
                            color: "#fff", display: "flex",
                        }}>
                            <BookmarkAdded sx={{ fontSize: 20 }} />
                        </Box>
                        <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: "-0.02em" }}>
                            Batch Management
                        </Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary" mt={0.5}>
                        Create and manage student batches for your courses
                    </Typography>
                </Box>
                <Stack direction="row" spacing={1.5}>
                    <Tooltip title="Refresh">
                        <IconButton onClick={fetchBatches} size="small" sx={{ border: 1, borderColor: "divider" }}>
                            <Refresh fontSize="small" />
                        </IconButton>
                    </Tooltip>
                    <Button variant="contained" startIcon={<Add />} onClick={() => { setEditData(null); setFormOpen(true); }}
                        sx={{ borderRadius: 2 }}>
                        New Batch
                    </Button>
                </Stack>
            </Stack>

            {/* ── Stat Cards ── */}
            <Grid container spacing={2} mb={4}>
                {[
                    { label: "Total Batches", value: stats.total, color: theme.palette.primary.main },
                    { label: "Active Batches", value: stats.active, color: theme.palette.success.main },
                    { label: "Upcoming", value: stats.upcoming, color: theme.palette.info.main },
                    { label: "Total Students", value: stats.totalStudents, color: theme.palette.warning.main },
                ].map(({ label, value, color }) => (
                    <Grid size={{ xs: 6, md: 3 }} key={label}>
                        <Paper sx={{
                            p: 2.5, borderRadius: 3,
                            border: `1px solid ${alpha(color, 0.2)}`,
                            background: theme.palette.mode === "dark"
                                ? `linear-gradient(135deg, ${alpha(color, 0.1)} 0%, ${alpha(theme.palette.background.paper, 0.9)} 100%)`
                                : `linear-gradient(135deg, ${alpha(color, 0.05)} 0%, ${theme.palette.background.paper} 100%)`,
                            transition: "all 0.2s ease",
                            "&:hover": { transform: "translateY(-2px)", boxShadow: `0 8px 24px ${alpha(color, 0.15)}` },
                        }}>
                            <Typography variant="caption" color="text.secondary" fontWeight={600}
                                sx={{ textTransform: "uppercase", letterSpacing: "0.8px", fontSize: "0.68rem" }}>
                                {label}
                            </Typography>
                            <Typography variant="h3" fontWeight={800} sx={{ color, mt: 0.5, fontSize: { xs: "1.8rem", sm: "2.2rem" } }}>
                                {value}
                            </Typography>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            {/* ── Filter ── */}
            <Stack direction="row" spacing={1} mb={3} flexWrap="wrap">
                {["all", "upcoming", "active", "completed", "cancelled"].map((s) => (
                    <Chip key={s} label={s === "all" ? "All" : s}
                        onClick={() => setFilterStatus(s)}
                        color={filterStatus === s ? "primary" : "default"}
                        variant={filterStatus === s ? "filled" : "outlined"}
                        sx={{ textTransform: "capitalize", fontWeight: filterStatus === s ? 700 : 400, borderRadius: 2 }} />
                ))}
            </Stack>

            {/* ── Batch Grid ── */}
            {loading ? (
                <Grid container spacing={3}>
                    {[0, 1, 2, 3].map((i) => (
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={i}>
                            <Skeleton variant="rounded" height={240} sx={{ borderRadius: 3 }} />
                        </Grid>
                    ))}
                </Grid>
            ) : filtered.length === 0 ? (
                <Paper sx={{ py: 8, textAlign: "center", borderRadius: 3, border: `1px dashed ${alpha(theme.palette.divider, 0.8)}` }}>
                    <BookmarkAdded sx={{ fontSize: 56, opacity: 0.2, mb: 2 }} />
                    <Typography variant="h6" fontWeight={600} color="text.secondary" gutterBottom>
                        {filterStatus === "all" ? "No batches yet" : `No ${filterStatus} batches`}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={3}>
                        Create your first batch to start organizing students
                    </Typography>
                    <Button variant="contained" startIcon={<Add />} onClick={() => { setEditData(null); setFormOpen(true); }}
                        sx={{ borderRadius: 2 }}>
                        Create Batch
                    </Button>
                </Paper>
            ) : (
                <Grid container spacing={3}>
                    {filtered.map((batch) => (
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={batch._id}>
                            <BatchCard
                                batch={batch}
                                onEdit={(b) => { setEditData(b); setFormOpen(true); }}
                                onDelete={(b) => setDeleteDialog({ open: true, batch: b, deleting: false })}
                                onViewStudents={(b) => setStudentsDialog({ open: true, batch: b })}
                            />
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* ── Form Dialog ── */}
            <BatchFormDialog
                open={formOpen}
                onClose={() => { setFormOpen(false); setEditData(null); }}
                onSave={handleSave}
                editData={editData}
            />

            {/* ── Students Dialog ── */}
            <StudentsDialog
                open={studentsDialog.open}
                onClose={() => setStudentsDialog({ open: false, batch: null })}
                batch={studentsDialog.batch}
                onRemove={handleRemoveStudent}
            />

            {/* ── Delete Confirm ── */}
            <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, batch: null, deleting: false })}
                maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
                <DialogTitle sx={{ pb: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: alpha(theme.palette.error.main, 0.1), color: "error.main", display: "flex" }}>
                            <Delete />
                        </Box>
                        <Typography variant="h6" fontWeight={700}>Delete Batch</Typography>
                    </Stack>
                </DialogTitle>
                <DialogContent>
                    <Typography color="text.secondary">
                        Are you sure you want to delete <strong>{deleteDialog.batch?.name}</strong>?
                        This action cannot be undone.
                    </Typography>
                    {deleteDialog.batch?.studentCount > 0 && (
                        <Alert severity="warning" sx={{ mt: 2, borderRadius: 2 }}>
                            This batch has {deleteDialog.batch.studentCount} enrolled student(s) and cannot be deleted.
                        </Alert>
                    )}
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
                    <Button onClick={() => setDeleteDialog({ open: false, batch: null, deleting: false })} sx={{ borderRadius: 2 }}>
                        Cancel
                    </Button>
                    <Button variant="contained" color="error" onClick={handleDelete}
                        disabled={deleteDialog.deleting || deleteDialog.batch?.studentCount > 0}
                        sx={{ borderRadius: 2 }}>
                        {deleteDialog.deleting ? "Deleting..." : "Delete"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* ── Snackbar ── */}
            <Snackbar open={snackbar.open} autoHideDuration={3500}
                onClose={() => setSnackbar((p) => ({ ...p, open: false }))}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert severity={snackbar.severity} variant="filled" sx={{ borderRadius: 2 }}
                    onClose={() => setSnackbar((p) => ({ ...p, open: false }))}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default ManageBatches;
