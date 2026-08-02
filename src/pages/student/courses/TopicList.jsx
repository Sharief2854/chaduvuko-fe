import {
    Box,
    Paper,
    Typography,
    List,
    ListItemButton,
    ListItemText,
    Chip,
    LinearProgress,
    Stack,
    IconButton,
    alpha,
    useTheme,
} from "@mui/material";

import {
    CheckCircle,
    Lock,
    PlayCircle,
    Close
} from "@mui/icons-material";

function TopicList({
    topics,
    selectedTopic,
    onTopicSelect,
    onCloseSidebar
}) {
    const theme = useTheme();

    return (
        <Paper
            elevation={1}
            sx={{
                width: {
                    xs: "100%",
                    md: 330,
                },
                flexShrink: 0,
                borderRadius: 3,
                overflow: "hidden",
            }}
        >
            <Box
                sx={{
                    p: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Stack direction="row" spacing={1} alignItems="center">
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                    >
                        Topics
                    </Typography>
                    <Chip
                        label={`${topics.length}`}
                        color="primary"
                        size="small"
                        sx={{ fontWeight: 800 }}
                    />
                </Stack>

                {onCloseSidebar && (
                    <IconButton size="small" onClick={onCloseSidebar} title="Hide Topics Sidebar">
                        <Close sx={{ fontSize: 18 }} />
                    </IconButton>
                )}
            </Box>

            <List disablePadding>
                {topics.map((topic) => {
                    const isSelected =
                        selectedTopic?._id ===
                        topic._id;

                    const isCompleted =
                        topic.status ===
                        "completed";

                    const isLocked =
                        topic.status ===
                        "locked";

                    const isUnlocked =
                        topic.status ===
                        "unlocked";

                    return (
                        <ListItemButton
                            key={topic._id}
                            selected={
                                isSelected
                            }
                            disabled={
                                isLocked
                            }
                            onClick={() =>
                                onTopicSelect(
                                    topic
                                )
                            }
                            sx={{
                                alignItems:
                                    "flex-start",
                                borderLeft:
                                    isSelected
                                        ? 4
                                        : 4,
                                borderColor:
                                    isSelected
                                        ? "primary.main"
                                        : "transparent",
                                "&.Mui-selected":
                                {
                                    bgcolor:
                                        alpha(
                                            theme
                                                .palette
                                                .primary
                                                .main,
                                            0.08
                                        ),
                                },
                            }}
                        >
                            <Box
                                width="100%"
                            >
                                <Box
                                    display="flex"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Typography
                                        fontWeight={
                                            600
                                        }
                                    >
                                        {
                                            topic.order
                                        }
                                        .{" "}
                                        {
                                            topic.topicName
                                        }
                                    </Typography>

                                    {isCompleted && (
                                        <CheckCircle
                                            color="success"
                                            fontSize="small"
                                        />
                                    )}

                                    {isUnlocked && (
                                        <PlayCircle
                                            color="primary"
                                            fontSize="small"
                                        />
                                    )}

                                    {isLocked && (
                                        <Lock
                                            color="disabled"
                                            fontSize="small"
                                        />
                                    )}
                                </Box>

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    {
                                        topic.quizzesCompleted
                                    }
                                    {" / "}
                                    {
                                        topic.totalQuizzes
                                    }{" "}
                                    quizzes
                                    completed
                                </Typography>

                                <LinearProgress
                                    variant="determinate"
                                    value={
                                        topic.progress
                                    }
                                    sx={{
                                        mt: 1,
                                        height: 6,
                                        borderRadius: 5,
                                    }}
                                />

                                <Box
                                    mt={1}
                                    display="flex"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Chip
                                        size="small"
                                        label={
                                            isCompleted
                                                ? "Completed"
                                                : isUnlocked
                                                    ? "Unlocked"
                                                    : "Locked"
                                        }
                                        color={
                                            isCompleted
                                                ? "success"
                                                : isUnlocked
                                                    ? "primary"
                                                    : "default"
                                        }
                                    />

                                    <Typography
                                        variant="caption"
                                    >
                                        {
                                            topic.progress
                                        }
                                        %
                                    </Typography>
                                </Box>
                            </Box>
                        </ListItemButton>
                    );
                })}
            </List>
        </Paper>
    );
}

export default TopicList;