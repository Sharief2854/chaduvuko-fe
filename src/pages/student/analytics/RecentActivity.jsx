// components/student/analytics/RecentActivity.jsx
import {
    Box,
    Paper,
    Typography,
    Stack,
    Chip,
    Divider,
    alpha,
    useTheme,
} from "@mui/material";
import {
    Quiz,
    CheckCircle,
    Cancel,
    School,
    AccessTime,
} from "@mui/icons-material";

const RecentActivity = ({ attempts, completedTopics }) => {
    const theme = useTheme();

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
        });
    };

    return (
        <Stack spacing={3}>
            {/* Quiz Attempts */}
            <Paper
                elevation={0}
                sx={{
                    p: 2.5,
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                }}
            >
                <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 2 }}>
                    Recent Quiz Attempts
                </Typography>

                {attempts && attempts.length > 0 ? (
                    <Stack spacing={1.5}>
                        {attempts.map((attempt, index) => (
                            <Box key={index}>
                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    justifyContent="space-between"
                                    alignItems={{ xs: "flex-start", sm: "center" }}
                                    spacing={1}
                                >
                                    <Box>
                                        <Typography variant="body2" fontWeight="500">
                                            {attempt.quizTitle}
                                        </Typography>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Typography variant="caption" color="text.secondary">
                                                {attempt.courseName}
                                            </Typography>
                                            <Chip
                                                label={`Attempt #${attempt.attemptNo}`}
                                                size="small"
                                                variant="outlined"
                                                sx={{ height: 18, fontSize: "0.6rem" }}
                                            />
                                        </Stack>
                                    </Box>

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
                                                %
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontWeight="600"
                                                color={attempt.passed ? "success.main" : "error.main"}
                                            >
                                                {attempt.percentage}%
                                            </Typography>
                                        </Box>
                                        <Chip
                                            label={attempt.passed ? "Passed" : "Failed"}
                                            color={attempt.passed ? "success" : "error"}
                                            size="small"
                                            icon={attempt.passed ? <CheckCircle /> : <Cancel />}
                                        />
                                    </Stack>
                                </Stack>
                                <Divider sx={{ mt: 1 }} />
                            </Box>
                        ))}
                    </Stack>
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        No quiz attempts yet
                    </Typography>
                )}
            </Paper>

            {/* Completed Topics */}
            <Paper
                elevation={0}
                sx={{
                    p: 2.5,
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                }}
            >
                <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 2 }}>
                    Recently Completed Topics
                </Typography>

                {completedTopics && completedTopics.length > 0 ? (
                    <Stack spacing={1.5}>
                        {completedTopics.map((topic, index) => (
                            <Box key={index}>
                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    justifyContent="space-between"
                                    alignItems={{ xs: "flex-start", sm: "center" }}
                                    spacing={1}
                                >
                                    <Box>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <CheckCircle sx={{ fontSize: 16, color: "success.main" }} />
                                            <Typography variant="body2" fontWeight="500">
                                                {topic.topicName}
                                            </Typography>
                                        </Stack>
                                        <Typography variant="caption" color="text.secondary">
                                            {topic.courseName}
                                        </Typography>
                                    </Box>
                                    <Chip
                                        icon={<AccessTime sx={{ fontSize: 14 }} />}
                                        label={formatDate(topic.completedAt)}
                                        size="small"
                                        variant="outlined"
                                    />
                                </Stack>
                                <Divider sx={{ mt: 1 }} />
                            </Box>
                        ))}
                    </Stack>
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        No topics completed yet
                    </Typography>
                )}
            </Paper>
        </Stack>
    );
};

export default RecentActivity;