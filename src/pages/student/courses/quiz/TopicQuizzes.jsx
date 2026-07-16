import {
    Box,
    Paper,
    Typography,
    CircularProgress,
    Card,
    CardContent,
    CardActions,
    Button,
    Chip,
    Grid,
    LinearProgress,
    Stack,
} from "@mui/material";

import {
    Quiz,
    CheckCircle,
    Cancel,
    PlayArrow,
    Replay,
    Timer,
    EmojiEvents,
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../../api/API";

function TopicQuizzes() {
    const { topicId } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [quizzes, setQuizzes] = useState([]);

    useEffect(() => {
        getQuizzes();
    }, []);

    const getQuizzes = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                `/student/courses/topics/${topicId}/quizzes`
            );

            setQuizzes(response.data.quizzes || []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="70vh"
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>

            <Typography
                variant="h4"
                fontWeight="bold"
                mb={1}
            >
                Topic Quizzes
            </Typography>

            <Typography
                color="text.secondary"
                mb={4}
            >
                Complete all quizzes to unlock the next topic.
            </Typography>

            <Grid
                container
                spacing={3}
            >
                {quizzes.length === 0 ? (
                    <Grid size={12}>
                        <Paper
                            sx={{
                                p: 5,
                                textAlign: "center",
                            }}
                        >
                            <Typography variant="h6">
                                No Quizzes Available
                            </Typography>

                            <Typography
                                color="text.secondary"
                            >
                                Trainer hasn't added quizzes yet.
                            </Typography>
                        </Paper>
                    </Grid>
                ) : (
                    quizzes.map((quiz) => (
                        <Grid
                            key={quiz._id}
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <Card
                                sx={{
                                    height: "100%",
                                    borderRadius: 3,
                                    transition: ".3s",
                                    "&:hover": {
                                        boxShadow: 6,
                                        transform:
                                            "translateY(-4px)",
                                    },
                                }}
                            >
                                <CardContent>

                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                    >
                                        {quiz.title}
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                        mt={1}
                                        sx={{
                                            minHeight: 45,
                                        }}
                                    >
                                        {quiz.description}
                                    </Typography>

                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        flexWrap="wrap"
                                        mt={2}
                                    >
                                        <Chip
                                            label={`${quiz.totalMarks} Marks`}
                                        />

                                        <Chip
                                            icon={<Timer />}
                                            label={`${quiz.timeLimit} Min`}
                                        />

                                        <Chip
                                            color="primary"
                                            label={`Pass ${quiz.passingMarks}`}
                                        />
                                    </Stack>

                                    <Box mt={3}>

                                        {!quiz.attempted && (
                                            <Chip
                                                icon={<Quiz />}
                                                label="Not Attempted"
                                            />
                                        )}

                                        {quiz.attempted &&
                                            quiz.passed && (
                                                <Chip
                                                    color="success"
                                                    icon={<CheckCircle />}
                                                    label="Passed"
                                                />
                                            )}

                                        {quiz.attempted &&
                                            !quiz.passed && (
                                                <Chip
                                                    color="error"
                                                    icon={<Cancel />}
                                                    label="Failed"
                                                />
                                            )}

                                    </Box>

                                    {quiz.attempted && (
                                        <>

                                            <Box mt={3}>

                                                <Typography
                                                    variant="body2"
                                                    gutterBottom
                                                >
                                                    Latest Score
                                                </Typography>

                                                <Typography
                                                    variant="h6"
                                                    fontWeight="bold"
                                                >
                                                    {quiz.score} / {quiz.totalMarks}
                                                </Typography>

                                                <Typography
                                                    mt={2}
                                                    variant="body2"
                                                >
                                                    Percentage :
                                                    {" "}
                                                    {quiz.percentage}%
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                >
                                                    Attempts :
                                                    {" "}
                                                    {quiz.attemptNo}
                                                </Typography>

                                            </Box>

                                            <LinearProgress
                                                sx={{
                                                    mt: 2,
                                                    height: 8,
                                                    borderRadius: 5,
                                                }}
                                                variant="determinate"
                                                value={
                                                    quiz.percentage
                                                }
                                            />

                                        </>
                                    )}

                                </CardContent>

                                <CardActions
                                    sx={{
                                        p: 2,
                                    }}
                                >

                                    <Button
                                        fullWidth
                                        variant="contained"
                                        startIcon={
                                            quiz.attempted
                                                ? <Replay />
                                                : <PlayArrow />
                                        }
                                        onClick={() =>
                                            navigate(
                                                `quizzes/${quiz._id}`
                                            )
                                        }
                                    >
                                        {quiz.attempted
                                            ? "Retry Quiz"
                                            : "Start Quiz"}
                                    </Button>

                                </CardActions>
                            </Card>
                        </Grid>
                    ))
                )}
            </Grid>

            {quizzes.length > 0 && (
                <Paper
                    sx={{
                        mt: 4,
                        p: 3,
                        borderRadius: 3,
                    }}
                >
                    <Typography
                        variant="h6"
                        gutterBottom
                    >
                        <EmojiEvents
                            sx={{
                                mr: 1,
                                verticalAlign: "middle",
                            }}
                        />
                        Completion Rule
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        Pass all quizzes in this topic to unlock the next topic.
                        You can attempt each quiz unlimited times until you pass.
                    </Typography>
                </Paper>
            )}
        </Box>
    );
}

export default TopicQuizzes;