import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    CircularProgress,
    Divider,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    useEffect,
    useState,
} from "react";

import API from "../../../api/API";

const IMAGE_URL = "http://localhost:5000";

function EnrollCourse() {
    const { courseId } = useParams();

    const navigate = useNavigate();

    const [course, setCourse] =
        useState(null);

    const [code, setCode] =
        useState("");

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        getCourse();
    }, []);

    const getCourse = async () => {
        try {
            const res =
                await API.get(
                    `/student/courses/${courseId}`
                );

            setCourse(
                res.data.course
            );
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll =
        async () => {
            try {
                await API.post(
                    `/student/courses/${courseId}/enroll`,
                    {
                        accessCode: code,
                    }
                );

                navigate(
                    `/student/courses/${courseId}`
                );
            } catch (err) {
                alert(
                    err.response?.data
                        ?.message
                );
            }
        };

    if (loading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                mt={8}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                p: 3,
            }}
        >
            <Card
                sx={{
                    width: "100%",
                    maxWidth: 900,
                    borderRadius: 3,
                }}
            >
                <CardMedia
                    component="img"
                    height="300"
                    image={
                        course.thumbnail
                            ? `${IMAGE_URL}${course.thumbnail}`
                            : "https://via.placeholder.com/900x300?text=Course"
                    }
                    alt={course.title}
                />

                <CardContent>

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        gutterBottom
                    >
                        {course.title}
                    </Typography>

                    <Typography
                        color="text.secondary"
                        paragraph
                    >
                        {
                            course.description
                        }
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography
                        variant="h6"
                        gutterBottom
                    >
                        Trainer
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                        mb={3}
                    >
                        <Avatar
                            sx={{
                                width: 60,
                                height: 60,
                            }}
                        >
                            {course.trainer?.name
                                ?.charAt(0)
                                .toUpperCase()}
                        </Avatar>

                        <Box>
                            <Typography
                                fontWeight="bold"
                            >
                                {
                                    course
                                        .trainer
                                        ?.name
                                }
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {
                                    course
                                        .trainer
                                        ?.email
                                }
                            </Typography>
                        </Box>
                    </Stack>

                    {course.isCodeRequired ? (
                        <Paper
                            variant="outlined"
                            sx={{
                                p: 3,
                                borderRadius: 2,
                            }}
                        >
                            <Typography
                                mb={2}
                                fontWeight="bold"
                            >
                                This course
                                requires an
                                access code
                            </Typography>

                            <TextField
                                fullWidth
                                label="Enter Course Code"
                                value={code}
                                onChange={(
                                    e
                                ) =>
                                    setCode(
                                        e
                                            .target
                                            .value
                                    )
                                }
                            />

                            <Button
                                variant="contained"
                                fullWidth
                                sx={{
                                    mt: 3,
                                }}
                                onClick={
                                    handleEnroll
                                }
                            >
                                Verify &
                                Enroll
                            </Button>
                        </Paper>
                    ) : (
                        <Button
                            variant="contained"
                            size="large"
                            fullWidth
                            onClick={
                                handleEnroll
                            }
                        >
                            Enroll Now
                        </Button>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
}

export default EnrollCourse;