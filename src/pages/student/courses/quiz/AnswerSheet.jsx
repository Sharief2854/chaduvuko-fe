// components/student/AnswerSheet.jsx
import {
    Box,
    Paper,
    Typography,
    Chip,
    Divider,
    Grid,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    useTheme,
    alpha,
} from "@mui/material";
import {
    ExpandMore,
    CheckCircle,
    Cancel,
    RadioButtonUnchecked,
    // CheckCircleOutline,
    Info,
} from "@mui/icons-material";

const AnswerSheet = ({ answerSheet, showCorrectAnswers = true, compact = false }) => {
    const theme = useTheme();

    if (!answerSheet || answerSheet.length === 0) {
        return (
            <Box sx={{ p: 2, textAlign: "center" }}>
                <Typography color="text.secondary">No answers available</Typography>
            </Box>
        );
    }

    const getOptionLabel = (index) => {
        return String.fromCharCode(65 + index); // A, B, C, D, ...
    };

    const getStatusIcon = (isCorrect) => {
        if (isCorrect === true) {
            return <CheckCircle sx={{ color: "success.main", fontSize: 20 }} />;
        } else if (isCorrect === false) {
            return <Cancel sx={{ color: "error.main", fontSize: 20 }} />;
        }
        return <RadioButtonUnchecked sx={{ color: "text.disabled", fontSize: 20 }} />;
    };

    const getOptionColor = (optionIndex, selectedOption, correctOption, isCorrect) => {
        if (selectedOption === null || selectedOption === undefined) {
            return "text.disabled";
        }
        if (optionIndex === correctOption) {
            return "success.main";
        }
        if (optionIndex === selectedOption && !isCorrect) {
            return "error.main";
        }
        return "text.secondary";
    };

    const getOptionBgColor = (optionIndex, selectedOption, correctOption, isCorrect) => {
        if (selectedOption === null || selectedOption === undefined) {
            return "transparent";
        }
        if (optionIndex === correctOption) {
            return alpha(theme.palette.success.main, 0.1);
        }
        if (optionIndex === selectedOption && !isCorrect) {
            return alpha(theme.palette.error.main, 0.1);
        }
        return "transparent";
    };

    // Calculate statistics
    const totalQuestions = answerSheet.length;
    const correctAnswers = answerSheet.filter(a => a.isCorrect === true).length;
    const wrongAnswers = answerSheet.filter(a => a.isCorrect === false && a.selectedOption !== null && a.selectedOption !== undefined).length;
    const unattempted = answerSheet.filter(a => a.selectedOption === null || a.selectedOption === undefined).length;
    const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

    if (compact) {
        return (
            <Box>
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 2 }}>
                    <Chip
                        icon={<CheckCircle />}
                        label={`Correct: ${correctAnswers}`}
                        color="success"
                        size="small"
                    />
                    <Chip
                        icon={<Cancel />}
                        label={`Wrong: ${wrongAnswers}`}
                        color="error"
                        size="small"
                    />
                    {unattempted > 0 && (
                        <Chip
                            icon={<RadioButtonUnchecked />}
                            label={`Unattempted: ${unattempted}`}
                            color="default"
                            size="small"
                        />
                    )}
                    <Chip
                        label={`Accuracy: ${accuracy}%`}
                        color="primary"
                        size="small"
                        variant="outlined"
                    />
                </Box>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                    {answerSheet.map((answer, index) => (
                        <Box
                            key={index}
                            sx={{
                                width: 32,
                                height: 32,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                bgcolor: answer.isCorrect === true
                                    ? alpha(theme.palette.success.main, 0.2)
                                    : answer.isCorrect === false && answer.selectedOption !== null && answer.selectedOption !== undefined
                                        ? alpha(theme.palette.error.main, 0.2)
                                        : alpha(theme.palette.grey[500], 0.2),
                                border: 1,
                                borderColor: answer.isCorrect === true
                                    ? "success.main"
                                    : answer.isCorrect === false && answer.selectedOption !== null && answer.selectedOption !== undefined
                                        ? "error.main"
                                        : "grey.400",
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                color: answer.isCorrect === true
                                    ? "success.main"
                                    : answer.isCorrect === false && answer.selectedOption !== null && answer.selectedOption !== undefined
                                        ? "error.main"
                                        : "text.secondary",
                            }}
                        >
                            {index + 1}
                        </Box>
                    ))}
                </Box>
            </Box>
        );
    }

    return (
        <Box>
            {/* Summary Statistics */}
            <Paper
                elevation={0}
                sx={{
                    p: 2,
                    mb: 3,
                    bgcolor: alpha(theme.palette.primary.main, 0.04),
                    borderRadius: 2,
                    border: 1,
                    borderColor: alpha(theme.palette.primary.main, 0.1),
                }}
            >
                <Grid container spacing={2}>
                    <Grid size={{ xs: 6, sm: 3 }}>
                        <Typography variant="caption" color="text.secondary">
                            Total Questions
                        </Typography>
                        <Typography variant="h6" fontWeight={600}>
                            {totalQuestions}
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 6, sm: 3 }}>
                        <Typography variant="caption" color="text.secondary">
                            Correct
                        </Typography>
                        <Typography variant="h6" fontWeight={600} color="success.main">
                            {correctAnswers}
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 6, sm: 3 }}>
                        <Typography variant="caption" color="text.secondary">
                            Wrong
                        </Typography>
                        <Typography variant="h6" fontWeight={600} color="error.main">
                            {wrongAnswers}
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 6, sm: 3 }}>
                        <Typography variant="caption" color="text.secondary">
                            Accuracy
                        </Typography>
                        <Typography variant="h6" fontWeight={600} color="primary.main">
                            {accuracy}%
                        </Typography>
                    </Grid>
                </Grid>
            </Paper>

            {/* Questions List */}
            {answerSheet.map((answer, index) => {
                const isCorrect = answer.isCorrect;
                const selectedOption = answer.selectedOption;
                const correctOption = answer.correctOption;
                const options = answer.options || [];

                return (
                    <Accordion
                        key={index}
                        elevation={0}
                        sx={{
                            mb: 1.5,
                            border: 1,
                            borderColor: isCorrect === true
                                ? alpha(theme.palette.success.main, 0.3)
                                : isCorrect === false && selectedOption !== null && selectedOption !== undefined
                                    ? alpha(theme.palette.error.main, 0.3)
                                    : alpha(theme.palette.grey[500], 0.3),
                            borderRadius: 2,
                            "&:before": {
                                display: "none",
                            },
                            "&.Mui-expanded": {
                                margin: 0,
                                mb: 1.5,
                            },
                        }}
                    >
                        <AccordionSummary
                            expandIcon={<ExpandMore />}
                            sx={{
                                bgcolor: isCorrect === true
                                    ? alpha(theme.palette.success.main, 0.04)
                                    : isCorrect === false && selectedOption !== null && selectedOption !== undefined
                                        ? alpha(theme.palette.error.main, 0.04)
                                        : "transparent",
                                borderRadius: 2,
                                "&.Mui-expanded": {
                                    borderRadius: "8px 8px 0 0",
                                },
                            }}
                        >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 2, width: "100%" }}>
                                <Box
                                    sx={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: "50%",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        bgcolor: isCorrect === true
                                            ? "success.main"
                                            : isCorrect === false && selectedOption !== null && selectedOption !== undefined
                                                ? "error.main"
                                                : "grey.400",
                                        color: "white",
                                        fontSize: "0.75rem",
                                        fontWeight: 600,
                                        flexShrink: 0,
                                    }}
                                >
                                    {index + 1}
                                </Box>
                                <Typography variant="body2" fontWeight={500} sx={{ flex: 1 }}>
                                    {answer.question || `Question ${index + 1}`}
                                </Typography>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <Chip
                                        size="small"
                                        icon={getStatusIcon(isCorrect)}
                                        label={isCorrect === true ? "Correct" : isCorrect === false && selectedOption !== null && selectedOption !== undefined ? "Wrong" : "Unattempted"}
                                        color={isCorrect === true ? "success" : isCorrect === false && selectedOption !== null && selectedOption !== undefined ? "error" : "default"}
                                        sx={{ height: 24, fontSize: "0.7rem" }}
                                    />
                                    <Chip
                                        size="small"
                                        label={`${answer.marksAwarded || 0}/${answer.marks || 1}`}
                                        variant="outlined"
                                        sx={{ height: 24, fontSize: "0.7rem" }}
                                    />
                                </Box>
                            </Box>
                        </AccordionSummary>

                        <AccordionDetails sx={{ pt: 0 }}>
                            <Divider sx={{ mb: 2 }} />

                            {/* Options */}
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                                {options.map((option, optIndex) => {
                                    const isSelected = selectedOption === optIndex;
                                    const isCorrectOption = correctOption === optIndex;
                                    const isWrongSelection = isSelected && !isCorrect;

                                    return (
                                        <Box
                                            key={optIndex}
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 1.5,
                                                p: 1.5,
                                                borderRadius: 1,
                                                bgcolor: getOptionBgColor(optIndex, selectedOption, correctOption, isCorrect),
                                                border: 1,
                                                borderColor: isSelected
                                                    ? isCorrectOption
                                                        ? "success.main"
                                                        : "error.main"
                                                    : isCorrectOption && showCorrectAnswers
                                                        ? "success.main"
                                                        : "transparent",
                                            }}
                                        >
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    fontWeight: 600,
                                                    color: getOptionColor(optIndex, selectedOption, correctOption, isCorrect),
                                                    minWidth: 24,
                                                }}
                                            >
                                                {getOptionLabel(optIndex)}.
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    flex: 1,
                                                    color: getOptionColor(optIndex, selectedOption, correctOption, isCorrect),
                                                }}
                                            >
                                                {option}
                                            </Typography>
                                            {isSelected && (
                                                <Chip
                                                    size="small"
                                                    icon={isCorrectOption ? <CheckCircle /> : <Cancel />}
                                                    label={isCorrectOption ? "Your Answer" : "Wrong Answer"}
                                                    color={isCorrectOption ? "success" : "error"}
                                                    sx={{ height: 20, fontSize: "0.6rem" }}
                                                />
                                            )}
                                            {isCorrectOption && showCorrectAnswers && !isSelected && (
                                                <Chip
                                                    size="small"
                                                    // icon={<CheckCircleOutline />}
                                                    label="Correct Answer"
                                                    color="success"
                                                    variant="outlined"
                                                    sx={{ height: 20, fontSize: "0.6rem" }}
                                                />
                                            )}
                                        </Box>
                                    );
                                })}
                            </Box>

                            {/* Explanation */}
                            {answer.explanation && (
                                <Box sx={{ mt: 2, p: 1.5, bgcolor: alpha(theme.palette.info.main, 0.05), borderRadius: 1 }}>
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        <Info sx={{ fontSize: 18, color: "info.main" }} />
                                        <Typography variant="caption" color="info.main" fontWeight={600}>
                                            Explanation:
                                        </Typography>
                                    </Box>
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                        {answer.explanation}
                                    </Typography>
                                </Box>
                            )}

                            {/* Marks and Feedback */}
                            <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <Typography variant="caption" color="text.secondary">
                                    Marks awarded: {answer.marksAwarded || 0} / {answer.marks || 1}
                                </Typography>
                                {isCorrect === false && selectedOption !== null && selectedOption !== undefined && (
                                    <Typography variant="caption" color="error.main">
                                        The correct answer was option {getOptionLabel(correctOption)}
                                    </Typography>
                                )}
                                {(selectedOption === null || selectedOption === undefined) && (
                                    <Typography variant="caption" color="text.secondary">
                                        Question not attempted
                                    </Typography>
                                )}
                            </Box>
                        </AccordionDetails>
                    </Accordion>
                );
            })}
        </Box>
    );
};

export default AnswerSheet;