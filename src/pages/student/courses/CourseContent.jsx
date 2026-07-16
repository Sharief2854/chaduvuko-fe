import {
    Box,
    Paper,
    Typography,
    Chip,
    Stack,
    alpha,
    useTheme,
} from "@mui/material";

import { MenuBook } from "@mui/icons-material";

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
                        borderRadius: 2,
                        bgcolor: alpha(
                            theme.palette.primary.main,
                            0.05
                        ),
                        border: 1,
                        borderColor: "divider",
                    }}
                >
                    <Stack
                        direction={{
                            xs: "column",
                            md: "row",
                        }}
                        spacing={2}
                        justifyContent="space-between"
                        alignItems={{
                            xs: "flex-start",
                            md: "center",
                        }}
                    >
                        <Box>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Course
                            </Typography>

                            <Typography
                                variant="h5"
                                fontWeight="bold"
                            >
                                {courseInfo.title}
                            </Typography>

                            <Typography
                                color="text.secondary"
                                mt={1}
                            >
                                {
                                    courseInfo.description
                                }
                            </Typography>
                        </Box>

                        <Stack
                            direction="row"
                            spacing={1}
                        >
                            <Chip
                                icon={
                                    <MenuBook />
                                }
                                label={`${topics.length} Topics`}
                            />

                            <Chip
                                color="primary"
                                label={`${courseInfo.progress || 0
                                    }% Completed`}
                            />
                        </Stack>
                    </Stack>
                </Paper>
            )}

            {/* Body */}

            <Box
                sx={{
                    display: "flex",
                    flexDirection: {
                        xs: "column",
                        lg: "row",
                    },
                    gap: 3,
                }}
            >
                <TopicList
                    topics={topics}
                    selectedTopic={
                        selectedTopic
                    }
                    onTopicSelect={
                        onTopicSelect
                    }
                />

                <VideoContent
                    selectedTopic={
                        selectedTopic
                    }
                    topics={topics}
                    onNextTopic={
                        onNextTopic
                    }
                    onPrevTopic={
                        onPrevTopic
                    }
                    refreshCourse={
                        refreshCourse
                    }
                />
            </Box>
        </Box>
    );
}

export default CourseContent;