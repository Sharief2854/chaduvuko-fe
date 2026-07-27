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
    LinkedIn,
    ArrowBack,
    Close,
    DesktopMac,
    TabletMac,
    PhoneIphone,
    Code,
    Launch,
    School,
    Terminal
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
        const studentName = (sub.student?.name || sub.guestStudentName || "").toLowerCase();
        const batchName = (sub.task?.batch?.name || sub.guestBatchName || "").toLowerCase();
        const query = searchQuery.toLowerCase();
        return studentName.includes(query) || batchName.includes(query);
    });

    const getLinkFromAnswers = (answers, type) => {
        if (!answers) return null;
        const linkAnswer = answers.find((ans) => {
            const val = ans.value?.toLowerCase() || "";
            const label = ans.label?.toLowerCase() || "";
            const isUrl = val.startsWith("http");
            if (type === "github") {
                return isUrl && (val.includes("github") || val.includes("gitlab") || val.includes("bitbucket") || label.includes("github"));
            } else if (type === "linkedin") {
                return isUrl && (val.includes("linkedin") || label.includes("linkedin"));
            } else if (type === "live") {
                return isUrl && (label.includes("deploy") || label.includes("vercel") || label.includes("live") || label.includes("demo") || label.includes("website") || (!val.includes("github") && !val.includes("gitlab") && !val.includes("bitbucket") && !val.includes("linkedin")));
            }
            return false;
        });
        return linkAnswer ? linkAnswer.value : null;
    };

    const getFirstLetter = (name) => {
        if (!name) return "?";
        return name.trim().charAt(0).toUpperCase();
    };

    const getAvatarColor = (name) => {
        const colors = [
            "#0056D2", "#4F46E5", "#0284C7", "#0D9488",
            "#16A34A", "#D97706", "#DC2626", "#9333EA",
            "#2563EB", "#0891B2"
        ];
        if (!name) return colors[0];
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash) % colors.length;
        return colors[index];
    };

    const handleOpenPreview = (url, studentName, batch) => {
        setPreviewUrl(url);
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
                        : "linear-gradient(135deg, #0043A4 0%, #0056D2 50%, #1E40AF 100%)",
                    color: "white",
                    pt: { xs: 6, sm: 8 },
                    pb: { xs: 8, sm: 10 },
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
                        background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 70%)",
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
                        background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 70%)",
                        pointerEvents: "none"
                    }}
                />

                <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
                    {/* Back Button */}
                    <Button
                        onClick={() => navigate("/")}
                        startIcon={<ArrowBack />}
                        size="small"
                        sx={{
                            color: "white",
                            borderColor: "rgba(255,255,255,0.35)",
                            border: 1,
                            borderRadius: 1.5,
                            px: 2,
                            py: 0.5,
                            mb: 3,
                            fontSize: "0.8rem",
                            textTransform: "none",
                            "&:hover": { bgcolor: "rgba(255,255,255,0.15)", borderColor: "white" }
                        }}
                    >
                        Back to Portal
                    </Button>

                    <Typography variant="h4" fontWeight={900} sx={{ letterSpacing: "-0.03em", mb: 1.5, lineHeight: 1.15 }}>
                        Student Showcase Portfolio
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9, fontWeight: 400, mb: 3.5, maxWidth: 560, mx: "auto", fontSize: "0.95rem" }}>
                        Discover live web applications and software projects engineered by our students.
                    </Typography>

                    {/* Search Field */}
                    <Paper
                        elevation={4}
                        sx={{
                            p: 0.5,
                            borderRadius: 2.5,
                            display: "flex",
                            alignItems: "center",
                            maxWidth: 500,
                            mx: "auto",
                            border: "1px solid rgba(255,255,255,0.2)"
                        }}
                    >
                        <TextField
                            fullWidth
                            placeholder="Search by student name or batch..."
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
                            sx={{ py: 0.5, px: 1, fontSize: "0.9rem" }}
                        />
                    </Paper>
                </Container>
            </Box>

            {/* Showcase Grid */}
            <Container maxWidth="lg" sx={{ mt: -4, position: "relative", zIndex: 2 }}>
                {error && (
                    <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>
                        {error}
                    </Alert>
                )}

                {loading ? (
                    <Box display="flex" justifyContent="center" py={12} flexDirection="column" alignItems="center" gap={2}>
                        <CircularProgress size={45} thickness={4} />
                        <Typography variant="body2" color="text.secondary" fontWeight={500}>
                            Loading student project showcase...
                        </Typography>
                    </Box>
                ) : filteredSubmissions.length === 0 ? (
                    <Paper sx={{ p: 8, textAlign: "center", color: "text.secondary", borderRadius: 3, boxShadow: 1 }}>
                        <Close sx={{ fontSize: 40, opacity: 0.2, mb: 1.5 }} />
                        <Typography variant="h6" fontWeight={700}>No showcase projects found</Typography>
                        <Typography variant="body2" sx={{ mt: 0.5 }}>Try adjusting your search criteria.</Typography>
                    </Paper>
                ) : (
                    <Grid container spacing={3.5}>
                        {filteredSubmissions.map((sub) => {
                            const githubLink = getLinkFromAnswers(sub.answers, "github");
                            const linkedinLink = getLinkFromAnswers(sub.answers, "linkedin");
                            const liveLink = getLinkFromAnswers(sub.answers, "live");
                            const studentName = sub.student?.name || sub.guestStudentName || "Student";
                            const batchLabel = sub.task?.batch ? `${sub.task.batch.name} (${sub.task.batch.code})` : (sub.guestBatchName || "Graduates");

                            return (
                                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={sub._id}>
                                    <Card
                                        sx={{
                                            borderRadius: 3.5,
                                            height: "100%",
                                            display: "flex",
                                            flexDirection: "column",
                                            position: "relative",
                                            zIndex: 1,
                                            transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, border-color 0.35s ease",
                                            border: `1px solid ${alpha(theme.palette.divider, 0.85)}`,
                                            boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                                            overflow: "hidden",
                                            "&:hover": {
                                                zIndex: 10,
                                                transform: "scale(1.04) translateY(-6px)",
                                                boxShadow: theme.palette.mode === "dark"
                                                    ? "0 22px 48px rgba(0,0,0,0.65)"
                                                    : "0 22px 48px rgba(0,86,210,0.18)",
                                                borderColor: theme.palette.primary.main,
                                                "& .browser-bar": {
                                                    bgcolor: theme.palette.mode === "dark" ? "grey.800" : "grey.200"
                                                }
                                            }
                                        }}
                                    >
                                        {/* Header: Student Initials Avatar & Batch */}
                                        <CardContent sx={{ p: 2, pb: 1.5, flex: "none" }}>
                                            <Stack direction="row" spacing={1.5} alignItems="center">
                                                <Avatar
                                                    sx={{
                                                        bgcolor: getAvatarColor(studentName),
                                                        fontWeight: 800,
                                                        fontSize: "1rem",
                                                        width: 42,
                                                        height: 42,
                                                        boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                                                        border: "2px solid #fff"
                                                    }}
                                                >
                                                    {getFirstLetter(studentName)}
                                                </Avatar>
                                                <Box sx={{ minWidth: 0, flex: 1 }}>
                                                    <Typography variant="subtitle1" fontWeight={800} noWrap sx={{ fontSize: "0.95rem", color: "text.primary", lineHeight: 1.2 }}>
                                                        {studentName}
                                                    </Typography>
                                                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 0.3 }}>
                                                        <School sx={{ fontSize: 13, color: "primary.main" }} />
                                                        <Typography variant="caption" color="text.secondary" fontWeight={600} noWrap sx={{ fontSize: "0.75rem" }}>
                                                            {batchLabel}
                                                        </Typography>
                                                    </Stack>
                                                </Box>
                                            </Stack>
                                        </CardContent>

                                        {/* Middle Output: Scaled Sandbox Iframe or Repository Preview */}
                                        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 160 }}>
                                            {liveLink ? (
                                                <Box
                                                    sx={{
                                                        position: "relative",
                                                        overflow: "hidden",
                                                        borderTop: 1,
                                                        borderBottom: 1,
                                                        borderColor: "divider",
                                                        bgcolor: theme.palette.mode === "dark" ? "grey.950" : "grey.50",
                                                        height: 180
                                                    }}
                                                >
                                                    {/* Browser Header Bar */}
                                                    <Box
                                                        className="browser-bar"
                                                        sx={{
                                                            px: 1.5,
                                                            py: 0.6,
                                                            bgcolor: theme.palette.mode === "dark" ? "grey.900" : "grey.100",
                                                            borderBottom: 1,
                                                            borderColor: "divider",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 0.6,
                                                            transition: "background-color 0.2s"
                                                        }}
                                                    >
                                                        <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#FF5F56" }} />
                                                        <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#FFBD2E" }} />
                                                        <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#27C93F" }} />
                                                        <Box
                                                            sx={{
                                                                flex: 1,
                                                                mx: 1.5,
                                                                py: 0.2,
                                                                bgcolor: theme.palette.mode === "dark" ? "grey.800" : "white",
                                                                borderRadius: 1,
                                                                display: "flex",
                                                                justifyContent: "center",
                                                                border: `1px solid ${theme.palette.divider}`
                                                            }}
                                                        >
                                                            <Typography variant="caption" sx={{ fontSize: "0.6rem", color: "text.secondary", userSelect: "none", fontWeight: 500 }}>
                                                                {liveLink.replace(/^https?:\/\//, "")}
                                                            </Typography>
                                                        </Box>
                                                    </Box>

                                                    <Box
                                                        component="iframe"
                                                        src={liveLink}
                                                        title={`Project Output by ${studentName}`}
                                                        sx={{
                                                            width: "1280px",
                                                            height: "550px",
                                                            border: "none",
                                                            transform: "scale(0.29)",
                                                            transformOrigin: "top left",
                                                            pointerEvents: "none",
                                                            bgcolor: "white"
                                                        }}
                                                    />

                                                    {/* Hover Overlay Mask */}
                                                    <Box
                                                        onClick={() => handleOpenPreview(liveLink, studentName, batchLabel)}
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
                                                                bgcolor: "rgba(0, 0, 0, 0.22)",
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
                                                                boxShadow: 3,
                                                                bgcolor: "#0056D2",
                                                                fontWeight: 700,
                                                                textTransform: "none",
                                                                fontSize: "0.75rem",
                                                                px: 2,
                                                                borderRadius: 1.5,
                                                                "&:hover": { bgcolor: "#0043A4" }
                                                            }}
                                                        >
                                                            Open Full Sandbox
                                                        </Button>
                                                    </Box>
                                                </Box>
                                            ) : (
                                                <Box
                                                    sx={{
                                                        flex: 1,
                                                        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.primary.main, 0.12)} 100%)`,
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        color: "text.secondary",
                                                        gap: 1,
                                                        borderTop: 1,
                                                        borderBottom: 1,
                                                        borderColor: "divider",
                                                        p: 3,
                                                        minHeight: 160
                                                    }}
                                                >
                                                    <Terminal sx={{ fontSize: 38, opacity: 0.5, color: "primary.main" }} />
                                                    <Typography variant="caption" fontWeight={700} sx={{ opacity: 0.8, letterSpacing: "0.05em" }}>
                                                        SOURCE CODE REPOSITORY
                                                    </Typography>
                                                </Box>
                                            )}
                                        </Box>

                                        {/* Card Action Buttons */}
                                        <CardActions sx={{ p: 1.75, bgcolor: alpha(theme.palette.primary.main, 0.015), gap: 1 }}>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                startIcon={<GitHub />}
                                                disabled={!githubLink}
                                                href={githubLink || "#"}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                sx={{ borderRadius: 1.5, textTransform: "none", flex: 1, fontWeight: 600, fontSize: "0.75rem" }}
                                            >
                                                Repo
                                            </Button>

                                            {linkedinLink && (
                                                <IconButton
                                                    size="small"
                                                    color="primary"
                                                    component="a"
                                                    href={linkedinLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 1.5 }}
                                                >
                                                    <LinkedIn fontSize="small" />
                                                </IconButton>
                                            )}

                                            {liveLink && (
                                                <Button
                                                    variant="contained"
                                                    size="small"
                                                    startIcon={<Code />}
                                                    onClick={() => handleOpenPreview(liveLink, studentName, batchLabel)}
                                                    sx={{ borderRadius: 1.5, textTransform: "none", flex: 1.2, fontWeight: 700, fontSize: "0.75rem" }}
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
                        py: 1.5,
                        bgcolor: "background.paper",
                        borderBottom: 1,
                        borderColor: "divider",
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
                    }}
                >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar
                            sx={{
                                bgcolor: getAvatarColor(previewStudentName),
                                fontWeight: 800,
                                fontSize: "0.9rem",
                                width: 34,
                                height: 34
                            }}
                        >
                            {getFirstLetter(previewStudentName)}
                        </Avatar>
                        <Box sx={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                            <Typography variant="subtitle1" fontWeight={800} noWrap sx={{ fontSize: "0.95rem" }}>
                                {previewStudentName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" noWrap sx={{ fontSize: "0.75rem" }}>
                                Batch: <strong>{previewBatch}</strong>
                            </Typography>
                        </Box>
                    </Stack>

                    {/* Viewport & Actions */}
                    <Stack direction="row" spacing={1.5} alignItems="center">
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

                        <Tooltip title="Open project in new browser tab">
                            <IconButton
                                color="primary"
                                href={previewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="small"
                                sx={{ border: 1, borderColor: "divider", bgcolor: "background.paper" }}
                            >
                                <Launch fontSize="small" />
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

                {/* Sandbox Frame Container */}
                <Box
                    sx={{
                        flex: 1,
                        bgcolor: theme.palette.mode === "dark" ? "grey.950" : "grey.100",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        p: { xs: 1, md: 3 },
                        overflow: "hidden",
                        position: "relative"
                    }}
                >
                    <Box
                        sx={{
                            width: getViewportWidth(),
                            height: "100%",
                            bgcolor: "background.paper",
                            borderRadius: viewportSize === "desktop" ? 0 : 3,
                            boxShadow: viewportSize === "desktop" ? "none" : "0 20px 50px rgba(0,0,0,0.2)",
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                            border: viewportSize === "desktop" ? "none" : `8px solid ${theme.palette.grey[900]}`,
                            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                            position: "relative"
                        }}
                    >
                        {/* Mock browser Header */}
                        {viewportSize !== "desktop" && (
                            <Box sx={{ px: 2, py: 1, bgcolor: "grey.900", display: "flex", alignItems: "center", gap: 1 }}>
                                <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "#FF5F56" }} />
                                <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "#FFBD2E" }} />
                                <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "#27C93F" }} />
                                <Box sx={{ flex: 1, mx: 3, py: 0.3, bgcolor: "grey.800", borderRadius: 1, display: "flex", justifyContent: "center", border: "1px solid rgba(255,255,255,0.05)" }}>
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
                                <CircularProgress size={40} thickness={4} />
                                <Typography variant="caption" color="text.secondary" fontWeight={500}>
                                    Loading live preview output...
                                </Typography>
                            </Box>
                        )}

                        <Box
                            component="iframe"
                            src={previewUrl}
                            title={`Project Sandbox Output by ${previewStudentName}`}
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
