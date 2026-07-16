import {
    Paper,
    Typography,
    TextField,
    Button,
    CircularProgress,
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


function EditTopic() {
    const navigate = useNavigate();

    const { topicId, courseId } =
        useParams();

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({
            topicName: "",
            description: "",
            videoUrl: "",
            order: "",
        });

    useEffect(() => {
        getTopic();
    }, []);

    const getTopic = async () => {
        try {
            setLoading(true);

            const response =
                await API.get(
                    `/trainer/topics/${topicId}`
                );

            setFormData({
                topicName:
                    response.data.topic
                        .topicName,
                description:
                    response.data.topic
                        .description,
                videoUrl:
                    response.data.topic
                        .videoUrl,
                order:
                    response.data.topic
                        .order,
            });
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (
        e
    ) => {
        e.preventDefault();

        try {
            setLoading(true);

            await API.put(
                `/trainer/topics/${topicId}`,
                formData
            );

            navigate(
                `/trainer/dashboard/courses/topic/${courseId}`
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                "Failed to update topic"
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <CircularProgress />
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
                mb={3}
                fontWeight="bold"
            >
                Edit Topic
            </Typography>

            <form
                onSubmit={
                    handleSubmit
                }
            >
                <TextField
                    fullWidth
                    label="Topic Name"
                    margin="normal"
                    value={
                        formData.topicName
                    }
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            topicName:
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

                <TextField
                    fullWidth
                    label="Video URL"
                    margin="normal"
                    value={
                        formData.videoUrl
                    }
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            videoUrl:
                                e.target
                                    .value,
                        })
                    }
                    required
                />

                <TextField
                    fullWidth
                    type="number"
                    label="Order"
                    margin="normal"
                    value={
                        formData.order
                    }
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            order:
                                e.target
                                    .value,
                        })
                    }
                    required
                />

                <Button
                    type="submit"
                    variant="contained"
                    sx={{ mt: 3 }}
                    disabled={
                        loading
                    }
                >
                    {loading
                        ? "Updating..."
                        : "Update Topic"}
                </Button>
            </form>
        </Paper>
    );
}

export default EditTopic;