// pages/admin/CreateEditStudent.jsx
import { useState, useEffect } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Grid,
    Stack,
    Alert,
    CircularProgress,
    Divider,
} from "@mui/material";
import { Save, ArrowBack } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../api/API";

const CreateEditStudent = () => {
    const navigate = useNavigate();
    const { studentId } = useParams();
    const isEdit = !!studentId;

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        bio: "",
        phone: "",
        location: "",
    });

    useEffect(() => {
        if (isEdit) {
            fetchStudent();
        }
    }, [studentId]);

    const fetchStudent = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/admin/students/${studentId}`);
            if (response.data.success) {
                const { student } = response.data.data;
                setFormData({
                    name: student.name || "",
                    email: student.email || "",
                    password: "",
                    confirmPassword: "",
                    bio: student.bio || "",
                    phone: student.phone || "",
                    location: student.location || "",
                });
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch student");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        // Validation
        if (!formData.name.trim()) {
            setError("Name is required");
            setSaving(false);
            return;
        }

        if (!formData.email.trim()) {
            setError("Email is required");
            setSaving(false);
            return;
        }

        if (!isEdit && !formData.password) {
            setError("Password is required");
            setSaving(false);
            return;
        }

        if (!isEdit && formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            setSaving(false);
            return;
        }

        try {
            const payload = {
                name: formData.name,
                email: formData.email,
                bio: formData.bio,
                phone: formData.phone,
                location: formData.location,
            };

            if (!isEdit) {
                payload.password = formData.password;
            }

            let response;
            if (isEdit) {
                response = await API.put(`/admin/students/${studentId}`, payload);
            } else {
                response = await API.post("/admin/students", payload);
            }

            if (response.data.success) {
                navigate("/admin/students");
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to save student");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                    <CircularProgress size={48} />
                </Box>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Paper sx={{ p: 4, borderRadius: 2 }}>
                {/* Header */}
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={() => navigate("/admin/students")}
                        sx={{ mr: 2 }}
                    >
                        Back
                    </Button>
                    <Box>
                        <Typography variant="h5" fontWeight="bold">
                            {isEdit ? "Edit Student" : "Add New Student"}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {isEdit ? "Update student information" : "Create a new student account"}
                        </Typography>
                    </Box>
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                        {error}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid size={12}>
                            <TextField
                                fullWidth
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                fullWidth
                                label="Email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </Grid>

                        {!isEdit && (
                            <>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Password"
                                        name="password"
                                        type="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Confirm Password"
                                        name="confirmPassword"
                                        type="password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                    />
                                </Grid>
                            </>
                        )}

                        <Grid size={12}>
                            <TextField
                                fullWidth
                                label="Phone Number"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                            />
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                fullWidth
                                label="Location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Enter location"
                            />
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                label="Bio"
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                placeholder="Tell us about the student"
                            />
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                        <Button
                            variant="outlined"
                            onClick={() => navigate("/admin/students")}
                            disabled={saving}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            startIcon={<Save />}
                            disabled={saving}
                        >
                            {saving ? "Saving..." : isEdit ? "Update Student" : "Create Student"}
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
};

export default CreateEditStudent;