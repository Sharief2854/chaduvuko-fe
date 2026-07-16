// components/student/analytics/TopicPerformance.jsx
import {
    Box,
    Paper,
    Typography,
    Chip,
    Stack,
    LinearProgress,
    alpha,
    useTheme,
} from "@mui/material";
import {
    CheckCircle,
    Lock,
    LockOpen,
    TrendingUp,
} from "@mui/icons-material";
import {
    RadialBarChart,
    RadialBar,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";

const TopicPerformance = ({ topics }) => {
    const theme = useTheme();

    if (!topics || topics.length === 0) {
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
                <Typography variant="h6" color="text.secondary">
                    No topics available
                </Typography>
            </Paper>
        );
    }

    // Prepare data for radial chart
    const chartData = topics.map((topic, index) => ({
        name: topic.topicName.length > 12 ? topic.topicName.substring(0, 12) + '...' : topic.topicName,
        progress: topic.progress || 0,
        fullName: topic.topicName,
        status: topic.status,
        avgScore: topic.avgScore || 0,
    }));

    const getStatusIcon = (status) => {
        switch (status) {
            case "completed":
                return <CheckCircle sx={{ color: "success.main", fontSize: 16 }} />;
            case "unlocked":
                return <LockOpen sx={{ color: "info.main", fontSize: 16 }} />;
            default:
                return <Lock sx={{ color: "text.disabled", fontSize: 16 }} />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "completed":
                return "success";
            case "unlocked":
                return "info";
            default:
                return "default";
        }
    };

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <Box
                    sx={{
                        bgcolor: "background.paper",
                        p: 1.5,
                        borderRadius: 1,
                        border: 1,
                        borderColor: "divider",
                        boxShadow: 2,
                    }}
                >
                    <Typography variant="body2" fontWeight="600">
                        {data.fullName || data.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                        Progress: {data.progress}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                        Status: {data.status}
                    </Typography>
                    {data.avgScore > 0 && (
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                            Avg Score: {data.avgScore}%
                        </Typography>
                    )}
                </Box>
            );
        }
        return null;
    };

    return (
        <Stack spacing={3}>
            {/* Radial Chart for Topic Progress */}
            {topics.length > 1 && (
                <Box sx={{ height: 200, width: "100%" }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <RadialBarChart
                            cx="50%"
                            cy="50%"
                            innerRadius="30%"
                            outerRadius="100%"
                            data={chartData}
                            startAngle={180}
                            endAngle={-180}
                        >
                            <RadialBar
                                minAngle={15}
                                background
                                clockWise
                                dataKey="progress"
                                cornerRadius="50%"
                                label={{ fill: theme.palette.text.secondary, fontSize: 10, position: 'insideStart' }}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend
                                iconSize={10}
                                wrapperStyle={{ fontSize: 11 }}
                                layout="horizontal"
                                verticalAlign="bottom"
                                align="center"
                            />
                        </RadialBarChart>
                    </ResponsiveContainer>
                </Box>
            )}

            {/* Topic Cards */}
            <Stack spacing={2}>
                {topics.map((topic, index) => (
                    <Paper
                        key={topic.topicId || index}
                        elevation={0}
                        sx={{
                            p: 2.5,
                            borderRadius: 2,
                            border: 1,
                            borderColor: "divider",
                            bgcolor: topic.status === "completed"
                                ? alpha(theme.palette.success.main, 0.02)
                                : "background.paper",
                        }}
                    >
                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            justifyContent="space-between"
                            alignItems={{ xs: "flex-start", sm: "center" }}
                            spacing={2}
                        >
                            <Box>
                                <Stack direction="row" spacing={1} alignItems="center">
                                    {getStatusIcon(topic.status)}
                                    <Typography variant="subtitle1" fontWeight="600">
                                        {topic.topicName}
                                    </Typography>
                                    <Chip
                                        label={topic.status}
                                        size="small"
                                        color={getStatusColor(topic.status)}
                                        sx={{ height: 20, fontSize: "0.65rem" }}
                                    />
                                </Stack>
                                <Typography variant="caption" color="text.secondary">
                                    {topic.courseName}
                                </Typography>
                            </Box>

                            <Stack direction="row" spacing={3} alignItems="center">
                                <Box sx={{ textAlign: "center" }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Progress
                                    </Typography>
                                    <Typography variant="h6" fontWeight="600">
                                        {topic.progress || 0}%
                                    </Typography>
                                </Box>
                                <Box sx={{ textAlign: "center" }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Quizzes
                                    </Typography>
                                    <Typography variant="h6" fontWeight="600">
                                        {topic.quizzesCompleted}/{topic.totalQuizzes}
                                    </Typography>
                                </Box>
                                {topic.avgScore > 0 && (
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Avg Score
                                        </Typography>
                                        <Typography
                                            variant="h6"
                                            fontWeight="600"
                                            color={topic.avgScore >= 70 ? "success.main" : "warning.main"}
                                        >
                                            {topic.avgScore || 0}%
                                        </Typography>
                                    </Box>
                                )}
                            </Stack>
                        </Stack>

                        <LinearProgress
                            variant="determinate"
                            value={topic.progress || 0}
                            sx={{
                                mt: 2,
                                height: 6,
                                borderRadius: 3,
                                bgcolor: alpha(theme.palette.primary.main, 0.08),
                            }}
                        />
                    </Paper>
                ))}
            </Stack>
        </Stack>
    );
};

export default TopicPerformance;