import React, { useState } from "react";
import {
    Box, Paper, Typography, Button, Stack, Chip, Divider,
    Alert, useTheme, IconButton, Tooltip, alpha
} from "@mui/material";
import {
    MenuBook, Code, PlayArrow, Description, OpenInNew,
    Lightbulb, CheckCircle, ArrowBack, ArrowForward, Quiz
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useSnackbar } from "../../../context/SnackbarContext";
import { Copy, Check, Sparkles } from "lucide-react";

export default function TopicNotesViewer({ topic, onNextTopic, onPrevTopic, isFirst, isLast, onTakeQuiz, hideHeaderNav = false }) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const { showSnackbar } = useSnackbar();

    const [copiedIndex, setCopiedIndex] = useState(null);

    if (!topic) return null;

    const notesContent = topic.notesContent || "";
    const codeExamples = topic.codeExamples || [];
    const googleDocsUrl = topic.googleDocsUrl || "";

    const getOneCompilerLang = (langStr) => {
        const l = (langStr || "").toLowerCase().trim();
        if (l.includes("py") || l.includes("python")) return "python";
        if (l.includes("java") && !l.includes("script")) return "java";
        if (l.includes("cpp") || l.includes("c++")) return "cpp";
        if (l === "c") return "c";
        if (l.includes("sql")) return "sql";
        if (l.includes("php")) return "php";
        if (l.includes("cs") || l.includes("c#") || l.includes("csharp")) return "csharp";
        if (l.includes("html") || l.includes("markup")) return "html";
        if (l.includes("css")) return "css";
        return "javascript";
    };

    const handleOpenPlayground = (example) => {
        const lang = getOneCompilerLang(example.language || "html");
        const code = encodeURIComponent(example.code || "");
        const oneCompilerUrl = `https://onecompiler.com/embed/${lang}?code=${code}&theme=${isDark ? "dark" : "light"}`;
        window.open(oneCompilerUrl, "_blank", "noopener,noreferrer");
    };

    const handleCopyCode = (text, key) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(key);
        showSnackbar("Code copied to clipboard! 📋", "success");
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    // Helper to render formatted notes with Prism syntax highlighting & Framer Motion
    const renderFormattedNotes = (text) => {
        if (!text && !googleDocsUrl) {
            return (
                <Alert severity="info" sx={{ borderRadius: 3, my: 2 }}>
                    No written notes or Google Docs provided for this topic yet. You can watch the video lesson or attempt the topic quiz!
                </Alert>
            );
        }

        const lines = (text || "").split("\n");
        const elements = [];
        let inCodeBlock = false;
        let codeBuffer = [];
        let codeLang = "html";

        lines.forEach((line, idx) => {
            if (line.trim().startsWith("```")) {
                if (inCodeBlock) {
                    // End of code block
                    const blockCode = codeBuffer.join("\n");
                    const currentLang = codeLang;
                    const blockKey = `code-${idx}`;

                    elements.push(
                        <motion.div
                            key={blockKey}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Paper elevation={0} sx={{
                                my: 3,
                                borderRadius: 3.5,
                                overflow: "hidden",
                                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#334155"}`,
                                boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
                            }}>
                                <Box sx={{
                                    px: 2.5,
                                    py: 1.2,
                                    bgcolor: "#0F172A",
                                    borderBottom: "1px solid rgba(255,255,255,0.1)",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                }}>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#EF4444" }} />
                                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#F59E0B" }} />
                                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#10B981" }} />
                                        <Typography variant="caption" sx={{ color: "#38BDF8", fontWeight: 800, ml: 1.5, fontFamily: "monospace" }}>
                                            {currentLang.toUpperCase()}
                                        </Typography>
                                    </Stack>

                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Tooltip title="Copy code to clipboard">
                                            <IconButton
                                                size="small"
                                                onClick={() => handleCopyCode(blockCode, blockKey)}
                                                sx={{ color: "#94A3B8", "&:hover": { color: "#FFFFFF" } }}
                                            >
                                                {copiedIndex === blockKey ? <Check size={16} color="#10B981" /> : <Copy size={16} />}
                                            </IconButton>
                                        </Tooltip>

                                        <Button
                                            size="small"
                                            variant="contained"
                                            startIcon={<PlayArrow sx={{ fontSize: 14 }} />}
                                            onClick={() => handleOpenPlayground({ code: blockCode, language: currentLang, title: `Try It Yourself — ${topic.topicName}` })}
                                            sx={{ bgcolor: "#0056D2", textTransform: "none", fontSize: "0.74rem", fontWeight: 800, borderRadius: 2, px: 2 }}
                                        >
                                            Try It Yourself ⚡
                                        </Button>
                                    </Stack>
                                </Box>

                                {/* Syntax Highlighter */}
                                <SyntaxHighlighter
                                    language={getOneCompilerLang(currentLang)}
                                    style={vscDarkPlus}
                                    customStyle={{
                                        margin: 0,
                                        padding: "20px",
                                        fontSize: "0.88rem",
                                        lineHeight: "1.6",
                                        borderRadius: "0 0 14px 14px",
                                        background: "#090D16"
                                    }}
                                    showLineNumbers={true}
                                >
                                    {blockCode}
                                </SyntaxHighlighter>
                            </Paper>
                        </motion.div>
                    );
                    codeBuffer = [];
                    inCodeBlock = false;
                } else {
                    // Start of code block
                    inCodeBlock = true;
                    codeLang = line.replace("```", "").trim() || "html";
                }
            } else if (inCodeBlock) {
                codeBuffer.push(line);
            } else if (line.startsWith("# ")) {
                elements.push(<Typography key={idx} variant="h4" fontWeight={900} sx={{ mt: 3, mb: 1.5, color: isDark ? "#F8FAFC" : "#0F172A" }}>{line.replace("# ", "")}</Typography>);
            } else if (line.startsWith("## ")) {
                elements.push(<Typography key={idx} variant="h5" fontWeight={800} sx={{ mt: 3, mb: 1.5, color: isDark ? "#38BDF8" : "#0056D2" }}>{line.replace("## ", "")}</Typography>);
            } else if (line.startsWith("### ")) {
                elements.push(<Typography key={idx} variant="h6" fontWeight={700} sx={{ mt: 2.5, mb: 1, color: isDark ? "#E2E8F0" : "#1E293B" }}>{line.replace("### ", "")}</Typography>);
            } else if (line.startsWith("> Tip:") || line.startsWith("> Note:")) {
                elements.push(
                    <Alert key={idx} icon={<Lightbulb />} severity="info" sx={{ my: 2.5, borderRadius: 3, bgcolor: isDark ? "rgba(56, 189, 248, 0.12)" : "#E0F2FE", border: "1px solid #7DD3FC" }}>
                        <Typography variant="body2" fontWeight={600}>{line.replace(/^> (Tip:|Note:)/, "").trim()}</Typography>
                    </Alert>
                );
            } else if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
                elements.push(
                    <Box key={idx} sx={{ display: "flex", alignItems: "flex-start", gap: 1.2, my: 0.8, ml: 1 }}>
                        <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "primary.main", mt: 1.1, flexShrink: 0 }} />
                        <Typography variant="body1" sx={{ lineHeight: 1.7, color: isDark ? "#CBD5E1" : "#334155", fontSize: "0.96rem" }}>
                            {line.replace(/^[-*]\s+/, "")}
                        </Typography>
                    </Box>
                );
            } else if (line.trim() !== "") {
                elements.push(
                    <Typography key={idx} variant="body1" sx={{ my: 1.2, lineHeight: 1.8, color: isDark ? "#CBD5E1" : "#334155", fontSize: "0.98rem" }}>
                        {line}
                    </Typography>
                );
            }
        });

        return elements;
    };

    return (
        <Box sx={{ flex: 1 }}>
            {/* Header Title Bar */}
            {!hideHeaderNav && (
                <Paper elevation={0} sx={{
                    p: 3,
                    borderRadius: 3.5,
                    bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                    mb: 3,
                    boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,86,210,0.06)"
                }}>
                    <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} spacing={2}>
                        <Box>
                            <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                                <Chip label={`Lesson ${topic.order}`} color="primary" size="small" sx={{ fontWeight: 800 }} />
                                <Chip label="W3Schools Docs View" variant="outlined" size="small" sx={{ fontWeight: 700 }} />
                            </Stack>
                            <Typography variant="h5" fontWeight={900} sx={{ color: isDark ? "#FFFFFF" : "#0F172A" }}>
                                {topic.topicName} — Course Notes
                            </Typography>
                        </Box>

                        {googleDocsUrl && (
                            <Button
                                variant="contained"
                                color="primary"
                                startIcon={<Description />}
                                endIcon={<OpenInNew />}
                                href={googleDocsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{ bgcolor: "#0056D2", borderRadius: 2, textTransform: "none", fontWeight: 800, py: 1 }}
                            >
                                Open in Google Docs
                            </Button>
                        )}
                    </Stack>
                </Paper>
            )}

            {/* W3Schools-Style Documentation Content */}
            <Paper elevation={0} sx={{
                p: { xs: 2.5, md: 4 },
                borderRadius: 3.5,
                bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                mb: 3
            }}>
                {/* Render Text Notes */}
                {renderFormattedNotes(notesContent)}

                {/* Pre-configured Interactive Code Examples */}
                {codeExamples.length > 0 && (
                    <Box sx={{ mt: 4, pt: 3, borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"}` }}>
                        <Typography variant="h6" fontWeight={800} mb={2.5} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Code sx={{ color: "#0056D2" }} /> Interactive Code Playground Examples
                        </Typography>

                        <Stack spacing={3}>
                            {codeExamples.map((ex, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                                >
                                    <Paper elevation={0} sx={{
                                        p: 3,
                                        borderRadius: 3.5,
                                        bgcolor: isDark ? "#0F172A" : "#F8FAFC",
                                        border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "#CBD5E1"}`
                                    }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                                            <Typography variant="subtitle1" fontWeight={800}>
                                                {ex.title || `Example #${idx + 1}`}
                                            </Typography>

                                            <Stack direction="row" spacing={1}>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleCopyCode(ex.code, `ex-${idx}`)}
                                                    sx={{ color: "text.secondary" }}
                                                >
                                                    {copiedIndex === `ex-${idx}` ? <Check size={16} color="#10B981" /> : <Copy size={16} />}
                                                </IconButton>

                                                <Button
                                                    size="small"
                                                    variant="contained"
                                                    startIcon={<PlayArrow />}
                                                    onClick={() => handleOpenPlayground(ex)}
                                                    sx={{ bgcolor: "#0056D2", textTransform: "none", fontWeight: 800, borderRadius: 2 }}
                                                >
                                                    Try It Yourself ⚡
                                                </Button>
                                            </Stack>
                                        </Stack>

                                        {ex.description && (
                                            <Typography variant="body2" color="text.secondary" mb={2}>
                                                {ex.description}
                                            </Typography>
                                        )}

                                        <SyntaxHighlighter
                                            language={getOneCompilerLang(ex.language)}
                                            style={vscDarkPlus}
                                            customStyle={{
                                                margin: 0,
                                                padding: "16px",
                                                fontSize: "0.86rem",
                                                borderRadius: "12px",
                                                background: "#090D16"
                                            }}
                                            showLineNumbers={true}
                                        >
                                            {ex.code || ""}
                                        </SyntaxHighlighter>
                                    </Paper>
                                </motion.div>
                            ))}
                        </Stack>
                    </Box>
                )}
            </Paper>

            {/* Bottom Lesson & Quiz Navigation Controls */}
            {!hideHeaderNav && (
                <Paper elevation={0} sx={{
                    p: 2.5,
                    borderRadius: 3,
                    bgcolor: isDark ? "#1E293B" : "#FFFFFF",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#E2E8F0"}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2
                }}>
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        disabled={isFirst}
                        onClick={onPrevTopic}
                        sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
                    >
                        Previous Topic
                    </Button>

                    {onTakeQuiz && (
                        <Button
                            variant="contained"
                            color="secondary"
                            startIcon={<Quiz />}
                            onClick={onTakeQuiz}
                            sx={{ borderRadius: 2, textTransform: "none", fontWeight: 800, px: 3 }}
                        >
                            Take Topic Quiz (70%+ Benchmark)
                        </Button>
                    )}

                    <Button
                        variant="contained"
                        endIcon={<ArrowForward />}
                        disabled={isLast}
                        onClick={onNextTopic}
                        sx={{ bgcolor: "#0056D2", borderRadius: 2, textTransform: "none", fontWeight: 800 }}
                    >
                        Next Topic
                    </Button>
                </Paper>
            )}
        </Box>
    );
}
