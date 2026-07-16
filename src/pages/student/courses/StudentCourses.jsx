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
    TextField,
    Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../../api/API";

const IMAGE_URL = "http://localhost:5000";

function StudentCourses() {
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
                .toLowerCase()
                .includes(search.toLowerCase())
        );

        setFilteredCourses(filtered);
    }, [search, courses]);

    const getCourses = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                "/student/courses"
            );
 
            setCourses(response.data.courses);
            setFilteredCourses(response.data.courses);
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
                mt={5}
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
                Available Courses
            </Typography>

            <TextField
                fullWidth
                placeholder="Search Course..."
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
                        <Typography align="center">
                            No Courses Found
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
                                    borderRadius: 3,
                                    transition: "0.3s",
                                    "&:hover": {
                                        transform:
                                            "translateY(-5px)",
                                        boxShadow: 6,
                                    },
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="180"
                                    image={
                                        course.thumbnail
                                            ? `${IMAGE_URL}${course.thumbnail}`
                                            : "https://via.placeholder.com/400x200?text=Course"
                                    }
                                    alt={course.title}
                                />

                                <CardContent
                                    sx={{
                                        flexGrow: 1,
                                    }}
                                >
                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                    >
                                        {course.title}
                                    </Typography>

                                    <Box
                                        mt={1}
                                        mb={2}
                                    >
                                        <Chip
                                            size="small"
                                            color={
                                                course.isEnrolled
                                                    ? "success"
                                                    : "primary"
                                            }
                                            label={
                                                course.isEnrolled
                                                    ? "Enrolled"
                                                    : "Available"
                                            }
                                        />
                                    </Box>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{
                                            minHeight: 55,
                                        }}
                                    >
                                        {
                                            course.description
                                        }
                                    </Typography>

                                    <Box
                                        mt={3}
                                        display="flex"
                                        alignItems="center"
                                    >
                                        <Avatar
                                            sx={{
                                                width: 40,
                                                height: 40,
                                                mr: 1.5,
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
                                                variant="body2"
                                                fontWeight="bold"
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
                                </CardContent>

                                <CardActions
                                    sx={{
                                        p: 2,
                                    }}
                                >
                                    <Button
                                        fullWidth
                                        variant={
                                            course.isEnrolled
                                                ? "outlined"
                                                : "contained"
                                        }
                                        color={
                                            course.isEnrolled
                                                ? "success"
                                                : "primary"
                                        }
                                        onClick={() =>
                                            navigate(
                                                course.isEnrolled
                                                    ? `/student/courses/${course._id}`
                                                    : `/student/courses/enroll/${course._id}`
                                            )
                                        }
                                    >
                                        {course.isEnrolled
                                            ? "Continue Learning"
                                            : "Enroll"}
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

export default StudentCourses;