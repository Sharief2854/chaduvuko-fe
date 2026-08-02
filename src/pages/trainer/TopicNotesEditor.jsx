import React, { useState, useEffect } from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogActions, Box,
    Typography, TextField, Button, Stack, Paper, IconButton,
    Chip, Alert, Tabs, Tab, useTheme, alpha, CircularProgress,
    Grid
} from "@mui/material";
import {
    Close, Save, Code, Description, Lightbulb, Download,
    Add, Delete, Edit, Link as LinkIcon, CloudDownload, AutoAwesome
} from "@mui/icons-material";
import API from "../../api/API";

export default function TopicNotesEditor({ open, onClose, topic, onSaveSuccess }) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const [tab, setTab] = useState(0);
    const [notesContent, setNotesContent] = useState("");
    const [googleDocsUrl, setGoogleDocsUrl] = useState("");
    const [codeExamples, setCodeExamples] = useState([]);
    const [loading, setLoading] = useState(false);
    const [importing, setImporting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (topic) {
            setNotesContent(topic.notesContent || "");
            setGoogleDocsUrl(topic.googleDocsUrl || "");
            setCodeExamples(topic.codeExamples || []);
        }
    }, [topic, open]);

    const handleInsertTemplate = (type) => {
        let template = "";
        if (type === "heading") {
            template = "\n## New Topic Heading\n";
        } else if (type === "tip") {
            template = "\n> Tip: Important key takeaway or best practice note for students.\n";
        } else if (type === "code") {
            template = '\n```html\n<div class="box">\n  <h1>Hello World!</h1>\n  <button onclick="alert(\'Clicked!\')">Click Me</button>\n</div>\n```\n';
        }
        setNotesContent((prev) => prev + template);
    };

    // Feature 1: Auto-Import & Extract Notes Data from Google Docs export URL
    const handleImportFromGoogleDocs = async () => {
        if (!googleDocsUrl) {
            setError("Please enter a valid Google Docs URL first.");
            return;
        }
        const match = googleDocsUrl.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
        if (!match || !match[1]) {
            setError("Invalid Google Docs URL. Ensure it contains /document/d/YOUR_DOC_ID/");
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

    // Feature 2: Download Trainer Markdown Format Template File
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

\`\`\`java
// Java Code Example
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from LMS Java Sandbox!");
    }
}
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
        if (!topic) return;
        try {
            setLoading(true);
            setError("");

            await API.put(`/trainer/topics/${topic._id}`, {
                notesContent,
                googleDocsUrl,
                codeExamples
            });

            setSuccess("Course notes updated successfully!");
            setTimeout(() => {
                setSuccess("");
                if (onSaveSuccess) onSaveSuccess();
                onClose();
            }, 1200);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update notes");
        } finally {
            setLoading(false);
        }
    };

    if (!topic) return null;

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{
            sx: {
                borderRadius: 3.5,
                bgcolor: isDark ? "#0F172A" : "#FFFFFF",
                overflow: "hidden"
            }
        }}>
            {/* Header */}
            <DialogTitle sx={{
                p: 2,
                px: 3,
                bgcolor: isDark ? "#1E293B" : "#F1F5F9",
                borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#CBD5E1"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
            }}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box sx={{ p: 0.8, borderRadius: 2, bgcolor: alpha("#0056D2", 0.15), color: "#0056D2", display: "flex" }}>
                        <Code sx={{ fontSize: 22 }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" fontWeight={800} lineHeight={1.1}>
                            Manage Course Notes — {topic.topicName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            W3Schools Documentation, Google Docs Auto-Import & Code Snippets
                        </Typography>
                    </Box>
                </Stack>
                <IconButton onClick={onClose} size="small" sx={{ color: "text.secondary" }}>
                    <Close />
                </IconButton>
            </DialogTitle>

            {/* Mode Switcher Tabs */}
            <Box sx={{ borderBottom: 1, borderColor: "divider", bgcolor: isDark ? "rgba(255,255,255,0.02)" : "#F8FAFC", px: 2 }}>
                <Tabs value={tab} onChange={(e, val) => setTab(val)}>
                    <Tab icon={<Edit sx={{ fontSize: 16 }} />} iconPosition="start" label="1. Markdown Notes Content" sx={{ textTransform: "none", fontWeight: 700 }} />
                    <Tab icon={<Code sx={{ fontSize: 16 }} />} iconPosition="start" label={`2. Interactive Playgrounds (${codeExamples.length})`} sx={{ textTransform: "none", fontWeight: 700 }} />
                    <Tab icon={<Description sx={{ fontSize: 16 }} />} iconPosition="start" label="3. Google Docs Link / Auto-Import" sx={{ textTransform: "none", fontWeight: 700 }} />
                </Tabs>
            </Box>

            <DialogContent sx={{ p: 3, maxHeight: 520, overflowY: "auto" }}>
                {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>{success}</Alert>}

                {/* TAB 0: Markdown Notes Editor */}
                {tab === 0 && (
                    <Box>
                        {/* Quick Insert & Template Download Toolbar */}
                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={1}>
                            <Stack direction="row" spacing={1} flexWrap="wrap">
                                <Button size="small" variant="outlined" onClick={() => handleInsertTemplate("heading")} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.75rem" }}>
                                    + Heading
                                </Button>
                                <Button size="small" variant="outlined" onClick={() => handleInsertTemplate("tip")} startIcon={<Lightbulb sx={{ fontSize: "14px !important" }} />} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.75rem" }}>
                                    + Tip Box
                                </Button>
                                <Button size="small" variant="outlined" onClick={() => handleInsertTemplate("code")} startIcon={<Code sx={{ fontSize: "14px !important" }} />} sx={{ textTransform: "none", borderRadius: 1.5, fontSize: "0.75rem" }}>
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
                            rows={12}
                            value={notesContent}
                            onChange={(e) => setNotesContent(e.target.value)}
                            placeholder="Write structured topic documentation in Markdown format or auto-import from Google Docs..."
                            variant="outlined"
                            sx={{
                                "& .MuiInputBase-root": {
                                    fontFamily: "'Fira Code', Consolas, monospace",
                                    fontSize: "0.88rem",
                                    lineHeight: 1.6
                                }
                            }}
                        />
                    </Box>
                )}

                {/* TAB 1: Code Playground Snippets */}
                {tab === 1 && (
                    <Box>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                            <Typography variant="subtitle2" fontWeight={800}>
                                Pre-Configured "Try It Yourself" Code Snippets
                            </Typography>
                            <Button size="small" variant="contained" startIcon={<Add />} onClick={handleAddCodeExample} sx={{ bgcolor: "#0056D2", textTransform: "none", fontWeight: 700, borderRadius: 1.5 }}>
                                Add Code Snippet
                            </Button>
                        </Stack>

                        {codeExamples.length === 0 ? (
                            <Alert severity="info" sx={{ borderRadius: 2 }}>
                                No code snippets added yet. Click "Add Code Snippet" to create W3Schools-style interactive examples!
                            </Alert>
                        ) : (
                            <Stack spacing={2.5}>
                                {codeExamples.map((ex, idx) => (
                                    <Paper key={idx} elevation={0} sx={{ p: 2, borderRadius: 2.5, bgcolor: isDark ? "#1E293B" : "#F8FAFC", border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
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
                                                <TextField fullWidth label="Code Snippet" multiline rows={4} size="small" value={ex.code} onChange={(e) => handleCodeExampleChange(idx, "code", e.target.value)} sx={{ "& .MuiInputBase-root": { fontFamily: "monospace", fontSize: "0.82rem" } }} />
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
                    <Box>
                        <Typography variant="subtitle2" fontWeight={800} mb={1}>
                            Google Docs URL for Topic Content
                        </Typography>
                        <TextField
                            fullWidth
                            value={googleDocsUrl}
                            onChange={(e) => setGoogleDocsUrl(e.target.value)}
                            placeholder="https://docs.google.com/document/d/1.../edit or /pub"
                            helperText="Paste any Google Docs link (ensure sharing is set to 'Anyone with the link can view')."
                            sx={{ mb: 2 }}
                        />

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={2}>
                            <Button
                                variant="contained"
                                color="primary"
                                startIcon={importing ? <CircularProgress size={16} color="inherit" /> : <CloudDownload />}
                                onClick={handleImportFromGoogleDocs}
                                disabled={importing || !googleDocsUrl}
                                sx={{ textTransform: "none", fontWeight: 800, borderRadius: 2, bgcolor: "#0056D2" }}
                            >
                                {importing ? "Importing Data..." : "⚡ Auto-Import Text Data from Google Docs"}
                            </Button>

                            <Button
                                variant="outlined"
                                color="info"
                                startIcon={<Download />}
                                onClick={handleDownloadFormatTemplate}
                                sx={{ textTransform: "none", fontWeight: 700, borderRadius: 2 }}
                            >
                                Download Format Template (.md)
                            </Button>
                        </Stack>

                        {googleDocsUrl && (
                            <Alert severity="success" icon={<LinkIcon />} sx={{ borderRadius: 2 }}>
                                Google Docs URL attached! Click "Auto-Import Text Data" to convert Google Docs data directly into Markdown notes.
                            </Alert>
                        )}
                    </Box>
                )}
            </DialogContent>

            {/* Footer Actions */}
            <DialogActions sx={{ p: 2, px: 3, borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                <Button onClick={onClose} sx={{ textTransform: "none", fontWeight: 700 }}>
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    startIcon={<Save />}
                    onClick={handleSave}
                    disabled={loading}
                    sx={{ bgcolor: "#0056D2", textTransform: "none", fontWeight: 800, px: 3, borderRadius: 2 }}
                >
                    {loading ? "Saving..." : "Save Course Notes"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
