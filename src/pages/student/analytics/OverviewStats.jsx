// components/student/analytics/OverviewStats.jsx
import {
    Box,
    Grid,
    Paper,
    Typography,
    Stack,
    Divider,
    alpha,
    useTheme,
} from "@mui/material";
import {
    School,
    CheckCircle,
    PlayCircle,
    Lock,
    Quiz,
    TrendingUp,
} from "@mui/icons-material";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

const OverviewStats = ({ overview }) => {
    const theme = useTheme();

    // Course status data for pie chart
    const courseStatusData = [
        { name: "Completed", value: overview.completedCourses || 0 },
        { name: "In Progress", value: overview.inProgressCourses || 0 },
        { name: "Not Started", value: overview.notStartedCourses || 0 },
    ];

    const COLORS = [
        theme.palette.success.main,
        theme.palette.info.main,
        theme.palette.grey[400],
    ];

    // Topic status data
    const topicStatusData = [
        { name: "Completed", value: overview.completedTopics || 0, color: theme.palette.success.main },
        { name: "Unlocked", value: overview.unlockedTopics || 0, color: theme.palette.info.main },
        { name: "Locked", value: overview.lockedTopics || 0, color: theme.palette.grey[400] },
    ];

    const stats = [
        {
            title: "Courses",
            value: overview.totalCourses || 0,
            icon: <School />,
            color: "primary",
            chart: (
                <Box sx={{ height: 80, mt: 1 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={courseStatusData}
                                cx="50%"
                                cy="50%"
                                innerRadius={20}
                                outerRadius={35}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {courseStatusData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    borderRadius: 8,
                                    border: 'none',
                                    boxShadow: theme.shadows[2],
                                    fontSize: 12,
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </Box>
            ),
            subStats: [
                { label: "Completed", value: overview.completedCourses || 0, color: "success.main" },
                { label: "In Progress", value: overview.inProgressCourses || 0, color: "info.main" },
                { label: "Not Started", value: overview.notStartedCourses || 0, color: "grey.400" },
            ],
        },
        {
            title: "Topics",
            value: overview.totalTopics || 0,
            icon: <PlayCircle />,
            color: "info",
            chart: (
                <Box sx={{ height: 80, mt: 1 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={topicStatusData} layout="vertical">
                            <XAxis type="number" hide />
                            <YAxis type="category" dataKey="name" hide />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: 8,
                                    border: 'none',
                                    boxShadow: theme.shadows[2],
                                    fontSize: 12,
                                }}
                            />
                            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                {topicStatusData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </Box>
            ),
            subStats: [
                { label: "Completed", value: overview.completedTopics || 0, color: "success.main" },
                { label: "Unlocked", value: overview.unlockedTopics || 0, color: "info.main" },
                { label: "Locked", value: overview.lockedTopics || 0, color: "grey.400" },
            ],
        },
        {
            title: "Quizzes",
            value: overview.totalQuizAttempts || 0,
            icon: <Quiz />,
            color: "warning",
            chart: (
                <Box sx={{ height: 80, mt: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Box sx={{ position: "relative", display: "inline-flex" }}>
                        <Box sx={{ width: 70, height: 70 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: "Passed", value: overview.passedQuizzes || 0 },
                                            { name: "Failed", value: overview.failedQuizzes || 0 },
                                        ]}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={20}
                                        outerRadius={30}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        <Cell fill={theme.palette.success.main} />
                                        <Cell fill={theme.palette.error.main} />
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                        <Box
                            sx={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                textAlign: "center",
                            }}
                        >
                            <Typography variant="caption" fontWeight="700">
                                {overview.passRate || 0}%
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            ),
            subStats: [
                { label: "Passed", value: overview.passedQuizzes || 0, color: "success.main" },
                { label: "Failed", value: overview.failedQuizzes || 0, color: "error.main" },
                { label: "Pass Rate", value: `${overview.passRate || 0}%`, color: "info.main" },
            ],
        },
        {
            title: "Overall Progress",
            value: `${overview.overallProgress || 0}%`,
            icon: <TrendingUp />,
            color: "success",
            chart: (
                <Box sx={{ height: 80, mt: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Box sx={{ position: "relative", display: "inline-flex" }}>
                        <Box sx={{ width: 70, height: 70 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: "Progress", value: overview.overallProgress || 0 },
                                            { name: "Remaining", value: 100 - (overview.overallProgress || 0) },
                                        ]}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={20}
                                        outerRadius={30}
                                        startAngle={90}
                                        endAngle={-270}
                                        dataKey="value"
                                    >
                                        <Cell fill={theme.palette.success.main} />
                                        <Cell fill={theme.palette.grey[200]} />
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </Box>
                        <Box
                            sx={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                textAlign: "center",
                            }}
                        >
                            <Typography variant="caption" fontWeight="700">
                                {overview.overallProgress || 0}%
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            ),
            subStats: [
                { label: "Avg Score", value: `${overview.averageScore || 0}%`, color: "info.main" },
                { label: "Completed", value: `${overview.completedCourses || 0} Courses`, color: "success.main" },
            ],
        },
    ];

    return (
        <Grid container spacing={3}>
            {stats.map((stat, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2.5,
                            borderRadius: 2,
                            border: 1,
                            borderColor: "divider",
                            bgcolor: "background.paper",
                            height: "100%",
                        }}
                    >
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Box
                                sx={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    bgcolor: alpha(theme.palette[stat.color].main, 0.1),
                                    color: `${stat.color}.main`,
                                }}
                            >
                                {stat.icon}
                            </Box>
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    {stat.title}
                                </Typography>
                                <Typography variant="h5" fontWeight="700">
                                    {stat.value}
                                </Typography>
                            </Box>
                        </Stack>

                        <Divider sx={{ my: 1.5 }} />

                        {stat.chart}

                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 1 }}>
                            {stat.subStats.map((sub, idx) => (
                                <Box key={idx}>
                                    <Typography variant="caption" color="text.secondary">
                                        {sub.label}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight="600"
                                        sx={{ color: sub.color ? theme.palette[sub.color] : "text.primary" }}
                                    >
                                        {sub.value}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
};

export default OverviewStats;