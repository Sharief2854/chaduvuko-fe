import React, { useEffect } from "react";
import {
    Box,
    Paper,
    Typography,
    Button,
    Stack,
    Chip,
    useTheme,
    alpha
} from "@mui/material";

import {
    ArrowBack,
    ArrowForward,
    Quiz,
    ViewSidebar,
    ChevronLeft,
    MenuBook
} from "@mui/icons-material";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useNavigate } from "react-router-dom";
import TopicNotesViewer from "./TopicNotesViewer";

function VideoContent({
    selectedTopic,
    topics,
    onNextTopic,
    onPrevTopic,
    refreshCourse,
    sidebarOpen,
    onToggleSidebar,
}) {
    const navigate = useNavigate();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    // Trigger celebratory confetti if the topic is completed!
    useEffect(() => {
        if (selectedTopic && selectedTopic.status === "completed") {
            confetti({
                particleCount: 80,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    }, [selectedTopic?._id, selectedTopic?.status]);

    if (!selectedTopic) {
        return (
            <Paper
                sx={{
                    flex: 1,
                    p: 4,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 3
                }}
            >
                <Typography variant="h6" color="text.secondary">
                    Select a topic from the left sidebar to start learning.
                </Typography>
            </Paper>
        );
    }

    const getDriveEmbedUrl = (url) => {
        if (!url) return "";
        const match = url.match(/\/d\/(.*?)\//);
        if (!match) return "";
        return `https://drive.google.com/file/d/${match[1]}/preview`;
    };

    const currentIndex = topics.findIndex(
        (t) => t._id === selectedTopic._id
    );

    const isFirst = currentIndex === 0;
    const isLast = currentIndex === topics.length - 1;

    const handleQuiz = () => {
        confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 }
        });
        navigate(`quizzes/topic/${selectedTopic._id}`);
    };

    const videoEmbedUrl = getDriveEmbedUrl(selectedTopic.videoUrl);

    return (
        <motion.div
            key={selectedTopic._id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
                
                {/* Main Unified Video & Topic Content Card */}
                <Paper
                    elevation={0}
                    sx={{
                        flex: 1,
                        p: { xs: 2.5, md: 3.5 },
                        borderRadius: 3.5,
                        bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                        boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
                    }}
                >
                    {/* Header Bar */}
                    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2.5} flexWrap="wrap" gap={1.5}>
                        <Box>
                            <Typography
                                variant="h5"
                                fontWeight="900"
                                sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}
                            >
                                {selectedTopic.topicName}
                            </Typography>
                            <Stack direction="row" spacing={1} mt={1}>
                                <Chip
                                    label={`Lesson ${selectedTopic.order}`}
                                    color="primary"
                                    size="small"
                                    sx={{ fontWeight: 800 }}
                                />
                                <Chip
                                    color={
                                        selectedTopic.status === "completed"
                                            ? "success"
                                            : selectedTopic.status === "unlocked"
                                                ? "primary"
                                                : "default"
                                    }
                                    label={selectedTopic.status ? selectedTopic.status.toUpperCase() : "UNLOCKED"}
                                    size="small"
                                    sx={{ fontWeight: 800 }}
                                />
                                {!selectedTopic.videoUrl && (
                                    <Chip
                                        icon={<MenuBook sx={{ fontSize: 14 }} />}
                                        label="Notes & Docs Topic"
                                        color="info"
                                        variant="outlined"
                                        size="small"
                                        sx={{ fontWeight: 800 }}
                                    />
                                )}
                            </Stack>
                        </Box>

                        {onToggleSidebar && (
                            <Button
                                size="small"
                                variant={sidebarOpen ? "outlined" : "contained"}
                                onClick={onToggleSidebar}
                                startIcon={sidebarOpen ? <ChevronLeft sx={{ fontSize: 16 }} /> : <ViewSidebar sx={{ fontSize: 16 }} />}
                                sx={{
                                    borderRadius: 2.5,
                                    textTransform: "none",
                                    fontWeight: 800,
                                    fontSize: "0.78rem",
                                    bgcolor: sidebarOpen ? "transparent" : "#0056D2"
                                }}
                            >
                                {sidebarOpen ? "Hide Index" : "Course Index"}
                            </Button>
                        )}
                    </Stack>

                    {/* 1. TOP: VIDEO PLAYER FRAME (Only rendered if topic has a Video URL) */}
                    {selectedTopic.videoUrl && (
                        <Box
                            sx={{
                                width: "100%",
                                aspectRatio: "16/9",
                                mb: 3,
                                borderRadius: 3,
                                overflow: "hidden",
                                boxShadow: isDark ? "0 12px 36px rgba(0,0,0,0.5)" : "0 8px 24px rgba(0,0,0,0.08)"
                            }}
                        >
                            <iframe
                                src={videoEmbedUrl}
                                title={selectedTopic.topicName}
                                width="100%"
                                height="100%"
                                allow="autoplay"
                                allowFullScreen
                                style={{ border: 0 }}
                            />
                        </Box>
                    )}

                    {/* Description */}
                    <Typography variant="h6" fontWeight={800} gutterBottom sx={{ mt: 1 }}>
                        Topic Overview
                    </Typography>
                    <Typography color="text.secondary" paragraph sx={{ lineHeight: 1.7, fontSize: "0.95rem", mb: 3 }}>
                        {selectedTopic.description || "Watch this video lecture thoroughly, read the course documentation below, and attempt the benchmark quiz."}
                    </Typography>

                    {/* 2. MIDDLE: TOPIC NOTES & DOCUMENTATION (W3Schools View) */}
                    <Box sx={{ my: 3, pt: 3, borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                        <Typography variant="h6" fontWeight={900} mb={2.5} sx={{ display: "flex", alignItems: "center", gap: 1, color: isDark ? "#38BDF8" : "#0056D2" }}>
                            <MenuBook /> Course Notes & Documentation
                        </Typography>
                        
                        <TopicNotesViewer
                            topic={selectedTopic}
                            hideHeaderNav={true}
                        />
                    </Box>

                    {/* 3. BOTTOM: QUIZ DETAILS & BENCHMARK CARD */}
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            my: 4,
                            borderRadius: 3.5,
                            bgcolor: isDark ? "#0F172A" : "#F8FAFC",
                            border: `2px solid ${isDark ? "rgba(56, 189, 248, 0.3)" : "#7DD3FC"}`
                        }}
                    >
                        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} spacing={2}>
                            <Box>
                                <Typography variant="h6" fontWeight={800} gutterBottom sx={{ color: isDark ? "#F8FAFC" : "#0F172A" }}>
                                    🏆 Topic Quiz Benchmark (70%+ Required)
                                </Typography>
                                <Typography color="text.secondary" variant="body2" mb={1}>
                                    Score 70%+ on all quizzes to benchmark your understanding and unlock the next topic module.
                                </Typography>
                                <Typography variant="body2" fontWeight={800} color="primary.main">
                                    Progress: {selectedTopic.quizzesCompleted || 0} / {selectedTopic.totalQuizzes || 0} Quizzes Completed
                                </Typography>
                            </Box>

                            <Button
                                variant="contained"
                                color="secondary"
                                startIcon={<Quiz />}
                                onClick={handleQuiz}
                                sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 800, px: 3, py: 1.2, flexShrink: 0 }}
                            >
                                Take Topic Quiz (70%+ Benchmark)
                            </Button>
                        </Stack>
                    </Paper>

                    {/* Navigation Controls */}
                    <Stack direction="row" justifyContent="space-between" mt={2}>
                        <Button
                            startIcon={<ArrowBack />}
                            disabled={isFirst}
                            onClick={onPrevTopic}
                            variant="outlined"
                            sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                        >
                            Previous Topic
                        </Button>

                        <Button
                            endIcon={<ArrowForward />}
                            disabled={isLast}
                            onClick={onNextTopic}
                            variant="contained"
                            sx={{ bgcolor: "#0056D2", borderRadius: 2, textTransform: "none", fontWeight: 800 }}
                        >
                            Next Topic
                        </Button>
                    </Stack>
                </Paper>

            </Box>
        </motion.div>
    );
}

export default VideoContent;