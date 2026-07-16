import {
    Box,
    Paper,
    TextField,
    Typography,
    Button,
    FormControlLabel,
    Switch,
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/API";
import BatchSelector from "../../components/BatchSelector";

function AddCourse() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        thumbnail: null,
        isCodeRequired: false,
        accessCode: "",
        batches: [],
    });

    const [preview, setPreview] =
        useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setFormData({
                ...formData,
                thumbnail: file,
            });

            setPreview(
                URL.createObjectURL(file)
            );
        }
    };

    const handleSubmit = async (
        e
    ) => {
        e.preventDefault();

        try {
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

            await API.post(
                "/trainer/course",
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
        }
    };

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
            >
                Add Course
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
                        label="Course Access Code"
                        margin="normal"
                        value={
                            formData.accessCode
                        }
                        onChange={(
                            e
                        ) =>
                            setFormData({
                                ...formData,
                                accessCode:
                                    e
                                        .target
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

                <Box mt={2}>
                    <Button
                        component="label"
                        variant="outlined"
                    >
                        Upload Thumbnail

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
                    <Box mt={2}>
                        <img
                            src={
                                preview
                            }
                            alt="Preview"
                            style={{
                                width: 250,
                                height: 150,
                                objectFit:
                                    "cover",
                                borderRadius: 8,
                                border:
                                    "1px solid #ddd",
                            }}
                        />
                    </Box>
                )}

                <Button
                    type="submit"
                    variant="contained"
                    sx={{ mt: 3 }}
                >
                    Save Course
                </Button>
            </form>
        </Paper>
    );
}

export default AddCourse;