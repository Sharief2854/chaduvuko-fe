import React, { useState } from "react";
import {
    Box,
    Paper,
    Typography,
    Chip,
    Stack,
    Button,
    IconButton,
    Tooltip,
    alpha,
    useTheme,
} from "@mui/material";

import {
    MenuBook,
    ViewSidebar,
    ChevronLeft,
    ChevronRight,
    MenuOpen
} from "@mui/icons-material";

import TopicList from "./TopicList";
import VideoContent from "./VideoContent";

function CourseContent({
    courseInfo,
    topics,
    selectedTopic,
    onTopicSelect,
    onNextTopic,
    onPrevTopic,
    refreshCourse,
}) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    // State for toggling topics tab (open/close)
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
            }}
        >
            {/* Header */}
            {courseInfo && (
                <Paper
                    elevation={0}
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        bgcolor: alpha(theme.palette.primary.main, 0.05),
                        border: 1,
                        borderColor: "divider",
                    }}
                >
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={2}
                        justifyContent="space-between"
                        alignItems={{ xs: "flex-start", md: "center" }}
                    >
                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Course
                            </Typography>
                            <Typography variant="h5" fontWeight="bold">
                                {courseInfo.title}
                            </Typography>
                            <Typography color="text.secondary" mt={1}>
                                {courseInfo.description}
                            </Typography>
                        </Box>

                        <Stack direction="row" spacing={1.5} alignItems="center">
                            {/* Toggle Button to Open/Close Topics Sidebar */}
                            <Tooltip title={sidebarOpen ? "Hide Course Index Sidebar" : "Show Course Index Sidebar"}>
                                <Button
                                    variant={sidebarOpen ? "outlined" : "contained"}
                                    color="primary"
                                    startIcon={sidebarOpen ? <ChevronLeft /> : <ViewSidebar />}
                                    onClick={() => setSidebarOpen(!sidebarOpen)}
                                    sx={{
                                        borderRadius: 2.5,
                                        textTransform: "none",
                                        fontWeight: 800,
                                        px: 2,
                                        bgcolor: sidebarOpen ? "transparent" : "#0056D2"
                                    }}
                                >
                                    {sidebarOpen ? "Hide Index" : "Course Index"}
                                </Button>
                            </Tooltip>

                            <Chip
                                icon={<MenuBook />}
                                label={`${topics.length} Topics`}
                            />

                            <Chip
                                color="primary"
                                label={`${courseInfo.progress || 0}% Completed`}
                            />
                        </Stack>
                    </Stack>
                </Paper>
            )}

            {/* Body Layout: Sidebar + Main Viewer */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", lg: "row" },
                    gap: 3,
                    alignItems: "flex-start"
                }}
            >
                {/* Topics List Sidebar (Can be toggled open/closed) */}
                {sidebarOpen && (
                    <Box sx={{ width: { xs: "100%", lg: 330 }, flexShrink: 0 }}>
                        <TopicList
                            topics={topics}
                            selectedTopic={selectedTopic}
                            onTopicSelect={onTopicSelect}
                            onCloseSidebar={() => setSidebarOpen(false)}
                        />
                    </Box>
                )}

                {/* Main Video & Course Notes Content Viewer */}
                <Box sx={{ flex: 1, width: "100%" }}>
                    <VideoContent
                        selectedTopic={selectedTopic}
                        topics={topics}
                        onNextTopic={onNextTopic}
                        onPrevTopic={onPrevTopic}
                        refreshCourse={refreshCourse}
                        sidebarOpen={sidebarOpen}
                        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                    />
                </Box>
            </Box>
        </Box>
    );
}

export default CourseContent;