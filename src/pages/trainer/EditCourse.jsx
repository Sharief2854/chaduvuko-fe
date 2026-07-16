import {
    Box,
    Paper,
    TextField,
    Typography,
    Button,
    CircularProgress,
    FormControlLabel,
    Switch,
} from "@mui/material";

import {
    useParams,
    useNavigate,
} from "react-router-dom";

import {
    useEffect,
    useState,
} from "react";

import API from "../../api/API";
import BatchSelector from "../../components/BatchSelector";

const IMAGE_URL = "http://localhost:5000";

function EditCourse() {
    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [preview, setPreview] =
        useState("");

    const [formData, setFormData] =
        useState({
            title: "",
            description: "",
            thumbnail: null,
            isCodeRequired: false,
            accessCode: "",
            batches: [],
        });

    useEffect(() => {
        getCourse();
    }, []);

    const getCourse = async () => {
        try {
            setLoading(true);

            const response =
                await API.get(
                    `/trainer/course/${id}`
                );

            const course =
                response.data.course;

            setFormData({
                title: course.title,
                description:
                    course.description,
                thumbnail: null,
                isCodeRequired:
                    course.isCodeRequired,
                accessCode:
                    course.accessCode || "",
                batches: course.batches ? course.batches.map((b) => b._id || b) : [],
            });

            if (
                course.thumbnail
            ) {
                setPreview(
                    `${IMAGE_URL}${course.thumbnail}`
                );
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleImageChange = (
        e
    ) => {
        const file =
            e.target.files[0];

        if (!file) return;

        setFormData({
            ...formData,
            thumbnail: file,
        });

        setPreview(
            URL.createObjectURL(file)
        );
    };

    const handleSubmit = async (
        e
    ) => {
        e.preventDefault();

        try {
            setLoading(true);

            const data =
                new FormData();

            data.append(
                "title",
                formData.title
            );

            data.append(
                "description",
                formData.description
            );

            data.append(
                "isCodeRequired",
                formData.isCodeRequired
            );

            if (
                formData.isCodeRequired
            ) {
                data.append(
                    "accessCode",
                    formData.accessCode
                );
            }

            if (
                formData.thumbnail
            ) {
                data.append(
                    "thumbnail",
                    formData.thumbnail
                );
            }

            data.append(
                "batches",
                JSON.stringify(formData.batches)
            );

            await API.put(
                `/trainer/course/${id}`,
                data,
                {
                    headers: {
                        "Content-Type":
                            "multipart/form-data",
                    },
                }
            );

            navigate(
                "/trainer/dashboard/courses"
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                "Update failed"
            );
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
        <Paper
            sx={{
                p: 4,
                maxWidth: 700,
                mx: "auto",
            }}
        >
            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                Edit Course
            </Typography>

            <form
                onSubmit={
                    handleSubmit
                }
            >
                <TextField
                    fullWidth
                    label="Course Title"
                    margin="normal"
                    value={
                        formData.title
                    }
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            title:
                                e.target
                                    .value,
                        })
                    }
                    required
                />

                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Description"
                    margin="normal"
                    value={
                        formData.description
                    }
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            description:
                                e.target
                                    .value,
                        })
                    }
                />

                <FormControlLabel
                    sx={{ mt: 2 }}
                    control={
                        <Switch
                            checked={
                                formData.isCodeRequired
                            }
                            onChange={(
                                e
                            ) =>
                                setFormData({
                                    ...formData,
                                    isCodeRequired:
                                        e
                                            .target
                                            .checked,
                                    accessCode:
                                        e
                                            .target
                                            .checked
                                            ? formData.accessCode
                                            : "",
                                })
                            }
                        />
                    }
                    label="Require Course Access Code"
                />

                {formData.isCodeRequired && (
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Access Code"
                        value={
                            formData.accessCode
                        }
                        onChange={(
                            e
                        ) =>
                            setFormData({
                                ...formData,
                                accessCode:
                                    e.target
                                        .value,
                            })
                        }
                        required
                    />
                )}

                <BatchSelector
                    value={formData.batches}
                    onChange={(selectedBatches) =>
                        setFormData({
                            ...formData,
                            batches: selectedBatches,
                        })
                    }
                />

                <Box mt={3}>
                    <Button
                        variant="outlined"
                        component="label"
                    >
                        Change Thumbnail

                        <input
                            hidden
                            type="file"
                            accept="image/*"
                            onChange={
                                handleImageChange
                            }
                        />
                    </Button>
                </Box>

                {preview && (
                    <Box mt={3}>
                        <img
                            src={preview}
                            alt="Thumbnail"
                            style={{
                                width: 300,
                                height: 180,
                                objectFit:
                                    "cover",
                                borderRadius: 10,
                                border:
                                    "1px solid #ddd",
                            }}
                        />
                    </Box>
                )}

                <Button
                    type="submit"
                    variant="contained"
                    sx={{
                        mt: 4,
                    }}
                >
                    Update Course
                </Button>
            </form>
        </Paper>
    );
}

export default EditCourse;