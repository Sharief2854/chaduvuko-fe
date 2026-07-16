import {
    Avatar,
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    CardMedia,
    Chip,
    CircularProgress,
    Grid,
    InputAdornment,
    LinearProgress,
    TextField,
    Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import SchoolIcon from "@mui/icons-material/School";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../../api/API";

const IMAGE_URL = "http://localhost:5000";

function MyCourses() {
    const navigate = useNavigate();

    const [courses, setCourses] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        getCourses();
    }, []);

    useEffect(() => {
        const filtered = courses.filter((course) =>
            course.title
                ?.toLowerCase()
                .includes(search.toLowerCase())
        );

        setFilteredCourses(filtered);
    }, [search, courses]);

    const getCourses = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                "/student/courses/enrolled"
            );

            setCourses(response.data.courses || []);
            setFilteredCourses(
                response.data.courses || []
            );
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
                height="70vh"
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
                mb={3}
            >
                My Courses
            </Typography>

            <TextField
                fullWidth
                placeholder="Search enrolled courses..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
                sx={{ mb: 4 }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon />
                        </InputAdornment>
                    ),
                }}
            />

            <Grid container spacing={3}>
                {filteredCourses.length === 0 ? (
                    <Grid size={12}>
                        <Typography
                            align="center"
                            color="text.secondary"
                        >
                            No enrolled courses found.
                        </Typography>
                    </Grid>
                ) : (
                    filteredCourses.map((course) => (
                        <Grid
                            key={course._id}
                            size={{
                                xs: 12,
                                sm: 6,
                                md: 4,
                                lg: 3,
                            }}
                        >
                            <Card
                                sx={{
                                    height: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="180"
                                    image={
                                        course.thumbnail
                                            ? `${IMAGE_URL}${course.thumbnail}`
                                            : "https://via.placeholder.com/400x220?text=Course"
                                    }
                                />

                                <CardContent
                                    sx={{
                                        flexGrow: 1,
                                    }}
                                >
                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                        gutterBottom
                                    >
                                        {course.title}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{
                                            minHeight: 50,
                                        }}
                                    >
                                        {
                                            course.description
                                        }
                                    </Typography>

                                    <Box
                                        display="flex"
                                        alignItems="center"
                                        mt={2}
                                    >
                                        <Avatar
                                            sx={{
                                                width: 36,
                                                height: 36,
                                                mr: 1,
                                            }}
                                        >
                                            {course.trainer?.name
                                                ?.charAt(
                                                    0
                                                )
                                                .toUpperCase()}
                                        </Avatar>

                                        <Box>
                                            <Typography
                                                fontWeight="bold"
                                                variant="body2"
                                            >
                                                {
                                                    course
                                                        .trainer
                                                        ?.name
                                                }
                                            </Typography>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                Trainer
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <Box mt={2}>
                                        {course.completed ? (
                                            <Chip
                                                icon={
                                                    <CheckCircleIcon />
                                                }
                                                color="success"
                                                label="Completed"
                                            />
                                        ) : (
                                            <Chip
                                                icon={
                                                    <SchoolIcon />
                                                }
                                                color="primary"
                                                label="In Progress"
                                            />
                                        )}
                                    </Box>

                                    <Box mt={3}>
                                        <Typography
                                            variant="body2"
                                            gutterBottom
                                        >
                                            Progress{" "}
                                            ({course.progress}
                                            %)
                                        </Typography>

                                        <LinearProgress
                                            variant="determinate"
                                            value={
                                                course.progress
                                            }
                                        />
                                    </Box>

                                    <Typography
                                        mt={2}
                                        variant="body2"
                                    >
                                        Topics Completed :
                                        {" "}
                                        {
                                            course.completedTopics
                                        }
                                        {" / "}
                                        {
                                            course.totalTopics
                                        }
                                    </Typography>

                                    {course.currentTopic && (
                                        <Typography
                                            mt={1}
                                            variant="body2"
                                            color="primary"
                                        >
                                            Current Topic:
                                            {" "}
                                            {
                                                course
                                                    .currentTopic
                                                    .topicName
                                            }
                                        </Typography>
                                    )}
                                </CardContent>

                                <CardActions>
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        onClick={() =>
                                            navigate(
                                                `/student/courses/${course._id}`
                                            )
                                        }
                                    >
                                        Continue Learning
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))
                )}
            </Grid>
        </Box>
    );
}

export default MyCourses;