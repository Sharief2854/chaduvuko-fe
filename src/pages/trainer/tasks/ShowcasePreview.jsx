import React, { useEffect, useState } from "react";
import {
    Box,
    Grid,
    Card,
    CardContent,
    CardActions,
    Stack,
    Avatar,
    Typography,
    Divider,
    Button,
    ButtonGroup,
    IconButton,
    Tooltip,
    Dialog,
    CircularProgress,
    alpha,
    useTheme,
    Chip
} from "@mui/material";
import {
    Visibility,
    GitHub,
    LinkedIn,
    Launch,
    PhoneIphone,
    TabletMac,
    DesktopMac,
    OpenInNew,
    Close,
    School
} from "@mui/icons-material";
import API from "../../../api/API";

const ShowcasePreview = ({ submissions, onRefresh, successMessage, errorMessage, setSuccessMessage, setErrorMessage }) => {
    const theme = useTheme();

    // Dialog state for sandbox previews
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewUrl, setPreviewUrl] = useState("");
    const [previewProjectName, setPreviewProjectName] = useState("");
    const [previewStudentName, setPreviewStudentName] = useState("");
    const [previewBatch, setPreviewBatch] = useState("");
    const [viewportSize, setViewportSize] = useState("desktop");
    const [iframeLoading, setIframeLoading] = useState(true);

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

    const [filterTab, setFilterTab] = useState("all");
    const [localSubmissions, setLocalSubmissions] = useState(submissions);

    useEffect(() => {
        setLocalSubmissions(submissions);
    }, [submissions]);

    const handleToggleShowcaseApproval = async (id, isApproved) => {
        // Optimistically update local state for instant UI response without reload
        setLocalSubmissions(prev => prev.map(s => s._id === id ? { ...s, isApproved } : s));

        try {
            await API.put(`/trainer/tasks/submissions/${id}/approve`, { isApproved });
            if (setSuccessMessage) setSuccessMessage("Showcase approval status updated!");
            if (onRefresh) onRefresh();
        } catch (err) {
            // Revert state on error
            setLocalSubmissions(prev => prev.map(s => s._id === id ? { ...s, isApproved: !isApproved } : s));
            if (setErrorMessage) setErrorMessage(err.response?.data?.message || "Failed to update showcase approval status.");
        }
    };

    const filteredSubmissions = localSubmissions.filter(s => {
        if (filterTab === "approved") return s.isApproved;
        if (filterTab === "pending") return !s.isApproved;
        return true;
    });

    const approvedCount = localSubmissions.filter(s => s.isApproved).length;
    const pendingCount = localSubmissions.filter(s => !s.isApproved).length;

    return (
        <Box>
            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} gap={2} mb={2.5}>
                <Typography variant="subtitle1" fontWeight={700}>
                    Showcase Preview & Approval Management
                </Typography>
                <ButtonGroup size="small" variant="outlined">
                    <Button
                        variant={filterTab === "all" ? "contained" : "outlined"}
                        onClick={() => setFilterTab("all")}
                    >
                        All ({submissions.length})
                    </Button>
                    <Button
                        variant={filterTab === "pending" ? "contained" : "outlined"}
                        color="warning"
                        onClick={() => setFilterTab("pending")}
                    >
                        Pending ({pendingCount})
                    </Button>
                    <Button
                        variant={filterTab === "approved" ? "contained" : "outlined"}
                        color="success"
                        onClick={() => setFilterTab("approved")}
                    >
                        Approved ({approvedCount})
                    </Button>
                </ButtonGroup>
            </Stack>

            {filteredSubmissions.length === 0 ? (
                <Card sx={{ p: 5, textAlign: "center", color: "text.secondary", borderRadius: 3, boxShadow: "none", border: `1px solid ${theme.palette.divider}` }}>
                    <Visibility sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                    <Typography>No student submissions found matching the selected filter ({filterTab}).</Typography>
                </Card>
            ) : (
                <Grid container spacing={3}>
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
                                        boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
                                        overflow: "hidden",
                                        "&:hover": {
                                            zIndex: 10,
                                            transform: "scale(1.03) translateY(-4px)",
                                            boxShadow: theme.palette.mode === "dark"
                                                ? "0 20px 45px rgba(0,0,0,0.6)"
                                                : "0 20px 40px rgba(0,86,210,0.15)",
                                            borderColor: theme.palette.primary.main
                                        }
                                    }}
                                >
                                    <CardContent sx={{ p: 2, pb: 1, flex: "none" }}>
                                        <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                                            <Avatar
                                                src={sub.student?.avatar ? `${API.defaults.baseURL.replace(/\/api$/, "")}${sub.student.avatar}` : undefined}
                                                sx={{
                                                    bgcolor: theme.palette.primary.main,
                                                    fontWeight: 700,
                                                    width: 32,
                                                    height: 32
                                                }}
                                            >
                                                {getInitials(studentName)}
                                            </Avatar>
                                            <Box sx={{ minWidth: 0, flex: 1 }}>
                                                <Typography variant="subtitle2" fontWeight={850} noWrap sx={{ fontSize: "0.825rem" }}>
                                                    {studentName}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary" noWrap sx={{ display: "block", fontSize: "0.7rem" }}>
                                                    Batch: {batchLabel}
                                                </Typography>
                                            </Box>
                                            <Chip
                                                label={sub.isApproved ? "Approved" : "Pending"}
                                                color={sub.isApproved ? "success" : "warning"}
                                                size="small"
                                                sx={{ fontSize: "0.65rem", fontWeight: 700, height: 20 }}
                                            />
                                        </Stack>

                                        <Divider sx={{ mb: 1 }} />

                                        <Typography variant="subtitle1" fontWeight={800} gutterBottom sx={{ mb: 0.5, overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical" }} noWrap>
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
                                            {sub.task?.description || "Project details submitted successfully."}
                                        </Typography>
                                    </CardContent>

                                    <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                                        {liveLink ? (
                                            <Box
                                                sx={{
                                                    // flex: 1,
                                                    position: "relative",
                                                    overflow: "hidden",
                                                    borderTop: 1,
                                                    borderBottom: 1,
                                                    borderColor: "divider",
                                                    bgcolor: "grey.50",
                                                    height: 205
                                                }}
                                            >
                                                {/* Mock Browser Header */}
                                                <Box
                                                    sx={{
                                                        px: 1.5,
                                                        py: 0.5,
                                                        bgcolor: "grey.100",
                                                        borderBottom: 1,
                                                        borderColor: "divider",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 0.5
                                                    }}
                                                >
                                                    <Box sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: "error.main" }} />
                                                    <Box sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: "warning.main" }} />
                                                    <Box sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: "success.main" }} />
                                                    <Box
                                                        sx={{
                                                            flex: 1,
                                                            mx: 2,
                                                            py: 0.1,
                                                            bgcolor: "white",
                                                            borderRadius: 0.75,
                                                            display: "flex",
                                                            justifyContent: "center",
                                                            border: `1px solid ${theme.palette.divider}`
                                                        }}
                                                    >
                                                        <Typography variant="caption" sx={{ fontSize: "0.55rem", color: "text.secondary", userSelect: "none" }}>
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
                                                        height: "560px",
                                                        border: "none",
                                                        transform: "scale(0.28)",
                                                        transformOrigin: "top left",
                                                        pointerEvents: "none",
                                                        bgcolor: "white"
                                                    }}
                                                />

                                                {/* Hover Mask */}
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
                                                            bgcolor: "rgba(0,0,0,0.18)",
                                                            "& .preview-overlay-btn": { opacity: 1, transform: "scale(1)" }
                                                        }
                                                    }}
                                                >
                                                    <Button
                                                        className="preview-overlay-btn"
                                                        variant="contained"
                                                        size="small"
                                                        startIcon={<Launch />}
                                                        sx={{
                                                            opacity: 0,
                                                            transform: "scale(0.9)",
                                                            transition: "all 0.2s ease",
                                                            boxShadow: 2,
                                                            bgcolor: "secondary.main",
                                                            fontSize: "0.75rem",
                                                            textTransform: "none"
                                                        }}
                                                    >
                                                        Open Sandbox
                                                    </Button>
                                                </Box>
                                            </Box>
                                        ) : (
                                            <Box
                                                sx={{
                                                    flex: 1,
                                                    bgcolor: alpha(theme.palette.primary.main, 0.04),
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    color: "text.secondary",
                                                    borderTop: 1,
                                                    borderBottom: 1,
                                                    borderColor: "divider",
                                                    gap: 1,
                                                    p: 2,
                                                    minHeight: 120
                                                }}
                                            >
                                                <GitHub sx={{ fontSize: 28, opacity: 0.4 }} />
                                                <Typography variant="caption" fontWeight={700} sx={{ fontSize: "0.65rem" }}>
                                                    REPOSITORY ONLY
                                                </Typography>
                                            </Box>
                                        )}
                                    </Box>

                                    <CardActions sx={{ p: 1.5, gap: 1, bgcolor: alpha(theme.palette.primary.main, 0.01) }}>
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            startIcon={<GitHub />}
                                            disabled={!githubLink}
                                            href={githubLink || "#"}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            sx={{ borderRadius: 1.5, textTransform: "none", flex: 1, fontSize: "0.75rem" }}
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
                                        {sub.isApproved ? (
                                            <Button
                                                variant="contained"
                                                size="small"
                                                color="error"
                                                onClick={() => handleToggleShowcaseApproval(sub._id, false)}
                                                sx={{ borderRadius: 1.5, textTransform: "none", flex: 1, fontSize: "0.75rem" }}
                                            >
                                                Unapprove
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="contained"
                                                size="small"
                                                color="success"
                                                onClick={() => handleToggleShowcaseApproval(sub._id, true)}
                                                sx={{ borderRadius: 1.5, textTransform: "none", flex: 1, fontSize: "0.75rem" }}
                                            >
                                                Approve for Showcase
                                            </Button>
                                        )}
                                    </CardActions>
                                </Card>
                            </Grid>
                        );
                    })}
                </Grid>
            )}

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

export default ShowcasePreview;
