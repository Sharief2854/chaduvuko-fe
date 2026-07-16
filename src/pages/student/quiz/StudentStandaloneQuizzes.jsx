// pages/student/StudentStandaloneQuizzes.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Grid,
    Card,
    CardContent,
    CardActions,
    Typography,
    Button,
    Chip,
    Stack,
    TextField,
    MenuItem,
    InputAdornment,
    CircularProgress,
    Pagination,
    Alert,
    useTheme,
    alpha,
    Tooltip,
    IconButton,
} from "@mui/material";
import {
    Quiz,
    Search,
    AccessTime,
    TrendingUp,
    Lock,
    LockOpen,
    CheckCircle,
    Cancel,
    FilterList,
    Clear,
    PlayArrow,
    Visibility,
    EmojiEvents,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import API from "../../../api/API";

const StudentStandaloneQuizzes = () => {
    const navigate = useNavigate();
    const theme = useTheme();

    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [filters, setFilters] = useState({
        search: "",
        category: "",
        difficulty: "",
    });
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        fetchQuizzes();
    }, [page, filters]);

    const fetchQuizzes = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await API.get("/student/standalone/quizzes", {
                params: {
                    page,
                    limit: 9,
                    ...filters,
                },
            });

            if (response.data.success) {
                setQuizzes(response.data.data.quizzes);
                setTotalPages(response.data.data.totalPages);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch quizzes");
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (field, value) => {
        setFilters({ ...filters, [field]: value });
        setPage(1);
    };

    const handleClearFilters = () => {
        setFilters({
            search: "",
            category: "",
            difficulty: "",
        });
        setPage(1);
    };

    const handleStartQuiz = (quizId, isCodeRequired) => {
        if (isCodeRequired) {
            navigate(`${quizId}/access`);
        } else {
            navigate(`${quizId}/take`);
        }
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case "beginner":
                return "success";
            case "intermediate":
                return "warning";
            case "advanced":
                return "error";
            default:
                return "default";
        }
    };

    const getDifficultyLabel = (difficulty) => {
        switch (difficulty) {
            case "beginner":
                return "Beginner";
            case "intermediate":
                return "Intermediate";
            case "advanced":
                return "Advanced";
            default:
                return difficulty;
        }
    };

    if (loading) {
        return (
            <Box
                display="flex"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                minHeight="60vh"
                gap={2}
            >
                <CircularProgress size={48} />
                <Typography variant="body2" color="text.secondary">
                    Loading quizzes...
                </Typography>
            </Box>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight="700" gutterBottom>
                    Practice Quizzes
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Test your knowledge with standalone quizzes
                </Typography>
            </Box>

            {/* Search & Filters */}
            <Box sx={{ mb: 3 }}>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    alignItems="center"
                >
                    <TextField
                        fullWidth
                        placeholder="Search quizzes by title or description..."
                        value={filters.search}
                        onChange={(e) => handleFilterChange("search", e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                            endAdornment: filters.search && (
                                <InputAdornment position="end">
                                    <IconButton
                                        size="small"
                                        onClick={() => handleFilterChange("search", "")}
                                    >
                                        <Clear fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />
                    <Box sx={{ display: "flex", gap: 1, flexShrink: 0 }}>
                        <Button
                            variant="outlined"
                            startIcon={<FilterList />}
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            Filters
                        </Button>
                        {(filters.category || filters.difficulty) && (
                            <Button
                                variant="text"
                                color="error"
                                onClick={handleClearFilters}
                                size="small"
                            >
                                Clear All
                            </Button>
                        )}
                    </Box>
                </Stack>

                {/* Advanced Filters */}
                {showFilters && (
                    <Box sx={{ mt: 2, display: "flex", gap: 2, flexWrap: "wrap" }}>
                        <TextField
                            select
                            label="Category"
                            value={filters.category}
                            onChange={(e) => handleFilterChange("category", e.target.value)}
                            size="small"
                            sx={{ minWidth: 150 }}
                        >
                            <MenuItem value="">All Categories</MenuItem>
                            <MenuItem value="Programming">Programming</MenuItem>
                            <MenuItem value="Design">Design</MenuItem>
                            <MenuItem value="Business">Business</MenuItem>
                            <MenuItem value="Science">Science</MenuItem>
                            <MenuItem value="Math">Math</MenuItem>
                            <MenuItem value="Language">Language</MenuItem>
                            <MenuItem value="Other">Other</MenuItem>
                        </TextField>
                        <TextField
                            select
                            label="Difficulty"
                            value={filters.difficulty}
                            onChange={(e) => handleFilterChange("difficulty", e.target.value)}
                            size="small"
                            sx={{ minWidth: 150 }}
                        >
                            <MenuItem value="">All Levels</MenuItem>
                            <MenuItem value="beginner">Beginner</MenuItem>
                            <MenuItem value="intermediate">Intermediate</MenuItem>
                            <MenuItem value="advanced">Advanced</MenuItem>
                        </TextField>
                    </Box>
                )}
            </Box>

            {/* Error Alert */}
            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                    {error}
                </Alert>
            )}

            {/* Quiz Grid */}
            {quizzes.length === 0 ? (
                <Box sx={{ textAlign: "center", py: 8 }}>
                    <Quiz sx={{ fontSize: 64, opacity: 0.2, mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                        No quizzes available
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {filters.search || filters.category || filters.difficulty
                            ? "Try adjusting your filters"
                            : "Check back later for new quizzes"}
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {quizzes.map((quiz) => {
                        const isPassed = quiz.hasPassed === true;
                        const isMaxAttempts = quiz.attemptsCount >= quiz.maxAttempts && !isPassed;

                        return (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={quiz._id}>
                                <Card
                                    elevation={0}
                                    sx={{
                                        height: "100%",
                                        display: "flex",
                                        flexDirection: "column",
                                        borderRadius: 3,
                                        border: 1,
                                        borderColor: isPassed ? "success.light" : "divider",
                                        transition: "all 0.3s ease",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: theme.shadows[4],
                                        },
                                    }}
                                >
                                    <CardContent sx={{ flex: 1, p: 3 }}>
                                        {/* Header */}
                                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                                            <Stack direction="row" spacing={1}>
                                                {isPassed && (
                                                    <Chip
                                                        icon={<EmojiEvents sx={{ fontSize: 14 }} />}
                                                        label="Completed"
                                                        color="success"
                                                        size="small"
                                                    />
                                                )}
                                                <Chip
                                                    label={getDifficultyLabel(quiz.difficulty)}
                                                    size="small"
                                                    color={getDifficultyColor(quiz.difficulty)}
                                                />
                                                {quiz.category && (
                                                    <Chip
                                                        label={quiz.category}
                                                        size="small"
                                                        variant="outlined"
                                                    />
                                                )}
                                            </Stack>
                                            {quiz.isCodeRequired ? (
                                                <Tooltip title="Access code required">
                                                    <Lock color="warning" sx={{ fontSize: 20 }} />
                                                </Tooltip>
                                            ) : (
                                                <Tooltip title="Open access">
                                                    <LockOpen color="success" sx={{ fontSize: 20 }} />
                                                </Tooltip>
                                            )}
                                        </Box>

                                        {/* Title & Description */}
                                        <Typography variant="h6" fontWeight="600" gutterBottom>
                                            {quiz.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{
                                                display: "-webkit-box",
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: "vertical",
                                                overflow: "hidden",
                                                mb: 2,
                                            }}
                                        >
                                            {quiz.description || "No description available"}
                                        </Typography>

                                        {/* Tags */}
                                        {quiz.tags && quiz.tags.length > 0 && (
                                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 2 }}>
                                                {quiz.tags.slice(0, 3).map((tag, index) => (
                                                    <Chip
                                                        key={index}
                                                        label={tag}
                                                        size="small"
                                                        variant="outlined"
                                                        sx={{ height: 20, fontSize: "0.6rem" }}
                                                    />
                                                ))}
                                                {quiz.tags.length > 3 && (
                                                    <Chip
                                                        label={`+${quiz.tags.length - 3}`}
                                                        size="small"
                                                        variant="outlined"
                                                        sx={{ height: 20, fontSize: "0.6rem" }}
                                                    />
                                                )}
                                            </Box>
                                        )}

                                        {/* Stats */}
                                        <Stack
                                            direction="row"
                                            spacing={2}
                                            sx={{ mt: "auto", pt: 1, borderTop: 1, borderColor: "divider" }}
                                        >
                                            <Box>
                                                <Typography variant="caption" color="text.secondary">
                                                    Questions
                                                </Typography>
                                                <Typography variant="body2" fontWeight="600">
                                                    {quiz.questionCount || 0}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography variant="caption" color="text.secondary">
                                                    Total Marks
                                                </Typography>
                                                <Typography variant="body2" fontWeight="600">
                                                    {quiz.totalMarks}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography variant="caption" color="text.secondary">
                                                    Time
                                                </Typography>
                                                <Typography variant="body2" fontWeight="600">
                                                    {quiz.timeLimit > 0 ? `${quiz.timeLimit} min` : "No Limit"}
                                                </Typography>
                                            </Box>
                                        </Stack>

                                        {/* Attempt Status */}
                                        <Box sx={{ mt: 1.5 }}>
                                            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                                                <Typography variant="caption" color="text.secondary">
                                                    Attempts: {quiz.attemptsCount}/{quiz.maxAttempts}
                                                </Typography>
                                                {isPassed && (
                                                    <Chip
                                                        icon={<CheckCircle sx={{ fontSize: 14 }} />}
                                                        label="Passed ✅"
                                                        color="success"
                                                        size="small"
                                                    />
                                                )}
                                                {isMaxAttempts && (
                                                    <Chip
                                                        icon={<Cancel sx={{ fontSize: 14 }} />}
                                                        label="Max Attempts"
                                                        color="error"
                                                        size="small"
                                                    />
                                                )}
                                                {quiz.lastAttempt && !isPassed && (
                                                    <Chip
                                                        label={`Last: ${quiz.lastAttempt.percentage}%`}
                                                        size="small"
                                                        variant="outlined"
                                                    />
                                                )}
                                            </Stack>
                                        </Box>
                                    </CardContent>

                                    <CardActions sx={{ p: 3, pt: 0, flexDirection: "column", gap: 1 }}>
                                        {isPassed ? (
                                            // ✅ Already Passed - Show View Results
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                color="success"
                                                startIcon={<Visibility />}
                                                onClick={() => navigate(`/student/standalone/quizzes/${quiz._id}/attempts`)}
                                                sx={{
                                                    height: 44,
                                                    borderRadius: 2,
                                                    fontWeight: 600,
                                                }}
                                            >
                                                View Results
                                            </Button>
                                        ) : isMaxAttempts ? (
                                            // ✅ Max Attempts Reached
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                color="error"
                                                disabled
                                                sx={{
                                                    height: 44,
                                                    borderRadius: 2,
                                                    fontWeight: 600,
                                                }}
                                            >
                                                Max Attempts Reached
                                            </Button>
                                        ) : (
                                            // ✅ Can Start Quiz
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                onClick={() => handleStartQuiz(quiz._id, quiz.isCodeRequired)}
                                                startIcon={quiz.isCodeRequired ? <Lock /> : <PlayArrow />}
                                                sx={{
                                                    height: 44,
                                                    borderRadius: 2,
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {quiz.isCodeRequired ? "Enter Access Code" : "Start Quiz"}
                                            </Button>
                                        )}

                                        {/* View History Button - Always show if attempts exist */}
                                        {quiz.attemptsCount > 0 && (
                                            <Button
                                                fullWidth
                                                variant="text"
                                                size="small"
                                                onClick={() => navigate(`/student/standalone/quizzes/${quiz._id}/attempts`)}
                                                startIcon={<Visibility />}
                                                sx={{ color: "text.secondary" }}
                                            >
                                                View History ({quiz.attemptsCount} attempts)
                                            </Button>
                                        )}
                                    </CardActions>
                                </Card>
                            </Grid>
                        );
                    })}
                </Grid>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={(e, value) => setPage(value)}
                        color="primary"
                        size={window.innerWidth < 600 ? "small" : "medium"}
                    />
                </Box>
            )}
        </Container>
    );
};

export default StudentStandaloneQuizzes;