// pages/admin/EnrollStudent.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    Chip,
    Stack,
    Alert,
    CircularProgress,
    Divider,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    useTheme,
    alpha,
} from "@mui/material";
import { Save, ArrowBack, School, CheckCircle } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../api/API";

const EnrollStudent = () => {
    const { studentId } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [student, setStudent] = useState(null);
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState("");
    const [enrolledCourses, setEnrolledCourses] = useState([]);

    useEffect(() => {
        fetchData();
    }, [studentId]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [studentRes, coursesRes] = await Promise.all([
                API.get(`/admin/students/${studentId}`),
                API.get("/admin/courses"),
            ]);

            if (studentRes.data.success) {
                setStudent(studentRes.data.data.student);
                // Get enrolled course IDs
                const enrolled = studentRes.data.data.courseProgress || [];
                setEnrolledCourses(enrolled.map(c => c.courseId));
            }
            if (coursesRes.data.success) {
                setCourses(coursesRes.data.data.courses || []);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch data");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedCourse) {
            setError("Please select a course");
            return;
        }

        // Check if already enrolled
        if (enrolledCourses.includes(selectedCourse)) {
            setError("Student is already enrolled in this course");
            return;
        }

        try {
            setSaving(true);
            setError("");
            const response = await API.post(`/admin/students/${studentId}/enroll/${selectedCourse}`);
            if (response.data.success) {
                setSuccess("Student enrolled successfully!");
                setTimeout(() => {
                    navigate(`/admin/students/${studentId}`);
                }, 2000);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to enroll student");
        } finally {
            setSaving(false);
        }
    };

    const isCourseEnrolled = (courseId) => {
        return enrolledCourses.includes(courseId);
    };

    if (loading) {
        return (
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                    <CircularProgress size={48} />
                </Box>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Paper sx={{ p: 4, borderRadius: 2 }}>
                {/* Header */}
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={() => navigate(`/admin/students/${studentId}`)}
                        sx={{ mr: 2 }}
                    >
                        Back
                    </Button>
                    <Box>
                        <Typography variant="h5" fontWeight="bold">
                            Enroll in Course
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Enroll {student?.name} in a new course
                        </Typography>
                    </Box>
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert severity="success" sx={{ mb: 3 }}>
                        {success}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        {/* Student Info */}
                        <Grid size={12}>
                            <Card
                                variant="outlined"
                                sx={{
                                    p: 2,
                                    bgcolor: alpha(theme.palette.primary.main, 0.04),
                                    borderColor: alpha(theme.palette.primary.main, 0.1),
                                }}
                            >
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <School sx={{ color: "primary.main" }} />
                                    <Box>
                                        <Typography variant="body2" color="text.secondary">
                                            Student
                                        </Typography>
                                        <Typography variant="h6" fontWeight="600">
                                            {student?.name}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {student?.email}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Card>
                        </Grid>

                        {/* Course Selection */}
                        <Grid size={12}>
                            <FormControl fullWidth required>
                                <InputLabel>Select Course</InputLabel>
                                <Select
                                    value={selectedCourse}
                                    onChange={(e) => setSelectedCourse(e.target.value)}
                                    label="Select Course"
                                >
                                    {courses.map((course) => {
                                        const enrolled = isCourseEnrolled(course._id);
                                        return (
                                            <MenuItem
                                                key={course._id}
                                                value={course._id}
                                                disabled={enrolled}
                                            >
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    <span>{course.title}</span>
                                                    {enrolled && (
                                                        <Chip
                                                            icon={<CheckCircle sx={{ fontSize: 14 }} />}
                                                            label="Enrolled"
                                                            size="small"
                                                            color="success"
                                                        />
                                                    )}
                                                </Stack>
                                            </MenuItem>
                                        );
                                    })}
                                </Select>
                            </FormControl>
                            {selectedCourse && isCourseEnrolled(selectedCourse) && (
                                <Alert severity="warning" sx={{ mt: 1 }}>
                                    This student is already enrolled in this course.
                                </Alert>
                            )}
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                        <Button
                            variant="outlined"
                            onClick={() => navigate(`/admin/students/${studentId}`)}
                            disabled={saving}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            startIcon={<Save />}
                            disabled={saving || !selectedCourse || isCourseEnrolled(selectedCourse)}
                        >
                            {saving ? "Enrolling..." : "Enroll Student"}
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
};

export default EnrollStudent;