// pages/student/StudentProfile.jsx
import { useState, useEffect, useRef } from "react";
import {
    Box,
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Avatar,
    IconButton,
    Stack,
    Chip,
    Grid,
    CircularProgress,
    Alert,
    Divider,
    useTheme,
    alpha,
    Card,
    CardContent,
    Snackbar,
} from "@mui/material";
import {
    Edit,
    Save,
    Cancel,
    PhotoCamera,
    Delete,
    Person,
    Email,
    Phone,
    LocationOn,
    School,
    Quiz,
    TrendingUp,
    CheckCircle,
    CalendarToday,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import API from "../../../api/API";
import { useSnackbar } from "../../../context/SnackbarContext";

const StudentProfile = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [profile, setProfile] = useState(null);
    const [statistics, setStatistics] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        bio: "",
        phone: "",
        location: "",
    });
    const { showSnackbar } = useSnackbar();

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const response = await API.get("/student/profile");
            if (response.data.success) {
                const { profile, statistics } = response.data.data;
                setProfile(profile);
                setStatistics(statistics);
                setFormData({
                    name: profile.name || "",
                    bio: profile.bio || "",
                    phone: profile.phone || "",
                    location: profile.location || "",
                });
            }
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to fetch profile", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateProfile = async () => {
        try {
            setSaving(true);
            const response = await API.put("/student/profile", formData);
            if (response.data.success) {
                setProfile({ ...profile, ...response.data.data });
                setEditMode(false);
                showSnackbar("Profile updated successfully!", "success");
            }
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to update profile", "error");
        } finally {
            setSaving(false);
        }
    };

    const handleAvatarUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            showSnackbar("Only image files are allowed (jpeg, jpg, png, gif, webp)", "error");
            return;
        }

        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
            showSnackbar("File size must be less than 5MB", "error");
            return;
        }

        const formData = new FormData();
        formData.append("avatar", file);

        try {
            setUploading(true);
            const response = await API.post("/student/profile/avatar", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            if (response.data.success) {
                setProfile({ ...profile, avatar: response.data.data.avatar });
                showSnackbar("Avatar uploaded successfully!", "success");
            }
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to upload avatar", "error");
        } finally {
            setUploading(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    const handleRemoveAvatar = async () => {
        try {
            await API.delete("/student/profile/avatar");
            setProfile({ ...profile, avatar: null });
            showSnackbar("Avatar removed successfully!", "success");
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to remove avatar", "error");
        }
    };

    const getInitials = (name) => {
        if (!name) return "?";
        return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
    };

    // ✅ Helper function to get full avatar URL
    const getAvatarUrl = (avatarPath) => {
        if (!avatarPath) return undefined;
        // If it's already a full URL, return as is
        if (avatarPath.startsWith('http')) return avatarPath;
        // Otherwise, prepend the API base URL
        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        return `${baseUrl}${avatarPath}`;
    };

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                    <CircularProgress size={48} />
                </Box>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
                <Box>
                    <Typography variant="h4" fontWeight="bold">My Profile</Typography>
                    <Typography variant="body2" color="text.secondary">
                        Manage your personal information
                    </Typography>
                </Box>
                <Button
                    variant={editMode ? "outlined" : "contained"}
                    startIcon={editMode ? <Cancel /> : <Edit />}
                    onClick={() => setEditMode(!editMode)}
                    color={editMode ? "error" : "primary"}
                >
                    {editMode ? "Cancel" : "Edit Profile"}
                </Button>
            </Box>

            <Grid container spacing={4}>
                {/* Left Column - Profile Card */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3 }}>
                        <CardContent sx={{ textAlign: "center", p: 4 }}>
                            {/* Avatar */}
                            <Box sx={{ position: "relative", display: "inline-block" }}>
                                {/* ✅ Updated Avatar with full URL */}
                                <Avatar
                                    sx={{
                                        width: 120,
                                        height: 120,
                                        bgcolor: "primary.main",
                                        fontSize: "3rem",
                                        fontWeight: 700,
                                        mb: 2,
                                        border: `4px solid ${theme.palette.primary.main}`,
                                    }}
                                    src={getAvatarUrl(profile?.avatar)}
                                >
                                    {!profile?.avatar && getInitials(profile?.name)}
                                </Avatar>
                                {uploading && (
                                    <CircularProgress
                                        size={48}
                                        sx={{
                                            position: "absolute",
                                            top: "50%",
                                            left: "50%",
                                            transform: "translate(-50%, -50%)",
                                            zIndex: 1,
                                        }}
                                    />
                                )}
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    accept="image/*"
                                    style={{ display: "none" }}
                                    onChange={handleAvatarUpload}
                                />
                                <Stack direction="row" spacing={1} sx={{ justifyContent: "center", mt: 1 }}>
                                    <IconButton
                                        size="small"
                                        color="primary"
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={uploading}
                                        sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}
                                    >
                                        <PhotoCamera fontSize="small" />
                                    </IconButton>
                                    {profile?.avatar && (
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={handleRemoveAvatar}
                                            disabled={uploading}
                                            sx={{ bgcolor: alpha(theme.palette.error.main, 0.1) }}
                                        >
                                            <Delete fontSize="small" />
                                        </IconButton>
                                    )}
                                </Stack>
                            </Box>

                            <Typography variant="h6" fontWeight="600">
                                {profile?.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {profile?.email}
                            </Typography>
                            <Chip
                                label={profile?.role || "Student"}
                                size="small"
                                color="primary"
                                sx={{ mt: 1 }}
                            />
                            {profile?.batch && (
                                <Box sx={{ mt: 1 }}>
                                    <Chip
                                        label={`Batch: ${profile.batch.name} (${profile.batch.code})`}
                                        size="small"
                                        color="secondary"
                                        variant="outlined"
                                        sx={{ fontWeight: 600 }}
                                    />
                                </Box>
                            )}

                            <Divider sx={{ my: 3 }} />

                            <Stack spacing={1.5} alignItems="flex-start">
                                {profile?.phone && (
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Phone sx={{ fontSize: 18, color: "text.secondary" }} />
                                        <Typography variant="body2">{profile.phone}</Typography>
                                    </Stack>
                                )}
                                {profile?.location && (
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <LocationOn sx={{ fontSize: 18, color: "text.secondary" }} />
                                        <Typography variant="body2">{profile.location}</Typography>
                                    </Stack>
                                )}
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <CalendarToday sx={{ fontSize: 18, color: "text.secondary" }} />
                                    <Typography variant="body2">
                                        Joined {new Date(profile?.joinedAt).toLocaleDateString()}
                                    </Typography>
                                </Stack>
                            </Stack>
                        </CardContent>
                    </Card>

                    {/* Statistics Card */}
                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3, mt: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                            <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                                Quick Stats
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: "center", p: 1, bgcolor: alpha(theme.palette.primary.main, 0.04), borderRadius: 2 }}>
                                        <School sx={{ color: "primary.main" }} />
                                        <Typography variant="h6" fontWeight="700">
                                            {statistics?.enrolledCourses || 0}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Enrolled
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: "center", p: 1, bgcolor: alpha(theme.palette.success.main, 0.04), borderRadius: 2 }}>
                                        <CheckCircle sx={{ color: "success.main" }} />
                                        <Typography variant="h6" fontWeight="700">
                                            {statistics?.completedCourses || 0}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Completed
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: "center", p: 1, bgcolor: alpha(theme.palette.warning.main, 0.04), borderRadius: 2 }}>
                                        <Quiz sx={{ color: "warning.main" }} />
                                        <Typography variant="h6" fontWeight="700">
                                            {statistics?.totalQuizAttempts || 0}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Quizzes
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: "center", p: 1, bgcolor: alpha(theme.palette.info.main, 0.04), borderRadius: 2 }}>
                                        <TrendingUp sx={{ color: "info.main" }} />
                                        <Typography variant="h6" fontWeight="700">
                                            {statistics?.averageScore || 0}%
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Avg Score
                                        </Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Right Column - Edit Form */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <Paper elevation={0} sx={{ p: 4, border: 1, borderColor: "divider", borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight="600" gutterBottom>
                            Personal Information
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ mb: 3, display: "block" }}>
                            Update your personal details
                        </Typography>

                        <Grid container spacing={3}>
                            <Grid size={12}>
                                <TextField
                                    fullWidth
                                    label="Full Name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    disabled={!editMode}
                                    InputProps={{
                                        startAdornment: <Person sx={{ mr: 1, color: "text.secondary" }} />,
                                    }}
                                />
                            </Grid>

                            <Grid size={12}>
                                <TextField
                                    fullWidth
                                    label="Email"
                                    value={profile?.email || ""}
                                    disabled
                                    InputProps={{
                                        startAdornment: <Email sx={{ mr: 1, color: "text.secondary" }} />,
                                    }}
                                />
                            </Grid>

                            <Grid size={12}>
                                <TextField
                                    fullWidth
                                    label="Phone Number"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    disabled={!editMode}
                                    InputProps={{
                                        startAdornment: <Phone sx={{ mr: 1, color: "text.secondary" }} />,
                                    }}
                                    placeholder="Enter your phone number"
                                />
                            </Grid>

                            <Grid size={12}>
                                <TextField
                                    fullWidth
                                    label="Location"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    disabled={!editMode}
                                    InputProps={{
                                        startAdornment: <LocationOn sx={{ mr: 1, color: "text.secondary" }} />,
                                    }}
                                    placeholder="Enter your location"
                                />
                            </Grid>

                            <Grid size={12}>
                                <TextField
                                    fullWidth
                                    multiline
                                    rows={4}
                                    label="Bio"
                                    value={formData.bio}
                                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                    disabled={!editMode}
                                    placeholder="Tell us about yourself"
                                    helperText={`${formData.bio?.length || 0}/500`}
                                />
                            </Grid>
                        </Grid>

                        {editMode && (
                            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    startIcon={<Cancel />}
                                    onClick={() => {
                                        setEditMode(false);
                                        setFormData({
                                            name: profile?.name || "",
                                            bio: profile?.bio || "",
                                            phone: profile?.phone || "",
                                            location: profile?.location || "",
                                        });
                                    }}
                                    disabled={saving}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="contained"
                                    startIcon={<Save />}
                                    onClick={handleUpdateProfile}
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Save Changes"}
                                </Button>
                            </Box>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default StudentProfile;