import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    IconButton,
    InputAdornment,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import SchoolIcon from "@mui/icons-material/School";
import ShieldIcon from "@mui/icons-material/Shield";
import PublishSettingsDialog from "../../components/PublishSettingsDialog";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/API";

const IMAGE_URL = "http://localhost:5000";

function ManageCourses() {
    const navigate = useNavigate();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [copiedId, setCopiedId] = useState(null);
    const [publishDialogOpen, setPublishDialogOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    const getCourses = async () => {
        try {
            setLoading(true);
            const response = await API.get("/trainer/course");
            setCourses(response.data.courses);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCourses();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this course?")) return;
        try {
            await API.delete(`/trainer/course/${id}`);
            getCourses();
        } catch (error) {
            console.log(error);
        }
    };

    const togglePublish = async (id, currentStatus) => {
        try {
            await API.patch(`/trainer/course/${id}/publish`, { isPublished: !currentStatus });
            getCourses();
        } catch (error) {
            console.log(error);
        }
    };

    const handlePublishSubmit = async (settings) => {
        const data = new FormData();
        data.append("title", selectedCourse.title);
        if (selectedCourse.description) {
            data.append("description", selectedCourse.description);
        }
        data.append("isCodeRequired", settings.isCodeRequired);
        if (settings.isCodeRequired) {
            data.append("accessCode", settings.accessCode);
        }
        data.append("batches", JSON.stringify(settings.batches));

        await API.put(`/trainer/course/${selectedCourse._id}`, data, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });

        if (!selectedCourse.isPublished) {
            await API.patch(`/trainer/course/${selectedCourse._id}/publish`, { isPublished: true });
        }
        getCourses();
    };

    const copyCode = (id, code) => {
        navigator.clipboard.writeText(code);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const filteredCourses = courses.filter((c) =>
        c.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Box sx={{ p: { xs: 2, sm: 3 } }}>

            {/* ── Header ── */}
            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                mb={3}
            >
                <Box>
                    <Typography variant="h5" fontWeight={700}>
                        Manage Courses
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {courses.length} course{courses.length !== 1 ? "s" : ""} total
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    disableElevation
                    onClick={() => navigate("/trainer/dashboard/courses/add")}
                    sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600, whiteSpace: "nowrap" }}
                >
                    Add Course
                </Button>
            </Stack>

            {/* ── Search ── */}
            <Card elevation={0} variant="outlined" sx={{ mb: 3, borderRadius: 2 }}>
                <CardContent sx={{ py: "12px !important" }}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search courses..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" color="action" />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
                    />
                </CardContent>
            </Card>

            {/* ── Table ── */}
            <TableContainer
                component={Paper}
                elevation={0}
                variant="outlined"
                sx={{ borderRadius: 2 }}
            >
                <Table size={isMobile ? "small" : "medium"}>
                    <TableHead>
                        <TableRow sx={{ bgcolor: "action.hover" }}>
                            <TableCell sx={{ fontWeight: 700, whiteSpace: "nowrap" }}>Course</TableCell>
                            {!isMobile && (
                                <TableCell sx={{ fontWeight: 700, maxWidth: 220 }}>Description</TableCell>
                            )}
                            <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                            {!isMobile && (
                                <>
                                    <TableCell sx={{ fontWeight: 700 }}>Access</TableCell>
                                    <TableCell sx={{ fontWeight: 700 }}>Code</TableCell>
                                </>
                            )}
                            <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                                    <CircularProgress size={32} />
                                </TableCell>
                            </TableRow>
                        ) : filteredCourses.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                                    <Stack alignItems="center" spacing={1}>
                                        <SchoolIcon sx={{ fontSize: 40, color: "text.disabled" }} />
                                        <Typography color="text.secondary" variant="body2">
                                            No courses found
                                        </Typography>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredCourses.map((course) => (
                                <TableRow key={course._id} hover>

                                    {/* Course (thumbnail + title) */}
                                    <TableCell>
                                        <Stack direction="row" alignItems="center" spacing={1.5}>
                                            <Avatar
                                                variant="rounded"
                                                src={course.thumbnail ? `${IMAGE_URL}${course.thumbnail}` : ""}
                                                sx={{ width: 48, height: 34, fontSize: 14, bgcolor: "primary.main" }}
                                            >
                                                {course.title?.charAt(0).toUpperCase()}
                                            </Avatar>
                                            <Typography
                                                fontWeight={600}
                                                variant="body2"
                                                sx={{ maxWidth: { xs: 100, sm: 160 }, wordBreak: "break-word" }}
                                            >
                                                {course.title}
                                            </Typography>
                                        </Stack>
                                    </TableCell>

                                    {/* Description — hidden on mobile */}
                                    {!isMobile && (
                                        <TableCell sx={{ maxWidth: 220 }}>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{
                                                    display: "-webkit-box",
                                                    WebkitLineClamp: 2,
                                                    WebkitBoxOrient: "vertical",
                                                    overflow: "hidden",
                                                }}
                                            >
                                                {course.description || "—"}
                                            </Typography>
                                        </TableCell>
                                    )}

                                    {/* Status */}
                                    <TableCell>
                                        <Stack spacing={0.5} alignItems="flex-start">
                                            <Chip
                                                label={course.isPublished ? "Published" : "Draft"}
                                                color={course.isPublished ? "success" : "warning"}
                                                size="small"
                                                sx={{ fontWeight: 600, fontSize: "0.68rem" }}
                                            />
                                            {/* Show access chip inline on mobile */}
                                            {isMobile && (
                                                <Chip
                                                    label={course.isCodeRequired ? "Protected" : "Public"}
                                                    color={course.isCodeRequired ? "info" : "default"}
                                                    size="small"
                                                    variant="outlined"
                                                    sx={{ fontSize: "0.65rem" }}
                                                />
                                            )}
                                        </Stack>
                                    </TableCell>

                                    {/* Access — hidden on mobile */}
                                    {!isMobile && (
                                        <TableCell>
                                            <Chip
                                                label={course.isCodeRequired ? "Protected" : "Public"}
                                                color={course.isCodeRequired ? "info" : "default"}
                                                size="small"
                                                variant="outlined"
                                                sx={{ fontWeight: 600, fontSize: "0.68rem" }}
                                            />
                                        </TableCell>
                                    )}

                                    {/* Code — hidden on mobile */}
                                    {!isMobile && (
                                        <TableCell>
                                            {course.isCodeRequired ? (
                                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                                    <Chip
                                                        label={course.accessCode}
                                                        color="secondary"
                                                        variant="outlined"
                                                        size="small"
                                                        sx={{ fontSize: "0.68rem", fontFamily: "monospace" }}
                                                    />
                                                    <Tooltip title={copiedId === course._id ? "Copied!" : "Copy code"}>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => copyCode(course._id, course.accessCode)}
                                                            color={copiedId === course._id ? "success" : "default"}
                                                        >
                                                            <ContentCopyIcon sx={{ fontSize: 15 }} />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Stack>
                                            ) : (
                                                <Typography variant="body2" color="text.disabled">—</Typography>
                                            )}
                                        </TableCell>
                                    )}

                                    {/* Actions */}
                                    <TableCell>
                                        <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                                           
                                            <Button
                                                size="small"
                                                variant="contained"
                                                disableElevation
                                                onClick={() => navigate(`/trainer/dashboard/courses/topic/${course._id}`)}
                                                sx={{ textTransform: "none", fontWeight: 600, fontSize: "0.72rem", borderRadius: 1.5 }}
                                            >
                                                Topics
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color={course.isPublished ? "error" : "success"}
                                                onClick={() => {
                                                    if (course.isPublished) {
                                                        togglePublish(course._id, true);
                                                    } else {
                                                        setSelectedCourse(course);
                                                        setPublishDialogOpen(true);
                                                    }
                                                }}
                                                sx={{ textTransform: "none", fontWeight: 600, fontSize: "0.72rem", borderRadius: 1.5 }}
                                            >
                                                {course.isPublished ? "Unpublish" : "Publish"}
                                            </Button>
                                            {course.isPublished && (
                                                <Tooltip title="Access & Batches Settings">
                                                    <IconButton
                                                        size="small"
                                                        color="primary"
                                                        onClick={() => {
                                                            setSelectedCourse(course);
                                                            setPublishDialogOpen(true);
                                                        }}
                                                    >
                                                        <ShieldIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            )}
                                            <Tooltip title="Edit">
                                                <IconButton
                                                    size="small"
                                                    color="primary"
                                                    onClick={() => navigate(`/trainer/dashboard/courses/edit/${course._id}`)}
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Delete">
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => handleDelete(course._id)}
                                                >
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </Stack>
                                    </TableCell>

                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Publish Settings Dialog */}
            <PublishSettingsDialog
                open={publishDialogOpen}
                onClose={() => {
                    setPublishDialogOpen(false);
                    setSelectedCourse(null);
                }}
                onPublish={handlePublishSubmit}
                title={selectedCourse ? selectedCourse.title : ""}
                type="course"
                initialData={selectedCourse}
            />
        </Box>
    );
}

export default ManageCourses;