// components/student/analytics/CourseAnalytics.jsx
import {
    Box,
    Paper,
    Typography,
    LinearProgress,
    Chip,
    Stack,
    Card,
    CardContent,
    alpha,
    useTheme,
} from "@mui/material";
import {
    School,
    CheckCircle,
    PlayCircle,
    TrendingUp,
    TrendingDown,
} from "@mui/icons-material";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from "recharts";

const CourseAnalytics = ({ courses }) => {
    const theme = useTheme();

    if (!courses || courses.length === 0) {
        return (
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    textAlign: "center",
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                }}
            >
                <School sx={{ fontSize: 48, opacity: 0.2, mb: 1 }} />
                <Typography variant="h6" color="text.secondary">
                    No courses enrolled yet
                </Typography>
            </Paper>
        );
    }

    // Prepare chart data
    const chartData = courses.map(course => ({
        name: course.courseTitle.length > 15 ? course.courseTitle.substring(0, 15) + '...' : course.courseTitle,
        progress: course.progress || 0,
        fullName: course.courseTitle,
    }));

    const getColor = (value) => {
        if (value >= 80) return theme.palette.success.main;
        if (value >= 50) return theme.palette.info.main;
        if (value >= 30) return theme.palette.warning.main;
        return theme.palette.error.main;
    };

    return (
        <Stack spacing={3}>
            {/* Course Progress Chart */}
            <Box sx={{ height: 200, mb: 2 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 50, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} horizontal={false} />
                        <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                        <YAxis
                            type="category"
                            dataKey="name"
                            tick={{ fontSize: 11 }}
                            width={80}
                        />
                        <Tooltip
                            contentStyle={{
                                borderRadius: 8,
                                border: 'none',
                                boxShadow: theme.shadows[2],
                                fontSize: 12,
                            }}
                            formatter={(value) => [`${value}%`, 'Progress']}
                            labelFormatter={(label) => {
                                const course = courses.find(c => c.courseTitle.includes(label.replace('...', '')));
                                return course ? course.courseTitle : label;
                            }}
                        />
                        <Bar dataKey="progress" radius={[0, 4, 4, 0]}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={getColor(entry.progress)} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </Box>

            {/* Course Cards */}
            {courses.map((course) => (
                <Card
                    key={course.courseId}
                    elevation={0}
                    sx={{
                        borderRadius: 2,
                        border: 1,
                        borderColor: "divider",
                        overflow: "hidden",
                    }}
                >
                    <CardContent sx={{ p: 3 }}>
                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            justifyContent="space-between"
                            alignItems={{ xs: "flex-start", sm: "center" }}
                            spacing={2}
                        >
                            <Box>
                                <Typography variant="h6" fontWeight="600">
                                    {course.courseTitle}
                                </Typography>
                                <Stack direction="row" spacing={1} sx={{ mt: 0.5, flexWrap: "wrap" }}>
                                    <Chip
                                        label={`${course.completedTopics}/${course.totalTopics} Topics`}
                                        size="small"
                                        variant="outlined"
                                    />
                                    <Chip
                                        label={`${course.totalQuizAttempts} Quizzes`}
                                        size="small"
                                        variant="outlined"
                                    />
                                    <Chip
                                        icon={<TrendingUp sx={{ fontSize: 14 }} />}
                                        label={`Avg Score: ${course.avgQuizScore}%`}
                                        size="small"
                                        color={course.avgQuizScore >= 70 ? "success" : "warning"}
                                    />
                                </Stack>
                            </Box>

                            <Stack direction="row" spacing={2} alignItems="center">
                                <Chip
                                    label={course.completed ? "Completed" : "In Progress"}
                                    color={course.completed ? "success" : "primary"}
                                    size="small"
                                    icon={course.completed ? <CheckCircle /> : <PlayCircle />}
                                />
                                <Box sx={{ minWidth: 80, textAlign: "right" }}>
                                    <Typography variant="h6" fontWeight="700">
                                        {course.progress}%
                                    </Typography>
                                </Box>
                            </Stack>
                        </Stack>

                        <LinearProgress
                            variant="determinate"
                            value={course.progress || 0}
                            sx={{
                                mt: 2,
                                height: 8,
                                borderRadius: 4,
                                bgcolor: alpha(theme.palette.primary.main, 0.08),
                            }}
                        />

                        {course.currentTopic && (
                            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                                Current Topic: <strong>{course.currentTopic}</strong>
                            </Typography>
                        )}

                        {course.lastCompletedTopic && (
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                                Last Completed: <strong>{course.lastCompletedTopic}</strong>
                            </Typography>
                        )}
                    </CardContent>
                </Card>
            ))}
        </Stack>
    );
};

export default CourseAnalytics;