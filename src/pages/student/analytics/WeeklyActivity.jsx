// components/student/analytics/WeeklyActivity.jsx
import {
    Box,
    Paper,
    Typography,
    Stack,
    useTheme,
    alpha,
} from "@mui/material";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

const WeeklyActivity = ({ data }) => {
    const theme = useTheme();

    if (!data || !data.labels || data.labels.length === 0) {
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
                    No activity data available
                </Typography>
            </Paper>
        );
    }

    const chartData = data.data.map((day, index) => ({
        day: day.day,
        quizzes: day.quizAttempts || 0,
        topics: day.topicsCompleted || 0,
        total: day.totalActivity || 0,
    }));

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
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
                    <Typography variant="caption" fontWeight="600" sx={{ display: "block" }}>
                        {label}
                    </Typography>
                    {payload.map((entry, index) => (
                        <Typography key={index} variant="caption" color="text.secondary" sx={{ display: "block" }}>
                            {entry.name}: {entry.value}
                        </Typography>
                    ))}
                </Box>
            );
        }
        return null;
    };

    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 2,
                border: 1,
                borderColor: "divider",
            }}
        >
            <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 3 }}>
                Weekly Activity
            </Typography>

            <Box sx={{ height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                        <XAxis
                            dataKey="day"
                            stroke={theme.palette.text.secondary}
                            tick={{ fontSize: 12 }}
                        />
                        <YAxis
                            stroke={theme.palette.text.secondary}
                            tick={{ fontSize: 12 }}
                            allowDecimals={false}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend
                            wrapperStyle={{ fontSize: 12 }}
                            iconType="circle"
                        />
                        <Bar
                            dataKey="quizzes"
                            fill={theme.palette.warning.main}
                            name="Quizzes"
                            radius={[4, 4, 0, 0]}
                        />
                        <Bar
                            dataKey="topics"
                            fill={theme.palette.success.main}
                            name="Topics"
                            radius={[4, 4, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </Box>

            <Stack direction="row" spacing={3} justifyContent="center" sx={{ mt: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 16, height: 16, borderRadius: 1, bgcolor: theme.palette.warning.main }} />
                    <Typography variant="caption" color="text.secondary">
                        Quizzes
                    </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 16, height: 16, borderRadius: 1, bgcolor: theme.palette.success.main }} />
                    <Typography variant="caption" color="text.secondary">
                        Topics
                    </Typography>
                </Stack>
            </Stack>
        </Paper>
    );
};

export default WeeklyActivity;