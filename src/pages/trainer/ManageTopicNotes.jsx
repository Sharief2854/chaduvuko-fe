import React, { useState, useEffect } from "react";
import {
    Box, Paper, Typography, TextField, Button, Stack, IconButton,
    Chip, Alert, Tabs, Tab, useTheme, alpha, CircularProgress,
    Grid, Divider
} from "@mui/material";
import {
    ArrowBack, Save, Code, Description, Lightbulb, Download,
    Add, Delete, Edit, Link as LinkIcon, CloudDownload, AutoAwesome,
    CheckCircle, Visibility
} from "@mui/icons-material";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/API";
import TopicNotesViewer from "../student/courses/TopicNotesViewer";

export default function ManageTopicNotes() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { courseId, topicId } = useParams();
    const navigate = useNavigate();

    const [tab, setTab] = useState(0);
    const [topic, setTopic] = useState(null);
    const [notesContent, setNotesContent] = useState("");
    const [googleDocsUrl, setGoogleDocsUrl] = useState("");
    const [codeExamples, setCodeExamples] = useState([]);
    
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [importing, setImporting] = useState(false);
    const [showPreview, setShowPreview] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch Topic details
    const fetchTopicDetails = async () => {
        try {
            setLoading(true);
            const res = await API.get(`/trainer/topics/${topicId}`);
            if (res.data && res.data.topic) {
                const t = res.data.topic;
                setTopic(t);
                setNotesContent(t.notesContent || "");
                setGoogleDocsUrl(t.googleDocsUrl || "");
                setCodeExamples(t.codeExamples || []);
            }
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load topic details.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (topicId) {
            fetchTopicDetails();
        }
    }, [topicId]);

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
    };

    // Auto-Import & Extract Notes Data from Google Docs export URL
    const handleImportFromGoogleDocs = async () => {
        if (!googleDocsUrl) {
            setError("Please enter a valid Google Docs URL first.");
            return;
        }
        const match = googleDocsUrl.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
        if (!match || !match[1]) {
            setError("Invalid Google Docs URL format. Ensure it contains /document/d/YOUR_DOC_ID/");
            return;
        }
        const docId = match[1];
        setImporting(true);
        setError("");
        setSuccess("");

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
            setSuccess("Successfully imported & converted notes content from Google Docs!");
            setTab(0); // Automatically switch to Markdown Notes view to show imported text
        } catch (err) {
            setError(err.message || "Failed to import from Google Docs. Ensure sharing permissions are public.");
        } finally {
            setImporting(false);
        }
    };

    // Download Trainer Markdown Format Template File
    const handleDownloadFormatTemplate = () => {
        const templateText = `# Course Topic Title & Overview

Write a clean introduction to the topic here. Explain main concepts clearly for students.

## 1. Key Concept Heading

> Tip: Highlight important takeaways, exam notes, or best practice rules for students here.

> Note: Crucial prerequisites or reminders for students.

- Bullet Point 1: Explain key concept or syntax detail.
- Bullet Point 2: Provide examples or architectural highlights.
- Bullet Point 3: Additional guidelines for practice.

## 2. Interactive "Try It Yourself" Code Examples

Include interactive code blocks in your document using standard language tags (\`\`\`html, \`\`\`python, \`\`\`java, \`\`\`cpp, \`\`\`sql).

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: sans-serif; padding: 20px; background: #f8fafc; }
        .btn { background: #0056D2; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }
    </style>
</head>
<body>
    <h1>Interactive HTML & CSS Example</h1>
    <button class="btn" onclick="alert('Hello from LMS!')">Click Me</button>
</body>
</html>
\`\`\`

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
    };

    const handleRemoveCodeExample = (index) => {
        setCodeExamples((prev) => prev.filter((_, i) => i !== index));
    };

    const handleCodeExampleChange = (index, field, value) => {
        setCodeExamples((prev) => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: value };
            return updated;
        });
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            setError("");

            await API.put(`/trainer/topics/${topicId}`, {
                notesContent,
                googleDocsUrl,
                codeExamples
            });

            setSuccess("Topic course notes saved successfully!");
            setTimeout(() => {
                setSuccess("");
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to save topic notes");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Box sx={{ p: 4, display: "flex", justifyContent: "center", alignItems: "center", minHeight: 400 }}>
                <CircularProgress />
            </Box>
        );
    }

    // Temporary mock topic for preview
    const previewTopic = {
        ...(topic || {}),
        notesContent,
        googleDocsUrl,
        codeExamples
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1400, margin: "0 auto" }}>
            
            {/* Top Navigation & Action Header */}
            <Paper elevation={0} sx={{
                p: 3,
                borderRadius: 3.5,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                mb: 3,
                boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
            }}>
                <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <IconButton
                            onClick={() => navigate(`/trainer/dashboard/courses/topic/${courseId}`)}
                            sx={{ bgcolor: isDark ? "rgba(255,255,255,0.05)" : "#F1F5F9" }}
                        >
                            <ArrowBack />
                        </IconButton>

                        <Box>
                            <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                                <Chip label={`Lesson ${topic?.order || 1}`} color="primary" size="small" sx={{ fontWeight: 800 }} />
                                <Chip label="Dedicated Trainer Notes Page" color="info" variant="outlined" size="small" sx={{ fontWeight: 700 }} />
                            </Stack>
                            <Typography variant="h5" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                Manage Course Notes — {topic?.topicName}
                            </Typography>
                        </Box>
                    </Stack>

                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <Button
                            variant={showPreview ? "contained" : "outlined"}
                            color="inherit"
                            startIcon={<Visibility />}
                            onClick={() => setShowPreview(!showPreview)}
                            sx={{ textTransform: "none", fontWeight: 700, borderRadius: 2 }}
                        >
                            {showPreview ? "Hide Student Preview" : "Show Student Preview"}
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <Save />}
                            onClick={handleSave}
                            disabled={saving}
                            sx={{ bgcolor: "#0056D2", textTransform: "none", fontWeight: 800, px: 3, borderRadius: 2.5, py: 1.2 }}
                        >
                            {saving ? "Saving Changes..." : "Save Course Notes"}
                        </Button>
                    </Stack>
                </Stack>
            </Paper>

            {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 3, borderRadius: 2.5 }}>{success}</Alert>}

            {/* Mode Switcher Tabs */}
            <Paper elevation={0} sx={{
                borderRadius: 3.5,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                mb: 3,
                overflow: "hidden"
            }}>
                <Box sx={{ borderBottom: 1, borderColor: "divider", bgcolor: isDark ? "rgba(255,255,255,0.02)" : "#F8FAFC", px: 2 }}>
                    <Tabs value={tab} onChange={(e, val) => setTab(val)}>
                        <Tab icon={<Edit sx={{ fontSize: 18 }} />} iconPosition="start" label="1. Markdown Notes Content" sx={{ textTransform: "none", fontWeight: 800, fontSize: "0.92rem", py: 2 }} />
                        <Tab icon={<Code sx={{ fontSize: 18 }} />} iconPosition="start" label={`2. Interactive Code Playgrounds (${codeExamples.length})`} sx={{ textTransform: "none", fontWeight: 800, fontSize: "0.92rem", py: 2 }} />
                        <Tab icon={<Description sx={{ fontSize: 18 }} />} iconPosition="start" label="3. Google Docs Link / Auto-Import" sx={{ textTransform: "none", fontWeight: 800, fontSize: "0.92rem", py: 2 }} />
                    </Tabs>
                </Box>

                <Box sx={{ p: { xs: 2.5, md: 4 } }}>
                    {/* TAB 0: Markdown Notes Editor */}
                    {tab === 0 && (
                        <Grid container spacing={3}>
                            <Grid size={{ xs: 12, lg: showPreview ? 6 : 12 }}>
                                <Stack direction="row" justifyContent="space-between" alignItems="center" mb=
                                {2} flexWrap="wrap" gap={1}>
                                    <Stack direction="row" spacing={1} flexWrap="wrap">
                                        <Button size="small" variant="outlined" onClick={() => handleInsertTemplate("heading")} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.78rem", fontWeight: 700 }}>
                                            + Heading
                                        </Button>
                                        <Button size="small" variant="outlined" onClick={() => handleInsertTemplate("tip")} startIcon={<Lightbulb sx={{ fontSize: "14px !important" }} />} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.78rem", fontWeight: 700 }}>
                                            + Tip Box
                                        </Button>
                                        <Button size="small" variant="outlined" onClick={() => handleInsertTemplate("code")} startIcon={<Code sx={{ fontSize: "14px !important" }} />} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.78rem", fontWeight: 700 }}>
                                            + Code Block (Try It Yourself)
                                        </Button>
                                    </Stack>

                                    <Button
                                        size="small"
                                        variant="contained"
                                        color="info"
                                        startIcon={<Download />}
                                        onClick={handleDownloadFormatTemplate}
                                        sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.75rem", fontWeight: 800 }}
                                    >
                                        Download Trainer Format Template (.md)
                                    </Button>
                                </Stack>

                                <TextField
                                    fullWidth
                                    multiline
                                    rows={18}
                                    value={notesContent}
                                    onChange={(e) => setNotesContent(e.target.value)}
                                    placeholder="Write structured topic documentation in Markdown format or auto-import from Google Docs..."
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

                            {/* Live Student Preview */}
                            {showPreview && (
                                <Grid size={{ xs: 12, lg: 6 }}>
                                    <Paper elevation={0} sx={{
                                        p: 2.5,
                                        borderRadius: 3,
                                        bgcolor: isDark ? "#0F172A" : "#F8FAFC",
                                        border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#CBD5E1"}`,
                                        height: "100%",
                                        overflowY: "auto",
                                        maxHeight: 600
                                    }}>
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

                    {/* TAB 1: Code Playground Snippets */}
                    {tab === 1 && (
                        <Box>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                                <Box>
                                    <Typography variant="h6" fontWeight={800}>
                                        Pre-Configured "Try It Yourself" Code Snippets
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Students can click "Try It Yourself ⚡" to open and run these examples in OneCompiler.
                                    </Typography>
                                </Box>
                                <Button variant="contained" startIcon={<Add />} onClick={handleAddCodeExample} sx={{ bgcolor: "#0056D2", textTransform: "none", fontWeight: 800, borderRadius: 2 }}>
                                    Add Code Snippet
                                </Button>
                            </Stack>

                            {codeExamples.length === 0 ? (
                                <Alert severity="info" sx={{ borderRadius: 2.5 }}>
                                    No code snippets added yet. Click "Add Code Snippet" to create W3Schools-style interactive code examples!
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

                    {/* TAB 2: Google Docs Link & Auto-Import Content */}
                    {tab === 2 && (
                        <Box sx={{ maxWidth: 800 }}>
                            <Typography variant="h6" fontWeight={800} mb={1}>
                                Google Docs URL for Topic Content
                            </Typography>
                            <Typography variant="body2" color="text.secondary" mb={2}>
                                Paste any Google Docs link (ensure sharing is set to 'Anyone with the link can view').
                            </Typography>
                            
                            <TextField
                                fullWidth
                                value={googleDocsUrl}
                                onChange={(e) => setGoogleDocsUrl(e.target.value)}
                                placeholder="https://docs.google.com/document/d/1.../edit or /pub"
                                sx={{ mb: 3 }}
                            />

                            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    startIcon={importing ? <CircularProgress size={16} color="inherit" /> : <CloudDownload />}
                                    onClick={handleImportFromGoogleDocs}
                                    disabled={importing || !googleDocsUrl}
                                    sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2, bgcolor: "#0056D2", py: 1.2 }}
                                >
                                    {importing ? "Importing Data..." : "⚡ Auto-Import Text Data from Google Docs"}
                                </Button>

                                <Button
                                    variant="outlined"
                                    color="info"
                                    startIcon={<Download />}
                                    onClick={handleDownloadFormatTemplate}
                                    sx={{ textTransform: "none", fontWeight: 700, borderRadius: 2, py: 1.2 }}
                                >
                                    Download Format Template (.md)
                                </Button>
                            </Stack>

                            {googleDocsUrl && (
                                <Alert severity="success" icon={<LinkIcon />} sx={{ borderRadius: 2.5 }}>
                                    Google Docs URL attached! Click "Auto-Import Text Data" to convert Google Docs data directly into Markdown notes.
                                </Alert>
                            )}
                        </Box>
                    )}
                </Box>
            </Paper>
        </Box>
    );
}
