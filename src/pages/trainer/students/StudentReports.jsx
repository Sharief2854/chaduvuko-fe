// pages/trainer/StudentReports.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Stack,
    Chip,
    CircularProgress,
    Alert,
    Button,
    useTheme,
    alpha,
} from "@mui/material";
import {
    People,
    School,
    CheckCircle,
    TrendingUp,
    PersonAdd,
    Timer,
    ArrowForward,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import API from "../../../api/API";
import StudentList from "./StudentList";


const StudentReports = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [statistics, setStatistics] = useState(null);

    useEffect(() => {
        fetchStatistics();
    }, []);

    const fetchStatistics = async () => {
        try {
            setLoading(true);
            const response = await API.get("/trainer/students/statistics");
            if (response.data.success) {
                setStatistics(response.data.data);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch statistics");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress />
            </Box>
        );
    }

    const stats = [
        {
            title: "Total Students",
            value: statistics?.totalStudents || 0,
            icon: <People />,
            color: "primary",
            subtitle: `${statistics?.recentStudents || 0} new this week`,
        },
        {
            title: "Active Students",
            value: statistics?.activeStudents || 0,
            icon: <Timer />,
            color: "success",
            subtitle: "Active in last 30 days",
        },
        {
            title: "Enrolled Students",
            value: statistics?.enrolledStudents || 0,
            icon: <School />,
            color: "info",
            subtitle: `${Math.round((statistics?.enrolledStudents / statistics?.totalStudents) * 100) || 0}% of total`,
        },
        {
            title: "Course Completed",
            value: statistics?.completedStudents || 0,
            icon: <CheckCircle />,
            color: "warning",
            subtitle: "Completed at least one course",
        },
    ];

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
                <Box>
                    <Typography variant="h4" fontWeight="bold">
                        Student Reports
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Track and manage all students
                    </Typography>
                </Box>
                {/* <Button
                    variant="contained"
                    startIcon={<PersonAdd />}
                    onClick={() => navigate("/trainer/students/add")}
                >
                    Add Student
                </Button> */}
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                    {error}
                </Alert>
            )}

            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {stats.map((stat, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                        <Card
                            elevation={0}
                            sx={{
                                border: 1,
                                borderColor: "divider",
                                borderRadius: 2,
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    transform: "translateY(-4px)",
                                    boxShadow: theme.shadows[4],
                                },
                            }}
                        >
                            <CardContent>
                                <Stack direction="row" alignItems="center" justifyContent="space-between">
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            {stat.title}
                                        </Typography>
                                        <Typography variant="h4" fontWeight="700">
                                            {stat.value}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {stat.subtitle}
                                        </Typography>
                                    </Box>
                                    <Box
                                        sx={{
                                            p: 1.5,
                                            borderRadius: "50%",
                                            bgcolor: alpha(theme.palette[stat.color].main, 0.1),
                                            color: `${stat.color}.main`,
                                        }}
                                    >
                                        {stat.icon}
                                    </Box>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Average Progress Card */}
            <Card
                elevation={0}
                sx={{
                    mb: 4,
                    p: 3,
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.primary.main, 0.02),
                }}
            >
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center" justifyContent="space-between">
                    <Box>
                        <Typography variant="subtitle1" fontWeight="600">
                            Average Student Progress
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Overall progress across all courses
                        </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Typography variant="h3" fontWeight="700" color="primary.main">
                            {statistics?.averageProgress || 0}%
                        </Typography>
                        <Chip
                            label={`${statistics?.completedStudents || 0} students completed`}
                            color="success"
                            size="small"
                        />
                    </Box>
                </Stack>
            </Card>

            {/* Student List */}
            <StudentList />
        </Container>
    );
};

export default StudentReports;