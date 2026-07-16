import React, { useState, useEffect } from "react";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    TextField,
    Stack,
    Chip,
    InputAdornment,
    CircularProgress,
    Alert,
    useTheme,
    alpha,
    Avatar,
    Dialog,
    IconButton,
    ButtonGroup,
    Tooltip,
    Divider,
    Paper
} from "@mui/material";
import {
    Search,
    GitHub,
    Language,
    ArrowBack,
    Close,
    DesktopMac,
    TabletMac,
    PhoneIphone,
    OpenInNew,
    Code,
    Launch,
    School
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import API from "../../api/API";

const PublicShowcase = () => {
    const theme = useTheme();
    const navigate = useNavigate();

    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    // Live preview dialog state
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewUrl, setPreviewUrl] = useState("");
    const [previewProjectName, setPreviewProjectName] = useState("");
    const [previewStudentName, setPreviewStudentName] = useState("");
    const [previewBatch, setPreviewBatch] = useState("");
    const [viewportSize, setViewportSize] = useState("desktop");
    const [iframeLoading, setIframeLoading] = useState(true);

    useEffect(() => {
        fetchShowcaseData();
    }, []);

    const fetchShowcaseData = async () => {
        try {
            setLoading(true);
            const res = await API.get("/tasks/showcase");
            setSubmissions(res.data.data || []);
        } catch (err) {
            setError("Failed to load project showcase data.");
        } finally {
            setLoading(false);
        }
    };

    // Filters submissions based on search query
    const filteredSubmissions = submissions.filter((sub) => {
        const studentName = sub.student?.name?.toLowerCase() || "";
        const taskTitle = sub.task?.title?.toLowerCase() || "";
        const batchName = sub.task?.batch?.name?.toLowerCase() || "";
        const query = searchQuery.toLowerCase();
        return studentName.includes(query) || taskTitle.includes(query) || batchName.includes(query);
    });

    const getLinkFromAnswers = (answers, type) => {
        if (!answers) return null;
        const linkAnswer = answers.find((ans) => {
            const val = ans.value?.toLowerCase() || "";
            const isUrl = val.startsWith("http");
            if (type === "github") {
                return isUrl && (val.includes("github") || val.includes("gitlab") || val.includes("bitbucket"));
            } else if (type === "live") {
                return isUrl && !(val.includes("github") || val.includes("gitlab") || val.includes("bitbucket"));
            }
            return false;
        });
        return linkAnswer ? linkAnswer.value : null;
    };

    const getInitials = (name) => {
        if (!name) return "?";
        return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
    };

    const handleOpenPreview = (url, projectTitle, studentName, batch) => {
        setPreviewUrl(url);
        setPreviewProjectName(projectTitle);
        setPreviewStudentName(studentName);
        setPreviewBatch(batch);
        setViewportSize("desktop");
        setIframeLoading(true);
        setPreviewOpen(true);
    };

    const getViewportWidth = () => {
        switch (viewportSize) {
            case "mobile":
                return "375px";
            case "tablet":
                return "768px";
            case "desktop":
            default:
                return "100%";
        }
    };

    return (
        <Box sx={{ bgcolor: "background.default", minHeight: "100vh", pb: 10 }}>
            {/* Header / Hero Section */}
            <Box
                sx={{
                    background: theme.palette.mode === "dark"
                        ? "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)"
                        : "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
                    color: "white",
                    pt: { xs: 8, sm: 10 },
                    pb: { xs: 8, sm: 12 },
                    position: "relative",
                    overflow: "hidden",
                    textAlign: "center"
                }}
            >
                {/* Decorative Elements */}
                <Box
                    sx={{
                        position: "absolute",
                        top: "-20%",
                        right: "-10%",
                        width: "600px",
                        height: "600px",
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(99,102,241,0) 70%)",
                        pointerEvents: "none"
                    }}
                />
                <Box
                    sx={{
                        position: "absolute",
                        bottom: "-30%",
                        left: "-10%",
                        width: "500px",
                        height: "500px",
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(56,189,248,0.15) 0%, rgba(56,189,248,0) 70%)",
                        pointerEvents: "none"
                    }}
                />

                <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
                    {/* Back Button */}
                    <Button
                        onClick={() => navigate("/")}
                        startIcon={<ArrowBack />}
                        sx={{
                            color: "white",
                            borderColor: "rgba(255,255,255,0.35)",
                            border: 1,
                            borderRadius: 2,
                            px: 2.5,
                            py: 1,
                            mb: 4,
                            textTransform: "none",
                            "&:hover": { bgcolor: "rgba(255,255,255,0.1)", borderColor: "white" }
                        }}
                    >
                        Back to Portal
                    </Button>

                    <Typography variant="h3" fontWeight={900} sx={{ letterSpacing: "-0.03em", mb: 2, lineHeight: 1.1 }}>
                        Student Projects Showcase
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.85, fontWeight: 400, mb: 4, lineHeight: 1.6, maxWidth: 620, mx: "auto" }}>
                        Explore live working previews of full-stack and frontend web applications designed and built by our students.
                    </Typography>

                    {/* Search Field centered */}
                    <Paper
                        elevation={4}
                        sx={{
                            p: 0.75,
                            borderRadius: 3,
                            display: "flex",
                            alignItems: "center",
                            maxWidth: 540,
                            mx: "auto",
                            border: "1px solid rgba(255,255,255,0.15)"
                        }}
                    >
                        <TextField
                            fullWidth
                            placeholder="Search by student, project, or batch..."
                            variant="standard"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start" sx={{ pl: 1.5 }}>
                                            <Search color="action" />
                                        </InputAdornment>
                                    ),
                                    disableUnderline: true
                                }
                            }}
                            sx={{ py: 0.75 }}
                        />
                    </Paper>
                </Container>
            </Box>

            {/* Showcase Grid */}
            <Container maxWidth="lg" sx={{ mt: -4, position: "relative", zIndex: 2 }}>
                {error && (
                    <Alert severity="error" sx={{ mb: 4, borderRadius: 3, boxShadow: 1 }}>
                        {error}
                    </Alert>
                )}

                {loading ? (
                    <Box display="flex" justifyContent="center" py={12} flexDirection="column" alignItems="center" gap={2}>
                        <CircularProgress size={50} thickness={4.5} />
                        <Typography variant="body2" color="text.secondary" fontWeight={500}>
                            Spinning up interactive previews...
                        </Typography>
                    </Box>
                ) : filteredSubmissions.length === 0 ? (
                    <Paper sx={{ p: 10, textAlign: "center", color: "text.secondary", borderRadius: 4, boxShadow: 2 }}>
                        <Close sx={{ fontSize: 48, opacity: 0.15, mb: 2 }} />
                        <Typography variant="h6" fontWeight={750}>No submissions found matching filters</Typography>
                        <Typography variant="body2" sx={{ mt: 0.5 }}>Try checking other search terms or keywords.</Typography>
                    </Paper>
                ) : (
                    <Grid container spacing={4}>
                        {filteredSubmissions.map((sub) => {
                            const githubLink = getLinkFromAnswers(sub.answers, "github");
                            const liveLink = getLinkFromAnswers(sub.answers, "live");
                            const batchLabel = sub.task?.batch ? `${sub.task.batch.name} (${sub.task.batch.code})` : "Graduates";

                            return (
                                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={sub._id}>
                                    <Card
                                        sx={{
                                            borderRadius: 4,
                                            height: "100%",
                                            display: "flex",
                                            flexDirection: "column",
                                            transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
                                            border: `1px solid ${alpha(theme.palette.divider, 0.85)}`,
                                            boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
                                            overflow: "hidden",
                                            "&:hover": {
                                                transform: "translateY(-8px)",
                                                boxShadow: "0 16px 40px rgba(0,0,0,0.09)",
                                                borderColor: theme.palette.primary.main,
                                                "& .browser-header-mockup": {
                                                    bgcolor: theme.palette.mode === "dark" ? "grey.800" : "grey.200"
                                                }
                                            }
                                        }}
                                    >
                                        {/* Card Top: Student details & project details */}
                                        <CardContent sx={{ p: 2, pb: 1, flex: "none" }}>
                                            <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                                                <Avatar
                                                    src={sub.student?.avatar ? `${API.defaults.baseURL.replace(/\/api$/, "")}${sub.student.avatar}` : undefined}
                                                    sx={{
                                                        bgcolor: theme.palette.primary.main,
                                                        fontWeight: 700,
                                                        width: 32,
                                                        height: 32,
                                                        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
                                                    }}
                                                >
                                                    {getInitials(sub.student?.name)}
                                                </Avatar>
                                                <Box sx={{ minWidth: 0, flex: 1 }}>
                                                    <Typography variant="subtitle2" fontWeight={850} noWrap sx={{ fontSize: "0.825rem" }}>
                                                        {sub.student?.name}
                                                    </Typography>
                                                    <Stack direction="row" alignItems="center" spacing={0.5}>
                                                        <School sx={{ fontSize: 10, color: "text.secondary" }} />
                                                        <Typography variant="caption" color="text.secondary" noWrap sx={{ fontSize: "0.7rem" }}>
                                                            {batchLabel}
                                                        </Typography>
                                                    </Stack>
                                                </Box>
                                            </Stack>

                                            <Divider sx={{ mb: 1 }} />

                                            <Typography variant="subtitle1" fontWeight={800} gutterBottom sx={{ letterSpacing: "-0.015em", lineHeight: 1.2, mb: 0.5, overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical" }}>
                                                {sub.task?.title}
                                            </Typography>

                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{
                                                    display: "-webkit-box",
                                                    WebkitLineClamp: 1,
                                                    WebkitBoxOrient: "vertical",
                                                    overflow: "hidden",
                                                    lineHeight: 1.3,
                                                    mb: 1,
                                                    fontSize: "0.775rem"
                                                }}
                                            >
                                                {sub.task?.description || "Project details submitted successfully by developer."}
                                            </Typography>
                                        </CardContent>

                                        {/* Card Middle: Scaled-down interactive sandbox iframe container */}
                                        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 140 }}>
                                            {liveLink ? (
                                                <Box
                                                    sx={{
                                                        position: "relative",
                                                        overflow: "hidden",
                                                        borderTop: 1,
                                                        borderBottom: 1,
                                                        borderColor: "divider",
                                                        bgcolor: theme.palette.mode === "dark" ? "grey.950" : "grey.50",
                                                        height: 165
                                                    }}
                                                >
                                                    {/* Browser header mockup */}
                                                    <Box
                                                        className="browser-header-mockup"
                                                        sx={{
                                                            px: 1.5,
                                                            py: 0.5,
                                                            bgcolor: theme.palette.mode === "dark" ? "grey.900" : "grey.100",
                                                            borderBottom: 1,
                                                            borderColor: "divider",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 0.5,
                                                            transition: "background-color 0.2s"
                                                        }}
                                                    >
                                                        <Box sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: "error.main" }} />
                                                        <Box sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: "warning.main" }} />
                                                        <Box sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: "success.main" }} />
                                                        <Box
                                                            sx={{
                                                                flex: 1,
                                                                mx: 1.5,
                                                                py: 0.05,
                                                                bgcolor: theme.palette.mode === "dark" ? "grey.800" : "white",
                                                                borderRadius: 0.75,
                                                                display: "flex",
                                                                justifyContent: "center",
                                                                border: `1px solid ${theme.palette.divider}`
                                                            }}
                                                        >
                                                            <Typography variant="caption" sx={{ fontSize: "0.5rem", color: "text.secondary", userSelect: "none" }}>
                                                                {liveLink.replace(/^https?:\/\//, "")}
                                                            </Typography>
                                                        </Box>
                                                    </Box>

                                                    <Box
                                                        component="iframe"
                                                        src={liveLink}
                                                        title={sub.task?.title}
                                                        sx={{
                                                            width: "1280px",
                                                            height: "500px",
                                                            border: "none",
                                                            transform: "scale(0.28)",
                                                            transformOrigin: "top left",
                                                            pointerEvents: "none", // Prevent scroll hijack
                                                            bgcolor: "white"
                                                        }}
                                                    />

                                                    {/* Hover Overlay Mask */}
                                                    <Box
                                                        onClick={() => handleOpenPreview(liveLink, sub.task?.title, sub.student?.name, batchLabel)}
                                                        sx={{
                                                            position: "absolute",
                                                            inset: 0,
                                                            cursor: "pointer",
                                                            bgcolor: "rgba(0,0,0,0)",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            transition: "all 0.2s",
                                                            "&:hover": {
                                                                bgcolor: "rgba(0, 0, 0, 0.18)",
                                                                "& .preview-btn": { opacity: 1, transform: "scale(1)" }
                                                            }
                                                        }}
                                                    >
                                                        <Button
                                                            className="preview-btn"
                                                            variant="contained"
                                                            size="small"
                                                            startIcon={<Launch />}
                                                            sx={{
                                                                opacity: 0,
                                                                transform: "scale(0.85)",
                                                                transition: "all 0.2s ease",
                                                                boxShadow: 2,
                                                                bgcolor: "secondary.main",
                                                                fontWeight: 700,
                                                                textTransform: "none",
                                                                fontSize: "0.75rem",
                                                                "&:hover": { bgcolor: "secondary.dark" }
                                                            }}
                                                        >
                                                            Open in Sandbox
                                                        </Button>
                                                    </Box>
                                                </Box>
                                            ) : (
                                                <Box
                                                    sx={{
                                                        flex: 1,
                                                        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, ${alpha(theme.palette.secondary.main, 0.08)} 100%)`,
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        color: "text.secondary",
                                                        gap: 1,
                                                        borderTop: 1,
                                                        borderBottom: 1,
                                                        borderColor: "divider",
                                                        p: 2,
                                                        minHeight: 120
                                                    }}
                                                >
                                                    <GitHub sx={{ fontSize: 36, opacity: 0.4 }} />
                                                    <Typography variant="caption" fontWeight={700} sx={{ opacity: 0.7 }}>
                                                        SOURCE CODE REPOSITORY ONLY
                                                    </Typography>
                                                </Box>
                                            )}
                                        </Box>

                                        {/* Card Actions */}
                                        <CardActions sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.015), gap: 1 }}>
                                            <Button
                                                variant="outlined"
                                                startIcon={<GitHub />}
                                                disabled={!githubLink}
                                                href={githubLink || "#"}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                sx={{ borderRadius: 2, textTransform: "none", flex: 1, fontWeight: 600 }}
                                            >
                                                Code Repository
                                            </Button>
                                            {liveLink && (
                                                <Button
                                                    variant="contained"
                                                    startIcon={<Code />}
                                                    onClick={() => handleOpenPreview(liveLink, sub.task?.title, sub.student?.name, batchLabel)}
                                                    sx={{ borderRadius: 2, textTransform: "none", flex: 1.3, fontWeight: 700 }}
                                                >
                                                    Sandbox Live
                                                </Button>
                                            )}
                                        </CardActions>
                                    </Card>
                                </Grid>
                            );
                        })}
                    </Grid>
                )}
            </Container>

            {/* Interactive Responsive Sandbox Dialog */}
            <Dialog
                fullScreen
                open={previewOpen}
                onClose={() => setPreviewOpen(false)}
                PaperProps={{
                    sx: {
                        bgcolor: "background.default",
                        display: "flex",
                        flexDirection: "column"
                    }
                }}
            >
                {/* Sandbox Control Top Bar */}
                <Box
                    sx={{
                        px: 3,
                        py: 1.75,
                        bgcolor: "background.paper",
                        borderBottom: 1,
                        borderColor: "divider",
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        boxShadow: "0 2px 10px rgba(0,0,0,0.03)"
                    }}
                >
                    <Box sx={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                        <Typography variant="subtitle1" fontWeight={850} noWrap>
                            {previewProjectName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" noWrap>
                            By <strong>{previewStudentName}</strong> • Batch: {previewBatch}
                        </Typography>
                    </Box>

                    {/* Viewport & Tab actions */}
                    <Stack direction="row" spacing={2} alignItems="center">
                        <ButtonGroup size="small" variant="outlined" color="primary" sx={{ bgcolor: "background.paper" }}>
                            <Tooltip title="Mobile Viewport (375px)">
                                <Button
                                    onClick={() => setViewportSize("mobile")}
                                    variant={viewportSize === "mobile" ? "contained" : "outlined"}
                                >
                                    <PhoneIphone fontSize="small" />
                                </Button>
                            </Tooltip>
                            <Tooltip title="Tablet Viewport (768px)">
                                <Button
                                    onClick={() => setViewportSize("tablet")}
                                    variant={viewportSize === "tablet" ? "contained" : "outlined"}
                                >
                                    <TabletMac fontSize="small" />
                                </Button>
                            </Tooltip>
                            <Tooltip title="Desktop Viewport (100%)">
                                <Button
                                    onClick={() => setViewportSize("desktop")}
                                    variant={viewportSize === "desktop" ? "contained" : "outlined"}
                                >
                                    <DesktopMac fontSize="small" />
                                </Button>
                            </Tooltip>
                        </ButtonGroup>

                        <Tooltip title="Open project in new tab">
                            <IconButton
                                color="primary"
                                href={previewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="small"
                                sx={{ border: 1, borderColor: "divider", bgcolor: "background.paper" }}
                            >
                                <OpenInNew fontSize="small" />
                            </IconButton>
                        </Tooltip>

                        <IconButton
                            edge="end"
                            color="inherit"
                            onClick={() => setPreviewOpen(false)}
                            aria-label="close"
                            sx={{ border: 1, borderColor: "divider", bgcolor: "background.paper" }}
                        >
                            <Close fontSize="small" />
                        </IconButton>
                    </Stack>
                </Box>

                {/* Sandbox Frame Mockup */}
                <Box
                    sx={{
                        flex: 1,
                        bgcolor: theme.palette.mode === "dark" ? "grey.950" : "grey.100",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        p: { xs: 1, md: 3.5 },
                        overflow: "hidden",
                        position: "relative"
                    }}
                >
                    <Box
                        sx={{
                            width: getViewportWidth(),
                            height: "100%",
                            bgcolor: "background.paper",
                            borderRadius: viewportSize === "desktop" ? 0 : 4,
                            boxShadow: viewportSize === "desktop" ? "none" : "0 24px 60px rgba(0,0,0,0.18)",
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                            border: viewportSize === "desktop" ? "none" : `8px solid ${theme.palette.grey[900]}`,
                            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                            position: "relative"
                        }}
                    >
                        {/* Mock browser Address / Control Bar */}
                        {viewportSize !== "desktop" && (
                            <Box sx={{ px: 2.5, py: 1.25, bgcolor: "grey.900", display: "flex", alignItems: "center", gap: 1 }}>
                                <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "error.main" }} />
                                <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "warning.main" }} />
                                <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "success.main" }} />
                                <Box sx={{ flex: 1, mx: 3.5, py: 0.4, bgcolor: "grey.800", borderRadius: 1.5, display: "flex", justifyContent: "center", border: "1px solid rgba(255,255,255,0.05)" }}>
                                    <Typography variant="caption" sx={{ fontSize: "0.6rem", color: "grey.400", userSelect: "none" }}>
                                        {previewUrl.replace(/^https?:\/\//, "")}
                                    </Typography>
                                </Box>
                            </Box>
                        )}

                        {/* Spinner loader indicator */}
                        {iframeLoading && (
                            <Box
                                sx={{
                                    position: "absolute",
                                    inset: 0,
                                    bgcolor: "background.paper",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    zIndex: 10,
                                    gap: 2
                                }}
                            >
                                <CircularProgress size={45} />
                                <Typography variant="caption" color="text.secondary">
                                    Loading preview sandbox environment...
                                </Typography>
                            </Box>
                        )}

                        <Box
                            component="iframe"
                            src={previewUrl}
                            title={previewProjectName}
                            onLoad={() => setIframeLoading(false)}
                            sx={{
                                width: "100%",
                                flex: 1,
                                border: "none",
                                bgcolor: "white"
                            }}
                        />
                    </Box>
                </Box>
            </Dialog>
        </Box>
    );
};

export default PublicShowcase;
