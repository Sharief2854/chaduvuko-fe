import {
    Box,
    Paper,
    Typography,
    Button,
    Stack,
    Chip,
} from "@mui/material";

import {
    ArrowBack,
    ArrowForward,
    Quiz,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

function VideoContent({
    selectedTopic,
    topics,
    onNextTopic,
    onPrevTopic,
    refreshCourse,
}) {
    const navigate = useNavigate();

    if (!selectedTopic) {
        return (
            <Paper
                sx={{
                    flex: 1,
                    p: 2.5,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Typography>
                    Select a topic to start learning.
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

    const isLast =
        currentIndex === topics.length - 1;

    const handleQuiz = () => {
        navigate(
            `quizzes/topic/${selectedTopic._id}`
        );
    };

    return (
        <Paper
            sx={{
                flex: 1,
                p: 3,
            }}
        >
            <Typography
                variant="h5"
                fontWeight="bold"
                gutterBottom
            >
                {selectedTopic.topicName}
            </Typography>

            <Stack
                direction="row"
                spacing={1}
                mb={2}
            >
                <Chip
                    label={`Lesson ${selectedTopic.order}`}
                />

                <Chip
                    color={
                        selectedTopic.status ===
                            "completed"
                            ? "success"
                            : selectedTopic.status ===
                                "unlocked"
                                ? "primary"
                                : "default"
                    }
                    label={
                        selectedTopic.status
                    }
                />
            </Stack>

            {/* Video */}

            <Box
                sx={{
                    width: "100%",
                    aspectRatio: "16/9",
                    mb: 3,
                }}
            >
                <iframe
                    src={getDriveEmbedUrl(
                        selectedTopic.videoUrl
                    )}
                    title={
                        selectedTopic.topicName
                    }
                    width="100%"
                    height="100%"
                    allow="autoplay"
                    allowFullScreen
                    style={{
                        border: 0,
                        borderRadius: 8,
                    }}
                />
            </Box>

            {/* Description */}

            <Typography
                variant="h6"
                gutterBottom
            >
                Description
            </Typography>

            <Typography
                color="text.secondary"
                paragraph
            >
                {selectedTopic.description}
            </Typography>

            {/* Quiz */}

            <Paper
                variant="outlined"
                sx={{
                    p: 2,
                    mb: 3,
                }}
            >
                <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    gutterBottom
                >
                    Topic Quiz
                </Typography>

                <Typography
                    color="text.secondary"
                    mb={2}
                >
                    Complete all quizzes to
                    unlock the next topic.
                </Typography>

                <Typography
                    mb={2}
                >
                    Progress :
                    {" "}
                    {
                        selectedTopic.quizzesCompleted
                    }
                    {" / "}
                    {
                        selectedTopic.totalQuizzes
                    }{" "}
                    quizzes completed
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<Quiz />}
                    onClick={handleQuiz}
                >
                    Take Quiz
                </Button>
            </Paper>

            {/* Navigation */}

            <Stack
                direction="row"
                justifyContent="space-between"
            >
                <Button
                    startIcon={
                        <ArrowBack />
                    }
                    disabled={isFirst}
                    onClick={
                        onPrevTopic
                    }
                >
                    Previous
                </Button>

                <Button
                    endIcon={
                        <ArrowForward />
                    }
                    disabled={isLast}
                    onClick={
                        onNextTopic
                    }
                >
                    Next
                </Button>
            </Stack>
        </Paper>
    );
}

export default VideoContent;