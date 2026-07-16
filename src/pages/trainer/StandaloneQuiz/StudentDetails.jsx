// pages/trainer/StudentDetails.jsx
import { useState, useMemo } from "react";
import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Button,
    IconButton,
    Collapse,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Divider,
    CircularProgress,
    Stack,
    TextField,
    InputAdornment,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    useTheme,
    alpha,
    Tooltip,
} from "@mui/material";
import {
    CheckCircle,
    Cancel,
    Visibility,
    ExpandMore,
    ExpandLess,
    Search,
    Clear,
    FilterList,
    Sort,
    ArrowUpward,
    ArrowDownward,
} from "@mui/icons-material";
import API from "../../../api/API";
import AnswerSheet from "../../student/courses/quiz/AnswerSheet";

const StudentDetails = ({ students, quizId }) => {
    const theme = useTheme();

    const [studentLoading, setStudentLoading] = useState(false);
    const [studentAttempts, setStudentAttempts] = useState(null);
    const [studentDialogOpen, setStudentDialogOpen] = useState(false);
    const [expandedAttempt, setExpandedAttempt] = useState(null);

    // Filter & Sort States
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [sortBy, setSortBy] = useState("bestScore");
    const [sortOrder, setSortOrder] = useState("desc");

    const handleViewStudent = async (studentId) => {
        try {
            setStudentLoading(true);
            const response = await API.get(`/trainer/standalone/quizzes/${quizId}/students/${studentId}`);
            if (response.data.success) {
                setStudentAttempts(response.data.data);
                setStudentDialogOpen(true);
            }
        } catch (error) {
            alert(error.response?.data?.message || "Failed to fetch student attempts");
        } finally {
            setStudentLoading(false);
        }
    };

    const toggleAttempt = (attemptId) => {
        setExpandedAttempt(expandedAttempt === attemptId ? null : attemptId);
    };

    const formatTime = (seconds) => {
        if (!seconds) return "N/A";
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    };

    const formatDate = (date) => {
        if (!date) return "N/A";
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    // Filter and Sort Logic
    const filteredAndSortedStudents = useMemo(() => {
        let filtered = [...students];

        // Search Filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(student =>
                student.student.name.toLowerCase().includes(query) ||
                student.student.email.toLowerCase().includes(query)
            );
        }

        // Status Filter
        if (statusFilter === "passed") {
            filtered = filtered.filter(student => student.hasPassed);
        } else if (statusFilter === "failed") {
            filtered = filtered.filter(student => !student.hasPassed);
        }

        // Sorting
        filtered.sort((a, b) => {
            let compareA, compareB;
            switch (sortBy) {
                case "name":
                    compareA = a.student.name.toLowerCase();
                    compareB = b.student.name.toLowerCase();
                    break;
                case "totalAttempts":
                    compareA = a.totalAttempts;
                    compareB = b.totalAttempts;
                    break;
                case "bestScore":
                    compareA = a.bestScore;
                    compareB = b.bestScore;
                    break;
                case "averageScore":
                    compareA = a.averageScore;
                    compareB = b.averageScore;
                    break;
                default:
                    compareA = a.bestScore;
                    compareB = b.bestScore;
            }

            if (sortOrder === "asc") {
                return compareA > compareB ? 1 : -1;
            } else {
                return compareA < compareB ? 1 : -1;
            }
        });

        return filtered;
    }, [students, searchQuery, statusFilter, sortBy, sortOrder]);

    const handleSortToggle = (field) => {
        if (sortBy === field) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortBy(field);
            setSortOrder("desc");
        }
    };

    const handleClearFilters = () => {
        setSearchQuery("");
        setStatusFilter("all");
        setSortBy("bestScore");
        setSortOrder("desc");
    };

    const getSortIcon = (field) => {
        if (sortBy !== field) return null;
        return sortOrder === "asc" ? <ArrowUpward fontSize="small" /> : <ArrowDownward fontSize="small" />;
    };

    return (
        <>
            {/* Filters Section */}
            <Paper sx={{ p: 2, mb: 2, borderRadius: 2 }}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                    {/* Search */}
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search by name or email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search fontSize="small" />
                                </InputAdornment>
                            ),
                            endAdornment: searchQuery && (
                                <InputAdornment position="end">
                                    <IconButton
                                        size="small"
                                        onClick={() => setSearchQuery("")}
                                    >
                                        <Clear fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        sx={{ flex: 1 }}
                    />

                    {/* Status Filter */}
                    <FormControl size="small" sx={{ minWidth: 150 }}>
                        <InputLabel>Status</InputLabel>
                        <Select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            label="Status"
                        >
                            <MenuItem value="all">All Students</MenuItem>
                            <MenuItem value="passed">Passed</MenuItem>
                            <MenuItem value="failed">Failed</MenuItem>
                        </Select>
                    </FormControl>

                    {/* Sort By */}
                    <FormControl size="small" sx={{ minWidth: 150 }}>
                        <InputLabel>Sort By</InputLabel>
                        <Select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            label="Sort By"
                        >
                            <MenuItem value="name">Name</MenuItem>
                            <MenuItem value="bestScore">Best Score</MenuItem>
                            <MenuItem value="averageScore">Average Score</MenuItem>
                            <MenuItem value="totalAttempts">Attempts</MenuItem>
                        </Select>
                    </FormControl>

                    {/* Sort Order Toggle */}
                    <Tooltip title={`Sort ${sortOrder === "asc" ? "Ascending" : "Descending"}`}>
                        <IconButton
                            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                            color="primary"
                            sx={{ border: 1, borderColor: "divider", borderRadius: 1 }}
                        >
                            {sortOrder === "asc" ? <ArrowUpward /> : <ArrowDownward />}
                        </IconButton>
                    </Tooltip>

                    {/* Clear Filters */}
                    {(searchQuery || statusFilter !== "all" || sortBy !== "bestScore" || sortOrder !== "desc") && (
                        <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            onClick={handleClearFilters}
                            startIcon={<Clear />}
                        >
                            Clear All
                        </Button>
                    )}
                </Stack>

                {/* Filter Stats */}
                <Box sx={{ mt: 1, display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
                    <Typography variant="caption" color="text.secondary">
                        Showing {filteredAndSortedStudents.length} of {students.length} students
                    </Typography>
                    {statusFilter !== "all" && (
                        <Chip
                            label={`Status: ${statusFilter}`}
                            size="small"
                            onDelete={() => setStatusFilter("all")}
                        />
                    )}
                    {searchQuery && (
                        <Chip
                            label={`Search: "${searchQuery}"`}
                            size="small"
                            onDelete={() => setSearchQuery("")}
                        />
                    )}
                </Box>
            </Paper>

            {/* Students Table */}
            <Paper sx={{ borderRadius: 2, overflow: "hidden" }}>
                <Typography variant="h6" fontWeight="600" sx={{ p: 2, bgcolor: "grey.50" }}>
                    Student Details
                    <Chip
                        label={`${filteredAndSortedStudents.length} students`}
                        size="small"
                        sx={{ ml: 1 }}
                    />
                </Typography>
                <TableContainer>
                    <Table>
                        <TableHead sx={{ bgcolor: "grey.50" }}>
                            <TableRow>
                                <TableCell
                                    sx={{ cursor: "pointer" }}
                                    onClick={() => handleSortToggle("name")}
                                >
                                    <Stack direction="row" alignItems="center" spacing={0.5}>
                                        <Typography variant="subtitle2">Student</Typography>
                                        {getSortIcon("name")}
                                    </Stack>
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ cursor: "pointer" }}
                                    onClick={() => handleSortToggle("totalAttempts")}
                                >
                                    <Stack direction="row" alignItems="center" spacing={0.5} justifyContent="center">
                                        <Typography variant="subtitle2">Attempts</Typography>
                                        {getSortIcon("totalAttempts")}
                                    </Stack>
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ cursor: "pointer" }}
                                    onClick={() => handleSortToggle("bestScore")}
                                >
                                    <Stack direction="row" alignItems="center" spacing={0.5} justifyContent="center">
                                        <Typography variant="subtitle2">Best Score</Typography>
                                        {getSortIcon("bestScore")}
                                    </Stack>
                                </TableCell>
                                <TableCell
                                    align="center"
                                    sx={{ cursor: "pointer" }}
                                    onClick={() => handleSortToggle("averageScore")}
                                >
                                    <Stack direction="row" alignItems="center" spacing={0.5} justifyContent="center">
                                        <Typography variant="subtitle2">Avg Score</Typography>
                                        {getSortIcon("averageScore")}
                                    </Stack>
                                </TableCell>
                                <TableCell align="center">
                                    <Typography variant="subtitle2">Status</Typography>
                                </TableCell>
                                <TableCell align="right">
                                    <Typography variant="subtitle2">Actions</Typography>
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredAndSortedStudents.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                                        <Typography color="text.secondary">
                                            {students.length === 0
                                                ? "No students have attempted this quiz yet."
                                                : "No students match the current filters."}
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredAndSortedStudents.map((student) => (
                                    <TableRow key={student.student._id} hover>
                                        <TableCell>
                                            <Typography fontWeight="500">
                                                {student.student.name}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {student.student.email}
                                            </Typography>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Chip
                                                label={student.totalAttempts}
                                                size="small"
                                                color={student.totalAttempts > 0 ? "primary" : "default"}
                                            />
                                        </TableCell>
                                        <TableCell align="center">
                                            <Typography fontWeight="600" color="success.main">
                                                {student.bestScore}%
                                            </Typography>
                                        </TableCell>
                                        <TableCell align="center">
                                            {student.averageScore}%
                                        </TableCell>
                                        <TableCell align="center">
                                            {student.hasPassed ? (
                                                <Chip
                                                    icon={<CheckCircle sx={{ fontSize: 14 }} />}
                                                    label="Passed"
                                                    color="success"
                                                    size="small"
                                                />
                                            ) : (
                                                <Chip
                                                    icon={<Cancel sx={{ fontSize: 14 }} />}
                                                    label="Failed"
                                                    color="error"
                                                    size="small"
                                                />
                                            )}
                                        </TableCell>
                                        <TableCell align="right">
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                startIcon={<Visibility />}
                                                onClick={() => handleViewStudent(student.student._id)}
                                            >
                                                View
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            {/* Student Attempt Details Dialog */}
            <Dialog
                open={studentDialogOpen}
                onClose={() => setStudentDialogOpen(false)}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: 2, maxHeight: "90vh" },
                }}
            >
                {studentLoading ? (
                    <Box display="flex" justifyContent="center" alignItems="center" p={4}>
                        <CircularProgress />
                    </Box>
                ) : studentAttempts ? (
                    <>
                        <DialogTitle>
                            <Box>
                                <Typography variant="h6" fontWeight="700">
                                    {studentAttempts.student.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {studentAttempts.student.email} • {studentAttempts.quiz.title}
                                </Typography>
                                <Stack direction="row" spacing={2} sx={{ mt: 1, flexWrap: "wrap" }}>
                                    <Chip
                                        label={`${studentAttempts.totalAttempts} Attempts`}
                                        size="small"
                                        color="primary"
                                    />
                                    <Chip
                                        label={`${studentAttempts.passedAttempts} Passed`}
                                        size="small"
                                        color="success"
                                    />
                                    <Chip
                                        label={`Best: ${studentAttempts.bestScore}%`}
                                        size="small"
                                        color="warning"
                                    />
                                    <Chip
                                        label={`Avg: ${studentAttempts.averageScore}%`}
                                        size="small"
                                        color="info"
                                    />
                                </Stack>
                            </Box>
                        </DialogTitle>

                        <DialogContent dividers>
                            {studentAttempts.attempts && studentAttempts.attempts.length > 0 ? (
                                studentAttempts.attempts.map((attempt) => {
                                    const isExpanded = expandedAttempt === attempt._id;

                                    return (
                                        <Paper
                                            key={attempt._id}
                                            elevation={0}
                                            sx={{
                                                mb: 2,
                                                border: 1,
                                                borderColor: attempt.passed ? "success.light" : "error.light",
                                                borderRadius: 2,
                                                overflow: "hidden",
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    p: 2,
                                                    bgcolor: attempt.passed
                                                        ? alpha(theme.palette.success.main, 0.04)
                                                        : alpha(theme.palette.error.main, 0.04),
                                                    cursor: "pointer",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "space-between",
                                                    "&:hover": {
                                                        bgcolor: attempt.passed
                                                            ? alpha(theme.palette.success.main, 0.08)
                                                            : alpha(theme.palette.error.main, 0.08),
                                                    },
                                                }}
                                                onClick={() => toggleAttempt(attempt._id)}
                                            >
                                                <Stack direction="row" spacing={2} alignItems="center">
                                                    <Box>
                                                        <Typography variant="subtitle2" fontWeight="600">
                                                            Attempt #{attempt.attemptNo}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {formatDate(attempt.completedAt)}
                                                        </Typography>
                                                    </Box>
                                                    <Chip
                                                        label={attempt.passed ? "Passed" : "Failed"}
                                                        color={attempt.passed ? "success" : "error"}
                                                        size="small"
                                                    />
                                                </Stack>

                                                <Stack direction="row" spacing={2} alignItems="center">
                                                    <Box sx={{ textAlign: "center" }}>
                                                        <Typography variant="caption" color="text.secondary">
                                                            Score
                                                        </Typography>
                                                        <Typography variant="body2" fontWeight="600">
                                                            {attempt.score}/{attempt.totalMarks}
                                                        </Typography>
                                                    </Box>
                                                    <Box sx={{ textAlign: "center" }}>
                                                        <Typography variant="caption" color="text.secondary">
                                                            Percentage
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
                                                            fontWeight="600"
                                                            color={attempt.passed ? "success.main" : "error.main"}
                                                        >
                                                            {attempt.percentage}%
                                                        </Typography>
                                                    </Box>
                                                    <Box sx={{ textAlign: "center" }}>
                                                        <Typography variant="caption" color="text.secondary">
                                                            Time
                                                        </Typography>
                                                        <Typography variant="body2" fontWeight="600">
                                                            {formatTime(attempt.timeTaken)}
                                                        </Typography>
                                                    </Box>
                                                    <IconButton size="small">
                                                        {isExpanded ? <ExpandLess /> : <ExpandMore />}
                                                    </IconButton>
                                                </Stack>
                                            </Box>

                                            <Collapse in={isExpanded}>
                                                <Divider />
                                                <Box sx={{ p: 2 }}>
                                                    <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                                                        Answer Sheet
                                                    </Typography>
                                                    {attempt.answers && attempt.answers.length > 0 ? (
                                                        <AnswerSheet
                                                            answerSheet={attempt.answers}
                                                            showCorrectAnswers={true}
                                                            compact={false}
                                                        />
                                                    ) : (
                                                        <Typography color="text.secondary">
                                                            No answers available for this attempt.
                                                        </Typography>
                                                    )}
                                                </Box>
                                            </Collapse>
                                        </Paper>
                                    );
                                })
                            ) : (
                                <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
                                    No attempts found for this student.
                                </Typography>
                            )}
                        </DialogContent>

                        <DialogActions>
                            <Button onClick={() => setStudentDialogOpen(false)}>Close</Button>
                        </DialogActions>
                    </>
                ) : (
                    <Box p={4} textAlign="center">
                        <Typography color="text.secondary">No data available</Typography>
                        <Button onClick={() => setStudentDialogOpen(false)} sx={{ mt: 2 }}>
                            Close
                        </Button>
                    </Box>
                )}
            </Dialog>
        </>
    );
};

export default StudentDetails;