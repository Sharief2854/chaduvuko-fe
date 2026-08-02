import React, { useState, useEffect } from "react";
import {
    Box, Paper, Typography, TextField, Button, Stack, IconButton,
    Chip, Alert, Tabs, Tab, useTheme, alpha, CircularProgress,
    Grid, Divider, Switch, Card, CardContent, Tooltip, Dialog,
    DialogTitle, DialogContent, DialogContentText, DialogActions,
    FormControlLabel
} from "@mui/material";
import {
    ArrowBack, Save, Code, Description, Lightbulb, Download,
    Add, Delete, Edit, Link as LinkIcon, CloudDownload,
    CheckCircle, Cancel, VideoLibrary, Quiz, MenuBook, Visibility,
    School, Settings, AutoAwesome, Help, Timer, AssignmentTurnedIn,
    Warning, VideoCall, Article
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useSnackbar } from "../../context/SnackbarContext";
import API from "../../api/API";
import TopicNotesViewer from "../student/courses/TopicNotesViewer";

export default function TopicDetailsHub() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { courseId, topicId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { showSnackbar } = useSnackbar();

    // Determine active tab from URL sub-path
    const pathSegments = location.pathname.split("/").filter(Boolean);
    const lastSegment = pathSegments[pathSegments.length - 1];

    let initialTab = 0;
    if (lastSegment === "notes") initialTab = 1;
    else if (lastSegment === "quizzes") initialTab = 2;

    const [mainTab, setMainTab] = useState(initialTab);
    const [topic, setTopic] = useState(null);
    const [quizzes, setQuizzes] = useState([]);
    const [quizzesLoading, setQuizzesLoading] = useState(false);

    // Sync state with URL change
    useEffect(() => {
        if (lastSegment === "notes") setMainTab(1);
        else if (lastSegment === "quizzes") setMainTab(2);
        else setMainTab(0);
    }, [lastSegment]);

    const handleTabChange = (e, val) => {
        setMainTab(val);
        const subPaths = ["overview", "notes", "quizzes"];
        navigate(`/trainer/dashboard/courses/topic/${courseId}/${topicId}/hub/${subPaths[val]}`, { replace: true });
    };

    // Topic Basic Settings State
    const [formData, setFormData] = useState({
        topicName: "",
        description: "",
        videoUrl: "",
        order: "",
        isPublished: false
    });

    // Notes State
    const [notesTab, setNotesTab] = useState(0);
    const [notesContent, setNotesContent] = useState("");
    const [googleDocsUrl, setGoogleDocsUrl] = useState("");
    const [codeExamples, setCodeExamples] = useState([]);
    const [showPreview, setShowPreview] = useState(false);

    // Unsaved Changes Tracking State
    const [initialSnapshot, setInitialSnapshot] = useState(null);
    const [unsavedDialogOpen, setUnsavedDialogOpen] = useState(false);
    const [pendingTargetUrl, setPendingTargetUrl] = useState(null);

    // Quiz Management State (Inline inside Tab 3)
    const [quizViewMode, setQuizViewMode] = useState("list"); // "list" | "form"
    const [quizSaving, setQuizSaving] = useState(false);
    const [quizFormData, setQuizFormData] = useState({
        id: null,
        title: "",
        description: "",
        passingMarks: 70,
        totalMarks: 100,
        timeLimit: 15,
        isMandatory: true
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [importing, setImporting] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    // Calculate current snapshot to check for unsaved changes
    const currentSnapshot = JSON.stringify({
        formData,
        notesContent,
        googleDocsUrl,
        codeExamples
    });

    const isDirty = initialSnapshot !== null && currentSnapshot !== initialSnapshot;

    // Prompt user on browser unload / close tab if changes exist
    useEffect(() => {
        const handleBeforeUnload = (e) => {
            if (isDirty) {
                e.preventDefault();
                e.returnValue = "You have unsaved changes in this topic. Are you sure you want to leave?";
            }
        };
        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }, [isDirty]);

    // Intercept browser back/forward buttons when topic form is dirty
    useEffect(() => {
        if (!isDirty) return;

        window.history.pushState({ dirtyGuard: true }, "", window.location.href);

        const handlePopState = () => {
            if (isDirty) {
                window.history.pushState({ dirtyGuard: true }, "", window.location.href);
                setPendingTargetUrl(`/trainer/dashboard/courses/topic/${courseId}`);
                setUnsavedDialogOpen(true);
            }
        };

        window.addEventListener("popstate", handlePopState);
        return () => {
            window.removeEventListener("popstate", handlePopState);
        };
    }, [isDirty, courseId]);

    // Fetch Topic Details
    const fetchTopicData = async () => {
        try {
            setLoading(true);
            const res = await API.get(`/trainer/topics/${topicId}`);
            if (res.data && res.data.topic) {
                const t = res.data.topic;
                setTopic(t);
                const loadedForm = {
                    topicName: t.topicName || "",
                    description: t.description || "",
                    videoUrl: t.videoUrl || "",
                    order: t.order || 1,
                    isPublished: t.isPublished || false
                };
                const loadedNotes = t.notesContent || "";
                const loadedDocs = t.googleDocsUrl || "";
                const loadedCodes = t.codeExamples || [];

                setFormData(loadedForm);
                setNotesContent(loadedNotes);
                setGoogleDocsUrl(loadedDocs);
                setCodeExamples(loadedCodes);

                // Set initial baseline snapshot
                setInitialSnapshot(JSON.stringify({
                    formData: loadedForm,
                    notesContent: loadedNotes,
                    googleDocsUrl: loadedDocs,
                    codeExamples: loadedCodes
                }));
            }
        } catch (err) {
            showSnackbar(err.response?.data?.message || "Failed to load topic details.", "error");
        } finally {
            setLoading(false);
        }
    };

    // Fetch Topic Quizzes
    const fetchQuizzes = async () => {
        try {
            setQuizzesLoading(true);
            const res = await API.get(`/trainer/topics/quiz/topic/${topicId}`);
            if (res.data && res.data.quizzes) {
                setQuizzes(res.data.quizzes);
            }
        } catch (err) {
            console.log("No quizzes or fetch error", err);
        } finally {
            setQuizzesLoading(false);
        }
    };

    useEffect(() => {
        if (topicId) {
            fetchTopicData();
            fetchQuizzes();
        }
    }, [topicId]);

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleInsertTemplate = (type) => {
        let template = "";
        if (type === "heading") {
            template = "\n## New Section Heading\n";
        } else if (type === "tip") {
            template = "\n> Tip: Highlight important takeaways or best practice notes for students.\n";
        } else if (type === "code") {
            template = '\n```html\n<div class="box">\n  <h1>Hello World!</h1>\n  <button onclick="alert(\'Clicked!\')">Click Me</button>\n</div>\n```\n';
        }
        setNotesContent((prev) => prev + template);
        showSnackbar(`Inserted ${type} template`, "info");
    };

    // Auto-Import & Extract Notes Data from Google Docs export URL
    const handleImportFromGoogleDocs = async () => {
        if (!googleDocsUrl) {
            showSnackbar("Please enter a valid Google Docs URL first.", "error");
            return;
        }
        const match = googleDocsUrl.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
        if (!match || !match[1]) {
            showSnackbar("Invalid Google Docs URL format. Ensure it contains /document/d/YOUR_DOC_ID/", "error");
            return;
        }
        const docId = match[1];
        setImporting(true);

        try {
            const exportUrl = `https://docs.google.com/document/d/${docId}/export?format=txt`;
            const res = await fetch(exportUrl);
            if (!res.ok) {
                throw new Error("Unable to fetch document text. Ensure Google Doc sharing is set to 'Anyone with the link can view'.");
            }
            const text = await res.text();
            if (!text || text.trim().length === 0) {
                throw new Error("Extracted Google Doc content was empty.");
            }
            setNotesContent(text);
            showSnackbar("Successfully imported notes content from Google Docs! ⚡", "success");
            setNotesTab(0);
        } catch (err) {
            showSnackbar(err.message || "Failed to import from Google Docs.", "error");
        } finally {
            setImporting(false);
        }
    };

    // Download Trainer Format Template
    const handleDownloadFormatTemplate = () => {
        const templateText = `# Course Topic Title & Overview

Write a clean introduction to the topic here. Explain main concepts clearly for students.

## 1. Key Concept Heading

> Tip: Highlight important takeaways or exam notes for students here.

- Bullet Point 1: Explain key concept or syntax detail.
- Bullet Point 2: Provide examples or architectural highlights.

\`\`\`python
# Python Code Example for OneCompiler
def calculate_benchmark(score):
    if score >= 70:
        return "Passed Benchmark 🏆"
    return "Keep Learning ⚡"

print(calculate_benchmark(85))
\`\`\`
`;
        const blob = new Blob([templateText], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Topic_Notes_Format_Template.md`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showSnackbar("Downloaded Trainer Markdown Format Template (.md)", "success");
    };

    const handleAddCodeExample = () => {
        setCodeExamples((prev) => [
            ...prev,
            {
                title: "Try It Yourself Example",
                language: "html",
                code: '<h1>Interactive HTML Example</h1>\n<p>Edit this code and click Run!</p>',
                description: "Student live playground code snippet."
            }
        ]);
        showSnackbar("Added new interactive code snippet!", "success");
    };

    const handleRemoveCodeExample = (index) => {
        setCodeExamples((prev) => prev.filter((_, i) => i !== index));
        showSnackbar("Removed snippet", "info");
    };

    const handleCodeExampleChange = (index, field, value) => {
        setCodeExamples((prev) => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: value };
            return updated;
        });
    };

    // Save Topic Details
    const handleSaveTopic = async () => {
        try {
            setSaving(true);

            await API.put(`/trainer/topics/${topicId}`, {
                ...formData,
                order: Number(formData.order),
                notesContent,
                googleDocsUrl,
                codeExamples
            });

            setInitialSnapshot(JSON.stringify({
                formData,
                notesContent,
                googleDocsUrl,
                codeExamples
            }));

            showSnackbar("Topic details & course notes saved successfully! 🎉", "success");
            fetchTopicData();
            return true;
        } catch (err) {
            showSnackbar(err.response?.data?.message || "Failed to save topic details", "error");
            return false;
        } finally {
            setSaving(false);
        }
    };

    // Navigation Guard Back Button Handler
    const handleBackClick = () => {
        const target = `/trainer/dashboard/courses/topic/${courseId}`;
        if (isDirty) {
            setPendingTargetUrl(target);
            setUnsavedDialogOpen(true);
        } else {
            navigate(target);
        }
    };

    // Confirm Save & Leave
    const handleSaveAndLeave = async () => {
        const success = await handleSaveTopic();
        if (success) {
            setInitialSnapshot(null);
            setUnsavedDialogOpen(false);
            navigate(pendingTargetUrl || `/trainer/dashboard/courses/topic/${courseId}`, { replace: true });
        }
    };

    // Confirm Discard & Leave
    const handleDiscardAndLeave = () => {
        setInitialSnapshot(null);
        setUnsavedDialogOpen(false);
        navigate(pendingTargetUrl || `/trainer/dashboard/courses/topic/${courseId}`, { replace: true });
    };

    const handlePublishToggle = async () => {
        try {
            setSaving(true);
            const newPublishState = !formData.isPublished;
            await API.put(`/trainer/topics/${topicId}`, {
                isPublished: newPublishState
            });
            setFormData((prev) => ({ ...prev, isPublished: newPublishState }));
            showSnackbar(`Topic ${newPublishState ? "Published to Students!" : "Moved to Draft"}`, "success");
        } catch (err) {
            showSnackbar("Failed to change topic publish status", "error");
        } finally {
            setSaving(false);
        }
    };

    // Delete Topic Handler
    const handleDeleteTopic = async () => {
        try {
            setSaving(true);
            await API.delete(`/trainer/topics/${topicId}`);
            showSnackbar("Topic deleted successfully!", "success");
            setDeleteDialogOpen(false);
            navigate(`/trainer/dashboard/courses/topic/${courseId}`);
        } catch (err) {
            showSnackbar(err.response?.data?.message || "Failed to delete topic", "error");
        } finally {
            setSaving(false);
        }
    };

    // Inline Quiz Handlers
    const handleOpenAddQuiz = () => {
        setQuizFormData({
            id: null,
            title: "",
            description: "",
            passingMarks: 70,
            totalMarks: 100,
            timeLimit: 15,
            isMandatory: true
        });
        setQuizViewMode("form");
    };

    const handleOpenEditQuiz = (q) => {
        setQuizFormData({
            id: q._id,
            title: q.title,
            description: q.description || "",
            passingMarks: q.passingMarks || 70,
            totalMarks: q.totalMarks || 100,
            timeLimit: q.timeLimit || q.duration || 15,
            isMandatory: q.isMandatory !== false
        });
        setQuizViewMode("form");
    };

    const handleSaveQuiz = async (e) => {
        e.preventDefault();
        if (!quizFormData.title.trim()) {
            showSnackbar("Quiz title is required", "error");
            return;
        }

        try {
            setQuizSaving(true);
            if (quizFormData.id) {
                await API.put(`/trainer/topics/quiz/${quizFormData.id}`, quizFormData);
                showSnackbar("Quiz settings updated successfully!", "success");
            } else {
                await API.post(`/trainer/topics/quiz`, {
                    ...quizFormData,
                    topic: topicId,
                    order: quizzes.length + 1
                });
                showSnackbar("New quiz created successfully! 🎉", "success");
            }

            setQuizViewMode("list");
            fetchQuizzes();
        } catch (err) {
            showSnackbar(err.response?.data?.message || "Failed to save quiz", "error");
        } finally {
            setQuizSaving(false);
        }
    };

    const handleDeleteQuiz = async (quizId) => {
        if (!window.confirm("Are you sure you want to delete this quiz?")) return;
        try {
            await API.delete(`/trainer/topics/quiz/${quizId}`);
            showSnackbar("Quiz deleted successfully!", "success");
            fetchQuizzes();
        } catch (err) {
            showSnackbar("Failed to delete quiz.", "error");
        }
    };

    if (loading) {
        return (
            <Box sx={{ p: 4, display: "flex", justifyContent: "center", alignItems: "center", minHeight: 450 }}>
                <CircularProgress />
            </Box>
        );
    }

    const previewTopic = {
        ...(topic || {}),
        ...formData,
        notesContent,
        googleDocsUrl,
        codeExamples
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1450, margin: "0 auto" }}>
            
            {/* Top Navigation & Action Header */}
            <Paper elevation={0} sx={{
                p: { xs: 2.5, md: 3.5 },
                borderRadius: 4,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                mb: 3,
                boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
            }}>
                <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <IconButton
                            onClick={handleBackClick}
                            sx={{ bgcolor: isDark ? "rgba(255,255,255,0.05)" : "#F1F5F9" }}
                        >
                            <ArrowBack />
                        </IconButton>

                        <Box>
                            <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                                <Chip label={`Lesson #${formData.order}`} color="primary" size="small" sx={{ fontWeight: 800 }} />
                                <Chip
                                    label={formData.isPublished ? "PUBLISHED" : "DRAFT"}
                                    color={formData.isPublished ? "success" : "default"}
                                    size="small"
                                    sx={{ fontWeight: 800 }}
                                />
                                {isDirty && (
                                    <Chip label="Unsaved Changes *" color="warning" size="small" sx={{ fontWeight: 800 }} />
                                )}
                            </Stack>
                            <Typography variant="h4" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                {formData.topicName || "Topic Details Hub"}
                            </Typography>
                        </Box>
                    </Stack>

                    <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" gap={1}>
                        <Button
                            variant="outlined"
                            color={formData.isPublished ? "warning" : "success"}
                            startIcon={formData.isPublished ? <Cancel /> : <CheckCircle />}
                            onClick={handlePublishToggle}
                            disabled={saving}
                            sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 800 }}
                        >
                            {formData.isPublished ? "Unpublish" : "Publish"}
                        </Button>

                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<Delete />}
                            onClick={() => setDeleteDialogOpen(true)}
                            disabled={saving}
                            sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 800 }}
                        >
                            Delete Topic
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <Save />}
                            onClick={handleSaveTopic}
                            disabled={saving}
                            sx={{ bgcolor: isDirty ? "#F59E0B" : "#0056D2", textTransform: "none", fontWeight: 800, px: 3, borderRadius: 2.5, py: 1.2 }}
                        >
                            {saving ? "Saving..." : isDirty ? "Save Changes *" : "Saved"}
                        </Button>
                    </Stack>
                </Stack>
            </Paper>

            {/* Professional Summary Cards */}
            <Grid container spacing={2.5} mb={3}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3.5, bgcolor: isDark ? "#1E293B" : "#FFFFFF", border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                        <Typography variant="caption" color="text.secondary" fontWeight={800}>
                            TOPIC MODE
                        </Typography>
                        <Typography variant="h6" fontWeight={900} mt={0.5} sx={{ color: formData.videoUrl ? "#0056D2" : "#0284C7" }}>
                            {formData.videoUrl ? "🎥 Video & Notes" : "📖 Text Notes Only"}
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3.5, bgcolor: isDark ? "#1E293B" : "#FFFFFF", border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                        <Typography variant="caption" color="text.secondary" fontWeight={800}>
                            COURSE NOTES STATUS
                        </Typography>
                        <Typography variant="h6" fontWeight={900} mt={0.5} sx={{ color: notesContent ? "#10B981" : "#F59E0B" }}>
                            {notesContent ? "📝 Notes Ready" : "⚠️ No Notes Added"}
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3.5, bgcolor: isDark ? "#1E293B" : "#FFFFFF", border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                        <Typography variant="caption" color="text.secondary" fontWeight={800}>
                            ONECOMPILER SNIPPETS
                        </Typography>
                        <Typography variant="h6" fontWeight={900} mt={0.5} color="primary.main">
                            ⚡ {codeExamples.length} Code Snippets
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3.5, bgcolor: isDark ? "#1E293B" : "#FFFFFF", border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                        <Typography variant="caption" color="text.secondary" fontWeight={800}>
                            TOPIC QUIZZES
                        </Typography>
                        <Typography variant="h6" fontWeight={900} mt={0.5} sx={{ color: quizzes.length > 0 ? "#8B5CF6" : "text.secondary" }}>
                            🏆 {quizzes.length} Quizzes Attached
                        </Typography>
                    </Paper>
                </Grid>
            </Grid>

            {/* Centralized Main Navigation Tabs */}
            <Paper elevation={0} sx={{
                borderRadius: 4,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                mb: 3,
                overflow: "hidden"
            }}>
                <Box sx={{ borderBottom: 1, borderColor: "divider", bgcolor: isDark ? "rgba(255,255,255,0.02)" : "#F8FAFC", px: 2 }}>
                    <Tabs value={mainTab} onChange={handleTabChange}>
                        <Tab icon={<Settings sx={{ fontSize: 18 }} />} iconPosition="start" label="1. Overview & Settings" sx={{ textTransform: "none", fontWeight: 800, fontSize: "0.94rem", py: 2 }} />
                        <Tab icon={<MenuBook sx={{ fontSize: 18 }} />} iconPosition="start" label="2. Course Notes & Google Docs" sx={{ textTransform: "none", fontWeight: 800, fontSize: "0.94rem", py: 2 }} />
                        <Tab icon={<Quiz sx={{ fontSize: 18 }} />} iconPosition="start" label={`3. Quizzes & Question Bank (${quizzes.length})`} sx={{ textTransform: "none", fontWeight: 800, fontSize: "0.94rem", py: 2 }} />
                    </Tabs>
                </Box>

                <Box sx={{ p: { xs: 2.5, md: 4 } }}>
                    <AnimatePresence mode="wait">
                        
                        {/* MAIN TAB 0: OVERVIEW & TOPIC SETTINGS (Clean Professional Layout) */}
                        {mainTab === 0 && (
                            <motion.div key="tab-0" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                                <Grid container spacing={4}>
                                    <Grid size={{ xs: 12, md: 7 }}>
                                        <Typography variant="h6" fontWeight={800} mb={2.5} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                            Topic Metadata & Information
                                        </Typography>
                                        
                                        <Stack spacing={3}>
                                            <TextField
                                                fullWidth
                                                label="Topic Name"
                                                name="topicName"
                                                value={formData.topicName}
                                                onChange={handleFormChange}
                                                required
                                                variant="outlined"
                                            />

                                            <TextField
                                                fullWidth
                                                multiline
                                                rows={5}
                                                label="Description"
                                                name="description"
                                                value={formData.description}
                                                onChange={handleFormChange}
                                                placeholder="Provide a comprehensive summary of what students will learn in this topic module..."
                                                variant="outlined"
                                            />

                                            <Grid container spacing={2}>
                                                <Grid size={{ xs: 8 }}>
                                                    <TextField
                                                        fullWidth
                                                        label="Video URL (Optional)"
                                                        name="videoUrl"
                                                        value={formData.videoUrl}
                                                        onChange={handleFormChange}
                                                        placeholder="https://drive.google.com/file/d/xxxxx/preview"
                                                        helperText="Leave blank for Notes & Documentation-only topics."
                                                    />
                                                </Grid>
                                                <Grid size={{ xs: 4 }}>
                                                    <TextField
                                                        fullWidth
                                                        type="number"
                                                        label="Order Number"
                                                        name="order"
                                                        value={formData.order}
                                                        onChange={handleFormChange}
                                                        required
                                                    />
                                                </Grid>
                                            </Grid>
                                        </Stack>
                                    </Grid>

                                    {/* Sidebar Summary Card */}
                                    <Grid size={{ xs: 12, md: 5 }}>
                                        <Paper elevation={0} sx={{ p: 3.5, borderRadius: 3.5, bgcolor: isDark ? "#0F172A" : "#F8FAFC", border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                                            <Typography variant="subtitle1" fontWeight={800} mb={2} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                                Topic Visibility & Status
                                            </Typography>

                                            <Stack spacing={2.5}>
                                                <Paper elevation={0} sx={{ p: 2, borderRadius: 2.5, bgcolor: isDark ? "rgba(255,255,255,0.03)" : "#FFFFFF", border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "#CBD5E1"}` }}>
                                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                                        <Box>
                                                            <Typography variant="subtitle2" fontWeight={800}>
                                                                Publish Status
                                                            </Typography>
                                                            <Typography variant="caption" color="text.secondary">
                                                                {formData.isPublished ? "Visible to enrolled students" : "Hidden from students (Draft)"}
                                                            </Typography>
                                                        </Box>
                                                        <Switch
                                                            checked={formData.isPublished}
                                                            onChange={handlePublishToggle}
                                                            color="success"
                                                        />
                                                    </Stack>
                                                </Paper>

                                                <Paper elevation={0} sx={{ p: 2, borderRadius: 2.5, bgcolor: isDark ? "rgba(255,255,255,0.03)" : "#FFFFFF", border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "#CBD5E1"}` }}>
                                                    <Typography variant="subtitle2" fontWeight={800} mb={0.5}>
                                                        Lecture Format
                                                    </Typography>
                                                    <Stack direction="row" spacing={1} alignItems="center">
                                                        {formData.videoUrl ? (
                                                            <Chip icon={<VideoCall sx={{ fontSize: 16 }} />} label="Video Lecture + Notes" color="primary" size="small" sx={{ fontWeight: 800 }} />
                                                        ) : (
                                                            <Chip icon={<Article sx={{ fontSize: 16 }} />} label="Text Notes & Docs Only" color="info" size="small" sx={{ fontWeight: 800 }} />
                                                        )}
                                                    </Stack>
                                                </Paper>

                                                <Alert severity="info" sx={{ borderRadius: 2.5 }}>
                                                    Use Tab 2 to add Markdown notes or auto-import Google Docs text. Use Tab 3 to set up benchmark quizzes!
                                                </Alert>
                                            </Stack>
                                        </Paper>
                                    </Grid>
                                </Grid>
                            </motion.div>
                        )}

                        {/* MAIN TAB 1: COURSE NOTES & CODE PLAYGROUNDS */}
                        {mainTab === 1 && (
                            <motion.div key="tab-1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                                <Box>
                                    {/* Inner Notes Mode Tabs */}
                                    <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
                                        <Tabs value={notesTab} onChange={(e, val) => setNotesTab(val)}>
                                            <Tab icon={<Edit sx={{ fontSize: 16 }} />} iconPosition="start" label="Markdown Notes Content" sx={{ textTransform: "none", fontWeight: 700 }} />
                                            <Tab icon={<Code sx={{ fontSize: 16 }} />} iconPosition="start" label={`Try It Yourself Snippets (${codeExamples.length})`} sx={{ textTransform: "none", fontWeight: 700 }} />
                                            <Tab icon={<Description sx={{ fontSize: 16 }} />} iconPosition="start" label="Google Docs Auto-Import" sx={{ textTransform: "none", fontWeight: 700 }} />
                                        </Tabs>
                                    </Box>

                                    {/* Notes Tab 0: Markdown */}
                                    {notesTab === 0 && (
                                        <Grid container spacing={3}>
                                            <Grid size={{ xs: 12, lg: showPreview ? 6 : 12 }}>
                                                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={1}>
                                                    <Stack direction="row" spacing={1} flexWrap="wrap">
                                                        <Button size="small" variant="outlined" onClick={() => handleInsertTemplate("heading")} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.75rem" }}>
                                                            + Heading
                                                        </Button>
                                                        <Button size="small" variant="outlined" onClick={() => handleInsertTemplate("tip")} startIcon={<Lightbulb sx={{ fontSize: "14px !important" }} />} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.75rem" }}>
                                                            + Tip Box
                                                        </Button>
                                                        <Button size="small" variant="outlined" onClick={() => handleInsertTemplate("code")} startIcon={<Code sx={{ fontSize: "14px !important" }} />} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.75rem" }}>
                                                            + Code Block
                                                        </Button>
                                                    </Stack>

                                                    <Stack direction="row" spacing={1}>
                                                        <Button size="small" variant={showPreview ? "contained" : "outlined"} onClick={() => setShowPreview(!showPreview)} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.75rem", fontWeight: 700 }}>
                                                            {showPreview ? "Hide Preview" : "Show Live Preview"}
                                                        </Button>
                                                        <Button size="small" variant="contained" color="info" startIcon={<Download />} onClick={handleDownloadFormatTemplate} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.75rem", fontWeight: 800 }}>
                                                            Download Template (.md)
                                                        </Button>
                                                    </Stack>
                                                </Stack>

                                                <TextField
                                                    fullWidth
                                                    multiline
                                                    rows={18}
                                                    value={notesContent}
                                                    onChange={(e) => setNotesContent(e.target.value)}
                                                    placeholder="Write topic documentation in Markdown format or auto-import from Google Docs..."
                                                    variant="outlined"
                                                    sx={{
                                                        "& .MuiInputBase-root": {
                                                            fontFamily: "'Fira Code', Consolas, monospace",
                                                            fontSize: "0.9rem",
                                                            lineHeight: 1.6
                                                        }
                                                    }}
                                                />
                                            </Grid>

                                            {showPreview && (
                                                <Grid size={{ xs: 12, lg: 6 }}>
                                                    <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, bgcolor: isDark ? "#0F172A" : "#F8FAFC", border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#CBD5E1"}`, height: "100%", overflowY: "auto", maxHeight: 600 }}>
                                                        <Typography variant="subtitle2" fontWeight={800} mb={2} color="primary.main" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                            <Visibility sx={{ fontSize: 16 }} /> Live Student View Preview
                                                        </Typography>
                                                        <Divider sx={{ mb: 2 }} />
                                                        <TopicNotesViewer topic={previewTopic} hideHeaderNav={true} />
                                                    </Paper>
                                                </Grid>
                                            )}
                                        </Grid>
                                    )}

                                    {/* Notes Tab 1: Code Playgrounds */}
                                    {notesTab === 1 && (
                                        <Box>
                                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                                                <Typography variant="h6" fontWeight={800}>
                                                    Pre-Configured "Try It Yourself" Code Snippets
                                                </Typography>
                                                <Button variant="contained" startIcon={<Add />} onClick={handleAddCodeExample} sx={{ bgcolor: "#0056D2", textTransform: "none", fontWeight: 800, borderRadius: 2 }}>
                                                    Add Code Snippet
                                                </Button>
                                            </Stack>

                                            {codeExamples.length === 0 ? (
                                                <Alert severity="info" sx={{ borderRadius: 2.5 }}>
                                                    No code snippets added yet. Click "Add Code Snippet" to create interactive examples for OneCompiler execution!
                                                </Alert>
                                            ) : (
                                                <Stack spacing={3}>
                                                    {codeExamples.map((ex, idx) => (
                                                        <Paper key={idx} elevation={0} sx={{ p: 3, borderRadius: 3, bgcolor: isDark ? "#0F172A" : "#F8FAFC", border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                                                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                                                                <Chip label={`Snippet #${idx + 1}`} size="small" color="primary" sx={{ fontWeight: 800 }} />
                                                                <IconButton color="error" size="small" onClick={() => handleRemoveCodeExample(idx)}>
                                                                    <Delete fontSize="small" />
                                                                </IconButton>
                                                            </Stack>
                                                            <Grid container spacing={2}>
                                                                <Grid size={{ xs: 8 }}>
                                                                    <TextField fullWidth label="Example Title" size="small" value={ex.title} onChange={(e) => handleCodeExampleChange(idx, "title", e.target.value)} />
                                                                </Grid>
                                                                <Grid size={{ xs: 4 }}>
                                                                    <TextField fullWidth label="Language" size="small" value={ex.language} onChange={(e) => handleCodeExampleChange(idx, "language", e.target.value)} placeholder="html / python / java / cpp" />
                                                                </Grid>
                                                                <Grid size={{ xs: 12 }}>
                                                                    <TextField fullWidth label="Code Snippet" multiline rows={5} size="small" value={ex.code} onChange={(e) => handleCodeExampleChange(idx, "code", e.target.value)} sx={{ "& .MuiInputBase-root": { fontFamily: "monospace", fontSize: "0.85rem" } }} />
                                                                </Grid>
                                                            </Grid>
                                                        </Paper>
                                                    ))}
                                                </Stack>
                                            )}
                                        </Box>
                                    )}

                                    {/* Notes Tab 2: Google Docs Auto-Import */}
                                    {notesTab === 2 && (
                                        <Box sx={{ maxWidth: 800 }}>
                                            <Typography variant="h6" fontWeight={800} mb={1}>
                                                Google Docs Auto-Import Engine
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" mb={2}>
                                                Paste any public Google Docs link to auto-extract text data directly into Markdown notes.
                                            </Typography>
                                            
                                            <TextField
                                                fullWidth
                                                value={googleDocsUrl}
                                                onChange={(e) => setGoogleDocsUrl(e.target.value)}
                                                placeholder="https://docs.google.com/document/d/1.../edit"
                                                sx={{ mb: 3 }}
                                            />

                                            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    startIcon={importing ? <CircularProgress size={16} color="inherit" /> : <CloudDownload />}
                                                    onClick={handleImportFromGoogleDocs}
                                                    disabled={importing || !googleDocsUrl}
                                                    sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2.5, bgcolor: "#0056D2", py: 1.2 }}
                                                >
                                                    {importing ? "Importing Data..." : "⚡ Auto-Import Text Data from Google Docs"}
                                                </Button>

                                                <Button
                                                    variant="outlined"
                                                    color="info"
                                                    startIcon={<Download />}
                                                    onClick={handleDownloadFormatTemplate}
                                                    sx={{ textTransform: "none", fontWeight: 700, borderRadius: 2.5, py: 1.2 }}
                                                >
                                                    Download Format Template (.md)
                                                </Button>
                                            </Stack>

                                            {googleDocsUrl && (
                                                <Alert severity="success" icon={<LinkIcon />} sx={{ borderRadius: 2.5 }}>
                                                    Google Docs URL attached! Click "Auto-Import Text Data" to convert document content into topic notes.
                                                </Alert>
                                            )}
                                        </Box>
                                    )}
                                </Box>
                            </motion.div>
                        )}

                        {/* MAIN TAB 2: QUIZZES & QUESTION BANK (Inline Add & Edit Form) */}
                        {mainTab === 2 && (
                            <motion.div key="tab-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                                <Box>
                                    {quizViewMode === "form" ? (
                                        /* INLINE QUIZ ADD / EDIT FORM */
                                        <Paper elevation={0} sx={{ p: 3.5, borderRadius: 3.5, bgcolor: isDark ? "#0F172A" : "#F8FAFC", border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                                                <Typography variant="h6" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                                    {quizFormData.id ? "Edit Quiz Settings" : "Create New Topic Quiz"}
                                                </Typography>

                                                <Button
                                                    variant="outlined"
                                                    size="small"
                                                    onClick={() => setQuizViewMode("list")}
                                                    sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                                                >
                                                    ← Back to Quiz List
                                                </Button>
                                            </Stack>

                                            <form onSubmit={handleSaveQuiz}>
                                                <Grid container spacing={2.5}>
                                                    <Grid size={{ xs: 12, md: 8 }}>
                                                        <TextField
                                                            fullWidth
                                                            label="Quiz Title"
                                                            value={quizFormData.title}
                                                            onChange={(e) => setQuizFormData({ ...quizFormData, title: e.target.value })}
                                                            required
                                                            placeholder="e.g., Topic 1 Benchmark Assessment Quiz"
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 12, md: 4 }}>
                                                        <TextField
                                                            fullWidth
                                                            type="number"
                                                            label="Passing Benchmark (%)"
                                                            value={quizFormData.passingMarks}
                                                            onChange={(e) => setQuizFormData({ ...quizFormData, passingMarks: Number(e.target.value) })}
                                                            helperText="Benchmark required (Default 70%)"
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 12 }}>
                                                        <TextField
                                                            fullWidth
                                                            multiline
                                                            rows={3}
                                                            label="Quiz Description"
                                                            value={quizFormData.description}
                                                            onChange={(e) => setQuizFormData({ ...quizFormData, description: e.target.value })}
                                                            placeholder="Instructions or rules for students before taking the quiz"
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 6, md: 4 }}>
                                                        <TextField
                                                            fullWidth
                                                            type="number"
                                                            label="Time Limit (Minutes)"
                                                            value={quizFormData.timeLimit}
                                                            onChange={(e) => setQuizFormData({ ...quizFormData, timeLimit: Number(e.target.value) })}
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 6, md: 4 }}>
                                                        <TextField
                                                            fullWidth
                                                            type="number"
                                                            label="Total Marks"
                                                            value={quizFormData.totalMarks}
                                                            onChange={(e) => setQuizFormData({ ...quizFormData, totalMarks: Number(e.target.value) })}
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 12, md: 4 }} display="flex" alignItems="center">
                                                        <FormControlLabel
                                                            control={
                                                                <Switch
                                                                    checked={quizFormData.isMandatory}
                                                                    onChange={(e) => setQuizFormData({ ...quizFormData, isMandatory: e.target.checked })}
                                                                    color="primary"
                                                                />
                                                            }
                                                            label="Mandatory for Topic Unlock"
                                                        />
                                                    </Grid>
                                                </Grid>

                                                <Stack direction="row" spacing={2} justifyContent="flex-end" mt={4}>
                                                    <Button
                                                        variant="outlined"
                                                        onClick={() => setQuizViewMode("list")}
                                                        sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 700 }}
                                                    >
                                                        Cancel
                                                    </Button>

                                                    <Button
                                                        type="submit"
                                                        variant="contained"
                                                        disabled={quizSaving}
                                                        startIcon={quizSaving ? <CircularProgress size={16} color="inherit" /> : <Save />}
                                                        sx={{ bgcolor: "#0056D2", borderRadius: 2.5, textTransform: "none", fontWeight: 800, px: 3 }}
                                                    >
                                                        {quizSaving ? "Saving Quiz..." : quizFormData.id ? "Update Quiz Settings" : "Create Quiz"}
                                                    </Button>
                                                </Stack>
                                            </form>
                                        </Paper>
                                    ) : (
                                        /* QUIZ LIST VIEW */
                                        <Box>
                                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                                                <Box>
                                                    <Typography variant="h6" fontWeight={800}>
                                                        Topic Quiz & Question Bank Manager
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Manage quizzes and benchmark criteria (70%+ required for students).
                                                    </Typography>
                                                </Box>

                                                <Button
                                                    variant="contained"
                                                    startIcon={<Add />}
                                                    onClick={handleOpenAddQuiz}
                                                    sx={{ bgcolor: "#0056D2", textTransform: "none", fontWeight: 800, borderRadius: 2.5 }}
                                                >
                                                    Add New Quiz
                                                </Button>
                                            </Stack>

                                            {quizzesLoading ? (
                                                <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                                                    <CircularProgress />
                                                </Box>
                                            ) : quizzes.length === 0 ? (
                                                <Alert severity="info" sx={{ borderRadius: 2.5 }}>
                                                    No quizzes created for this topic yet. Click "Add New Quiz" to set up benchmark quizzes right here!
                                                </Alert>
                                            ) : (
                                                <Grid container spacing={2.5}>
                                                    {quizzes.map((q) => (
                                                        <Grid size={{ xs: 12, md: 6 }} key={q._id}>
                                                            <Card elevation={0} sx={{ borderRadius: 3.5, border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}`, bgcolor: isDark ? "#0F172A" : "#F8FAFC" }}>
                                                                <CardContent>
                                                                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1.5}>
                                                                        <Box>
                                                                            <Typography variant="h6" fontWeight={800}>
                                                                                {q.title}
                                                                            </Typography>
                                                                            <Typography variant="body2" color="text.secondary">
                                                                                {q.description || "Topic assessment quiz"}
                                                                            </Typography>
                                                                        </Box>
                                                                        
                                                                        <Stack direction="row" spacing={1} alignItems="center">
                                                                            <Chip label={`${q.passingMarks || q.passingPercentage || 70}% Benchmark`} color="primary" size="small" sx={{ fontWeight: 800 }} />
                                                                            <IconButton color="error" size="small" onClick={() => handleDeleteQuiz(q._id)}>
                                                                                <Delete fontSize="small" />
                                                                            </IconButton>
                                                                        </Stack>
                                                                    </Stack>

                                                                    <Stack direction="row" spacing={2} my={2} flexWrap="wrap">
                                                                        <Chip icon={<AssignmentTurnedIn sx={{ fontSize: 14 }} />} label={`${q.totalQuestions || (q.questions ? q.questions.length : 0)} Questions`} size="small" variant="outlined" />
                                                                        {(q.timeLimit || q.duration) && (
                                                                            <Chip icon={<Timer sx={{ fontSize: 14 }} />} label={`${q.timeLimit || q.duration} Mins`} size="small" variant="outlined" />
                                                                        )}
                                                                    </Stack>

                                                                    <Stack direction="row" spacing={1.5} mt={2}>
                                                                        <Button
                                                                            size="small"
                                                                            variant="contained"
                                                                            onClick={() => navigate(`/trainer/dashboard/quizzes/${q._id}/questions`)}
                                                                            sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2 }}
                                                                        >
                                                                            Manage Questions ({q.totalQuestions || (q.questions ? q.questions.length : 0)})
                                                                        </Button>

                                                                        <Button
                                                                            size="small"
                                                                            variant="outlined"
                                                                            onClick={() => handleOpenEditQuiz(q)}
                                                                            sx={{ textTransform: "none", fontWeight: 700, borderRadius: 2 }}
                                                                        >
                                                                            Edit Quiz Settings
                                                                        </Button>
                                                                    </Stack>
                                                                </CardContent>
                                                            </Card>
                                                        </Grid>
                                                    ))}
                                                </Grid>
                                            )}
                                        </Box>
                                    )}
                                </Box>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </Box>
            </Paper>

            {/* Unsaved Changes Warning Dialog */}
            <Dialog
                open={unsavedDialogOpen}
                onClose={() => setUnsavedDialogOpen(false)}
                PaperProps={{ sx: { borderRadius: 3.5, p: 1, maxWidth: 450 } }}
            >
                <DialogTitle sx={{ fontWeight: 800, display: "flex", alignItems: "center", gap: 1, color: "warning.main" }}>
                    <Warning /> Unsaved Changes Detected
                </DialogTitle>
                <DialogContent>
                    <DialogContentText sx={{ fontWeight: 500 }}>
                        You have modified topic settings or course notes. Would you like to save your changes before leaving the Hub?
                    </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ p: 2, gap: 1, flexWrap: "wrap" }}>
                    <Button onClick={() => setUnsavedDialogOpen(false)} sx={{ fontWeight: 700 }}>
                        Stay on Page
                    </Button>
                    <Button onClick={handleDiscardAndLeave} color="error" variant="outlined" sx={{ fontWeight: 700, borderRadius: 2 }}>
                        Discard & Leave
                    </Button>
                    <Button
                        onClick={handleSaveAndLeave}
                        variant="contained"
                        disabled={saving}
                        sx={{ bgcolor: "#0056D2", fontWeight: 800, borderRadius: 2 }}
                    >
                        {saving ? "Saving..." : "Save & Leave"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Topic Confirmation Dialog */}
            <Dialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
            >
                <DialogTitle sx={{ fontWeight: 800 }}>
                    Delete Topic "{formData.topicName}"?
                </DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this topic? All associated course notes, code snippets, and quizzes will be permanently removed.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)} sx={{ fontWeight: 700 }}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleDeleteTopic}
                        color="error"
                        variant="contained"
                        disabled={saving}
                        sx={{ fontWeight: 800, borderRadius: 2 }}
                    >
                        {saving ? "Deleting..." : "Confirm Delete"}
                    </Button>
                </DialogActions>
            </Dialog>

        </Box>
    );
}
