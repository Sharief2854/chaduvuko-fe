// pages/student/CodingPractice.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Grid,
    Paper,
    Typography,
    Card,
    CardContent,
    Chip,
    Stack,
    TextField,
    CircularProgress,
    Alert,
    Divider,
    IconButton,
    Tooltip,
    useTheme,
    alpha,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
} from "@mui/material";
import {
    Search,
    Clear,
    Star,
    StarBorder,
    FilterList,
    Code,
    School,
} from "@mui/icons-material";
import axios from "axios";
import OnlineCompiler from "./OnlineCompiler";
const CodingPractice = () => {
    const theme = useTheme();
    const [loading, setLoading] = useState(true);
    const [problems, setProblems] = useState([]);
    const [selectedProblem, setSelectedProblem] = useState(null);
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        fetchProblems();
    }, []);

    const fetchProblems = async () => {
        try {
            setLoading(true);
            // Fetch from your API or use fallback
            const response = await axios.get("https://api.jsonserve.com/Uw5CrX");
            if (response.data && Array.isArray(response.data)) {
                const formattedProblems = response.data.map((p, index) => ({
                    id: index + 1,
                    title: p.title || `Problem ${index + 1}`,
                    difficulty: p.difficulty || ["Easy", "Medium", "Hard"][Math.floor(Math.random() * 3)],
                    category: p.category || ["Arrays", "Strings", "Math", "DP", "Graphs"][Math.floor(Math.random() * 5)],
                    description: p.description || "Write a function to solve the problem.",
                }));
                setProblems(formattedProblems);
                if (formattedProblems.length > 0) {
                    setSelectedProblem(formattedProblems[0]);
                }
            }
        } catch (error) {
            console.error("Error fetching problems:", error);
        } finally {
            setLoading(false);
        }
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty?.toLowerCase()) {
            case "easy": return "success";
            case "medium": return "warning";
            case "hard": return "error";
            default: return "default";
        }
    };

    const filteredProblems = problems.filter(problem => {
        const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            problem.category?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filter === "all" || problem.difficulty?.toLowerCase() === filter.toLowerCase();
        return matchesSearch && matchesFilter;
    });

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress size={48} />
            </Box>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">
                    Coding Practice
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Solve coding problems using the online compiler
                </Typography>
            </Box>

            <Grid container spacing={3}>
                {/* Left Side - Problem List */}
                <Grid size={{ xs: 12, md: 3 }}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2,
                            border: 1,
                            borderColor: "divider",
                            borderRadius: 2,
                            height: "calc(100vh - 200px)",
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                InputProps={{
                                    startAdornment: <Search sx={{ mr: 1, color: "text.secondary", fontSize: 20 }} />,
                                    endAdornment: searchQuery && (
                                        <IconButton size="small" onClick={() => setSearchQuery("")}>
                                            <Clear fontSize="small" />
                                        </IconButton>
                                    ),
                                }}
                            />
                        </Stack>

                        <FormControl size="small" sx={{ mb: 2 }}>
                            <InputLabel>Difficulty</InputLabel>
                            <Select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                label="Difficulty"
                            >
                                <MenuItem value="all">All</MenuItem>
                                <MenuItem value="easy">Easy</MenuItem>
                                <MenuItem value="medium">Medium</MenuItem>
                                <MenuItem value="hard">Hard</MenuItem>
                            </Select>
                        </FormControl>

                        <Box sx={{ flex: 1, overflow: "auto" }}>
                            <Stack spacing={1}>
                                {filteredProblems.map((problem) => (
                                    <Card
                                        key={problem.id}
                                        elevation={0}
                                        sx={{
                                            cursor: "pointer",
                                            border: 1,
                                            borderColor: selectedProblem?.id === problem.id ? "primary.main" : "divider",
                                            bgcolor: selectedProblem?.id === problem.id ? alpha(theme.palette.primary.main, 0.04) : "transparent",
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                borderColor: "primary.main",
                                                bgcolor: alpha(theme.palette.primary.main, 0.02),
                                            },
                                        }}
                                        onClick={() => setSelectedProblem(problem)}
                                    >
                                        <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                                <Box sx={{ flex: 1 }}>
                                                    <Typography variant="subtitle2" fontWeight="500" noWrap>
                                                        {problem.id}. {problem.title}
                                                    </Typography>
                                                    <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
                                                        <Chip
                                                            label={problem.difficulty || "Easy"}
                                                            size="small"
                                                            color={getDifficultyColor(problem.difficulty)}
                                                            sx={{ height: 20, fontSize: "0.6rem" }}
                                                        />
                                                        <Chip
                                                            label={problem.category || "General"}
                                                            size="small"
                                                            variant="outlined"
                                                            sx={{ height: 20, fontSize: "0.6rem" }}
                                                        />
                                                    </Stack>
                                                </Box>
                                                <IconButton
                                                    size="small"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setFavorites(prev =>
                                                            prev.includes(problem.id)
                                                                ? prev.filter(id => id !== problem.id)
                                                                : [...prev, problem.id]
                                                        );
                                                    }}
                                                >
                                                    {favorites.includes(problem.id) ? (
                                                        <Star sx={{ color: "warning.main", fontSize: 18 }} />
                                                    ) : (
                                                        <StarBorder sx={{ fontSize: 18 }} />
                                                    )}
                                                </IconButton>
                                            </Stack>
                                        </CardContent>
                                    </Card>
                                ))}
                            </Stack>
                        </Box>
                    </Paper>
                </Grid>

                {/* Right Side - Problem Description & Compiler */}
                <Grid size={{ xs: 12, md: 9 }}>
                    {selectedProblem && (
                        <Box>
                            {/* Problem Description */}
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 3,
                                    mb: 2,
                                    border: 1,
                                    borderColor: "divider",
                                    borderRadius: 2,
                                }}
                            >
                                <Typography variant="h6" fontWeight="bold" gutterBottom>
                                    {selectedProblem.id}. {selectedProblem.title}
                                </Typography>
                                <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                                    <Chip
                                        label={selectedProblem.difficulty || "Easy"}
                                        size="small"
                                        color={getDifficultyColor(selectedProblem.difficulty)}
                                    />
                                    <Chip
                                        label={selectedProblem.category || "General"}
                                        size="small"
                                        variant="outlined"
                                    />
                                </Stack>
                                <Typography variant="body2" color="text.secondary">
                                    {selectedProblem.description}
                                </Typography>
                            </Paper>

                            {/* Online Compiler */}
                            <OnlineCompiler />
                        </Box>
                    )}
                </Grid>
            </Grid>
        </Container>
    );
};

export default CodingPractice;