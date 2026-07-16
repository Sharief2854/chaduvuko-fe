// components/trainer/StudentAttemptDetailsDialog.jsx
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Chip,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Box,
    Divider,
    IconButton,
    Collapse,
    useTheme,
    alpha,
} from "@mui/material";
import {
    ExpandMore,
    ExpandLess,
    CheckCircle,
    Cancel,
    AccessTime,
} from "@mui/icons-material";
import { useState } from "react";
import AnswerSheet from "../../student/courses/quiz/AnswerSheet";

const StudentAttemptDetailsDialog = ({ open, onClose, data }) => {
    const theme = useTheme();
    const [expandedAttempt, setExpandedAttempt] = useState(null);

    if (!data) return null;

    const { quiz, student, attempts, totalAttempts, passedAttempts, bestScore, averageScore } = data;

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

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="lg"
            fullWidth
            PaperProps={{
                sx: { borderRadius: 2, maxHeight: "90vh" },
            }}
        >
            <DialogTitle>
                <Box>
                    <Typography variant="h6" fontWeight="700">
                        {student.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {student.email} • {quiz.title}
                    </Typography>
                    <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                        <Chip
                            label={`${totalAttempts} Attempts`}
                            size="small"
                            color="primary"
                        />
                        <Chip
                            label={`${passedAttempts} Passed`}
                            size="small"
                            color="success"
                        />
                        <Chip
                            label={`Best: ${bestScore}%`}
                            size="small"
                            color="warning"
                        />
                        <Chip
                            label={`Avg: ${averageScore}%`}
                            size="small"
                            color="info"
                        />
                    </Stack>
                </Box>
            </DialogTitle>

            <DialogContent dividers>
                {attempts.map((attempt) => {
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
                            {/* Attempt Header */}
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

                            {/* Attempt Details */}
                            <Collapse in={isExpanded}>
                                <Divider />
                                <Box sx={{ p: 2 }}>
                                    <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                                        Answer Sheet
                                    </Typography>
                                    <AnswerSheet
                                        answerSheet={attempt.answers}
                                        showCorrectAnswers={true}
                                        compact={false}
                                    />
                                </Box>
                            </Collapse>
                        </Paper>
                    );
                })}
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Close</Button>
            </DialogActions>
        </Dialog>
    );
};

export default StudentAttemptDetailsDialog;