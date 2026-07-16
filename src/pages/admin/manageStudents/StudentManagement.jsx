// pages/admin/StudentManagement.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Typography,
    Paper,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    CircularProgress,
    TextField,
    InputAdornment,
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
    Tooltip,
    Pagination,
    Snackbar,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    Avatar,
} from "@mui/material";
import {
    Add,
    Search,
    Edit,
    Delete,
    Visibility,
    Refresh,
    PersonAdd,
    FilterList,
    Clear,
    CheckCircle,
    Cancel,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import API from "../../../api/API";

const StudentManagement = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [students, setStudents] = useState([]);
    const [totalStudents, setTotalStudents] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    useEffect(() => {
        fetchStudents();
    }, [page, search, statusFilter]);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await API.get("/admin/students", {
                params: {
                    page,
                    limit,
                    search,
                    status: statusFilter,
                },
            });
            if (response.data.success) {
                setStudents(response.data.data.students);
                setTotalStudents(response.data.data.totalStudents);
                setTotalPages(response.data.data.totalPages);
            }
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to fetch students", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        try {
            await API.delete(`/admin/students/${selectedStudent._id}`);
            showSnackbar("Student deleted successfully");
            fetchStudents();
            setDeleteDialogOpen(false);
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to delete student", "error");
        }
    };

    const handleClearSearch = () => {
        setSearch("");
    };

    const showSnackbar = (message, severity = "success") => {
        setSnackbar({ open: true, message, severity });
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const getInitials = (name) => {
        if (!name) return "?";
        return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
    };

    const getStatusColor = (isActive) => {
        return isActive ? "success" : "default";
    };

    const getStatusLabel = (isActive) => {
        return isActive ? "Active" : "Inactive";
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Box>
                    <Typography variant="h4" fontWeight="bold">
                        Student Management
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Manage all students in the system
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<PersonAdd />}
                    onClick={() => navigate("/admin/students/create")}
                >
                    Add Student
                </Button>
            </Box>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant="filled">
                    {snackbar.message}
                </Alert>
            </Snackbar>

            {/* Search & Filters */}
            <Paper sx={{ p: 2, mb: 3 }}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                            endAdornment: search && (
                                <InputAdornment position="end">
                                    <IconButton size="small" onClick={handleClearSearch}>
                                        <Clear fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        sx={{ flex: 1 }}
                    />

                    <FormControl size="small" sx={{ minWidth: 150 }}>
                        <InputLabel>Status</InputLabel>
                        <Select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            label="Status"
                        >
                            <MenuItem value="all">All Students</MenuItem>
                            <MenuItem value="active">Active</MenuItem>
                            <MenuItem value="inactive">Inactive</MenuItem>
                        </Select>
                    </FormControl>

                    <Button variant="outlined" startIcon={<Refresh />} onClick={fetchStudents} disabled={loading}>
                        Refresh
                    </Button>
                </Stack>
            </Paper>

            {/* Stats */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                    Total: {totalStudents} students
                </Typography>
            </Box>

            {/* Table */}
            <TableContainer component={Paper}>
                <Table>
                    <TableHead sx={{ bgcolor: "grey.50" }}>
                        <TableRow>
                            <TableCell>Student</TableCell>
                            <TableCell align="center">Courses</TableCell>
                            <TableCell align="center">Completed</TableCell>
                            <TableCell align="center">Quizzes</TableCell>
                            <TableCell align="center">Avg Score</TableCell>
                            <TableCell align="center">Status</TableCell>
                            <TableCell align="center">Joined</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : students.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                                    <Typography color="text.secondary">
                                        {search ? "No students match your search" : "No students found"}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            students.map((student) => (
                                <TableRow key={student._id} hover>
                                    <TableCell>
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <Avatar
                                                sx={{
                                                    width: 36,
                                                    height: 36,
                                                    bgcolor: "primary.main",
                                                    fontSize: "0.75rem",
                                                    fontWeight: 600,
                                                }}
                                                src={student.avatar || undefined}
                                            >
                                                {!student.avatar && getInitials(student.name)}
                                            </Avatar>
                                            <Box>
                                                <Typography variant="body2" fontWeight="500">
                                                    {student.name}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {student.email}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell align="center">
                                        <Chip
                                            label={student.enrolledCourses || 0}
                                            size="small"
                                            color="primary"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Chip
                                            label={student.completedCourses || 0}
                                            size="small"
                                            color="success"
                                            variant="outlined"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Chip
                                            label={student.totalAttempts || 0}
                                            size="small"
                                            variant="outlined"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Typography
                                            fontWeight="600"
                                            color={student.avgScore >= 70 ? "success.main" : "warning.main"}
                                        >
                                            {student.avgScore || 0}%
                                        </Typography>
                                    </TableCell>
                                    <TableCell align="center">
                                        <Chip
                                            icon={student.isActive ? <CheckCircle sx={{ fontSize: 14 }} /> : <Cancel sx={{ fontSize: 14 }} />}
                                            label={getStatusLabel(student.isActive)}
                                            color={getStatusColor(student.isActive)}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Typography variant="caption" color="text.secondary">
                                            {new Date(student.createdAt).toLocaleDateString()}
                                        </Typography>
                                    </TableCell>
                                    <TableCell align="right">
                                        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                                            <Tooltip title="View Details">
                                                <IconButton
                                                    size="small"
                                                    color="info"
                                                    onClick={() => navigate(`/admin/students/${student._id}`)}
                                                >
                                                    <Visibility fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Edit">
                                                <IconButton
                                                    size="small"
                                                    color="primary"
                                                    onClick={() => navigate(`/admin/students/${student._id}/edit`)}
                                                >
                                                    <Edit fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Delete">
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => {
                                                        setSelectedStudent(student);
                                                        setDeleteDialogOpen(true);
                                                    }}
                                                >
                                                    <Delete fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination */}
            {totalPages > 1 && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={(e, value) => setPage(value)}
                        color="primary"
                    />
                </Box>
            )}

            {/* Delete Dialog */}
            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth>
                <DialogTitle>Delete Student</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete "{selectedStudent?.name}"? This action cannot be undone.
                        All associated data (courses, quizzes, progress) will also be deleted.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button variant="contained" color="error" onClick={handleDelete}>
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default StudentManagement;