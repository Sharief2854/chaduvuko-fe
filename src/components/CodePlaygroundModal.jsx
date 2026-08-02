import React, { useRef, useEffect } from "react";
import {
    Dialog, DialogTitle, DialogContent, Box, Typography,
    Stack, IconButton, Chip, useTheme, alpha
} from "@mui/material";
import { Close, Code, OpenInNew } from "@mui/icons-material";

export default function CodePlaygroundModal({ open, onClose, initialCode = "", language = "html", title = "Try It Yourself Example" }) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const iframeRef = useRef(null);

    // Map language string to OneCompiler language identifier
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

    const oneCompilerLang = getOneCompilerLang(language);

    // OneCompiler Embed URL with pre-populated code via URL query parameter
    const oneCompilerEmbedUrl = `https://onecompiler.com/embed/${oneCompilerLang}?code=${encodeURIComponent(initialCode || "")}&theme=${isDark ? "dark" : "light"}&hideLanguageSelection=false&listenToEvents=true`;

    // Send code to OneCompiler via postMessage when iframe finishes loading
    const handleIframeLoad = () => {
        if (iframeRef.current && iframeRef.current.contentWindow) {
            iframeRef.current.contentWindow.postMessage({
                eventType: "populateCode",
                language: oneCompilerLang,
                code: initialCode
            }, "*");
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xl"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: { xs: 2, md: 3.5 },
                    bgcolor: isDark ? "#0F172A" : "#FFFFFF",
                    overflow: "hidden",
                    height: "92vh",
                    maxHeight: "92vh",
                    m: { xs: 1, sm: 2 },
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 24px 48px rgba(0,0,0,0.4)"
                }
            }}
        >
            {/* Modal Header */}
            <DialogTitle sx={{
                p: 1.5,
                px: { xs: 2, sm: 3 },
                flexShrink: 0,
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
                        <Typography variant="h6" fontWeight={800} lineHeight={1.2} sx={{ fontSize: { xs: "0.95rem", sm: "1.25rem" } }}>
                            {title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ display: { xs: "none", sm: "block" } }}>
                            Powered by OneCompiler — Supports Python, Java, C++, SQL, HTML & JavaScript
                        </Typography>
                    </Box>
                </Stack>

                <Stack direction="row" spacing={1.5} alignItems="center">
                    <Chip label={oneCompilerLang.toUpperCase()} size="small" color="primary" sx={{ fontWeight: 800, borderRadius: 1.5 }} />
                    <IconButton
                        onClick={() => window.open(oneCompilerEmbedUrl, "_blank", "noopener,noreferrer")}
                        size="small"
                        title="Open Fullscreen in New Tab"
                        sx={{ color: "#0056D2" }}
                    >
                        <OpenInNew />
                    </IconButton>
                    <IconButton onClick={onClose} size="small" sx={{ color: "text.secondary" }}>
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>

            {/* OneCompiler iframe — force re-mount via key when initialCode/language changes */}
            <DialogContent sx={{ p: 0, flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <iframe
                    ref={iframeRef}
                    key={`${oneCompilerLang}-${encodeURIComponent(initialCode.slice(0, 30))}`}
                    title="OneCompiler Playground"
                    src={oneCompilerEmbedUrl}
                    onLoad={handleIframeLoad}
                    style={{ border: "none", width: "100%", height: "100%", flex: 1 }}
                    allow="clipboard-write; clipboard-read"
                />
            </DialogContent>
        </Dialog>
    );
}
