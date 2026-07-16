// components/student/analytics/PerformanceDistribution.jsx
import {
    Box,
    Paper,
    Typography,
    Stack,
    useTheme,
    alpha,
} from "@mui/material";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";

const PerformanceDistribution = ({ data }) => {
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
                    No performance data available
                </Typography>
            </Paper>
        );
    }

    const chartData = data.labels.map((label, index) => ({
        name: label,
        value: data.data[index] || 0,
    }));

    const COLORS = [
        theme.palette.error.main,
        theme.palette.warning.main,
        theme.palette.info.main,
        theme.palette.success.light,
        theme.palette.success.main,
    ];

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const total = chartData.reduce((sum, item) => sum + item.value, 0);
            const percentage = total > 0 ? ((payload[0].payload.value / total) * 100).toFixed(1) : 0;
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
                        {payload[0].payload.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                        {payload[0].payload.value} attempts ({percentage}%)
                    </Typography>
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
            <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 2 }}>
                Performance Distribution
            </Typography>

            <Box sx={{ height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius="55%"
                            outerRadius="75%"
                            paddingAngle={2}
                            dataKey="value"
                            labelLine={false}
                        >
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                    stroke={theme.palette.background.paper}
                                    strokeWidth={2}
                                />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend
                            wrapperStyle={{ fontSize: 11 }}
                            iconType="circle"
                            layout="vertical"
                            verticalAlign="bottom"
                            align="center"
                        />
                    </PieChart>
                </ResponsiveContainer>
            </Box>
        </Paper>
    );
};

export default PerformanceDistribution;