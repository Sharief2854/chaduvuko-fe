import React, { useState } from "react";
import {
  Box,
  Paper,
  Stack,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tooltip,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Chip,
  useTheme,
  alpha,
} from "@mui/material";
import {
  PictureAsPdf,
  AutoAwesome,
  RestartAlt,
  Key,
  Verified,
  Fullscreen,
  Psychology,
} from "@mui/icons-material";
import html2pdf from "html2pdf.js";
import AtsScoreModal from "./AtsScoreModal";

export default function ResumeActionsBar({
  resumeData,
  template,
  onTemplateChange,
  onReset,
  geminiApiKey,
  onSaveGeminiKey,
  onOpenPdfView,
  onOpenJdTailor,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [atsOpen, setAtsOpen] = useState(false);
  const [keyDialogOpen, setKeyDialogOpen] = useState(false);
  const [keyInput, setKeyInput] = useState(geminiApiKey || "");
  const [exportingPdf, setExportingPdf] = useState(false);

  const handleDownloadPdf = async () => {
    const element = document.getElementById("printable-resume-document");
    if (!element) return;

    setExportingPdf(true);
    const fullName = resumeData?.personalInfo?.fullName || "Student";
    const fileName = `${fullName.trim().replace(/\s+/g, "_")}_Resume.pdf`;

    const opt = {
      margin: 0,
      filename: fileName,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["avoid-all", "css", "legacy"] },
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error("PDF Export error:", err);
    } finally {
      setExportingPdf(false);
    }
  };

  const handleSaveKey = () => {
    onSaveGeminiKey(keyInput.trim());
    setKeyDialogOpen(false);
  };

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          p: 2,
          px: 2.5,
          borderRadius: 3,
          bgcolor: isDark ? "#131b2e" : "#FFFFFF",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
          boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.03)",
          mb: 2,
        }}
      >
        {/* Top Row: Title & Action Check Button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
            mb: 2,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="subtitle1" fontWeight={900} letterSpacing="-0.01em">
              AI Resume Studio
            </Typography>
            <Chip
              icon={<Verified sx={{ fontSize: "13px !important" }} />}
              label="Pro ATS"
              size="small"
              color="primary"
              sx={{ fontWeight: 800, fontSize: "0.7rem", height: 22, borderRadius: 1.5 }}
            />
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            {/* AI ATS Check Trigger Button */}
            <Button
              variant="outlined"
              size="small"
              onClick={() => setAtsOpen(true)}
              startIcon={<AutoAwesome sx={{ fontSize: "15px !important" }} />}
              sx={{
                borderRadius: 2.5,
                px: 1.75,
                py: 0.5,
                fontSize: "0.78rem",
                borderColor: "secondary.main",
                color: "secondary.main",
                fontWeight: 800,
                textTransform: "none",
                "&:hover": {
                  bgcolor: alpha(theme.palette.secondary.main, 0.08),
                  borderColor: "secondary.dark",
                },
              }}
            >
              Check ATS Score with AI
            </Button>

            <Tooltip title="Configure custom Gemini API key">
              <Button
                variant="text"
                size="small"
                startIcon={<Key sx={{ fontSize: 14 }} />}
                onClick={() => setKeyDialogOpen(true)}
                color={geminiApiKey ? "success" : "inherit"}
                sx={{ fontSize: "0.75rem", textTransform: "none", fontWeight: 700, minWidth: "auto", px: 1 }}
              >
                {geminiApiKey ? "Key ✓" : "Key"}
              </Button>
            </Tooltip>

            <Tooltip title="Reset resume draft">
              <Button
                variant="text"
                color="error"
                size="small"
                startIcon={<RestartAlt sx={{ fontSize: 14 }} />}
                onClick={onReset}
                sx={{ fontSize: "0.75rem", textTransform: "none", fontWeight: 600, minWidth: "auto", px: 1 }}
              >
                Reset
              </Button>
            </Tooltip>
          </Stack>
        </Box>

        {/* Middle Row: Full Width Template Selector */}
        <FormControl size="small" fullWidth sx={{ mb: 1.75 }}>
          <InputLabel id="template-select-label">Choose Resume Template</InputLabel>
          <Select
            labelId="template-select-label"
            value={template || "classic"}
            label="Choose Resume Template"
            onChange={(e) => onTemplateChange(e.target.value)}
            sx={{
              borderRadius: 2.5,
              fontWeight: 700,
              bgcolor: isDark ? "rgba(255,255,255,0.03)" : "#F8FAFC",
            }}
          >
            <MenuItem value="classic">📄 Classic ATS Template</MenuItem>
            <MenuItem value="modern">💼 Modern 2-Column Sidebar</MenuItem>
            <MenuItem value="minimalist">⚡ Minimalist Tech Stack</MenuItem>
            <MenuItem value="executive">🏛️ Executive Corporate</MenuItem>
            <MenuItem value="creative">🎨 Creative Developer</MenuItem>
          </Select>
        </FormControl>

        {/* Action Buttons Row: AI Tailor, Full Screen & Export PDF */}
        <Stack direction="row" spacing={1.25} alignItems="center">
          {onOpenJdTailor && (
            <Button
              variant="contained"
              color="secondary"
              size="small"
              fullWidth
              startIcon={<Psychology />}
              onClick={onOpenJdTailor}
              sx={{
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 800,
                py: 0.8,
                fontSize: "0.8rem",
                background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
                boxShadow: "0 4px 14px rgba(124, 58, 237, 0.25)",
              }}
            >
              AI Tailor to JD
            </Button>
          )}

          {onOpenPdfView && (
            <Button
              variant="outlined"
              color="info"
              size="small"
              fullWidth
              startIcon={<Fullscreen />}
              onClick={onOpenPdfView}
              sx={{
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 700,
                py: 0.8,
                fontSize: "0.8rem",
                whiteSpace: "nowrap",
                px: 2,
              }}
            >
              Full Screen
            </Button>
          )}

          <Button
            variant="contained"
            color="primary"
            size="small"
            fullWidth
            startIcon={exportingPdf ? <CircularProgress size={14} color="inherit" /> : <PictureAsPdf />}
            onClick={handleDownloadPdf}
            disabled={exportingPdf}
            sx={{
              borderRadius: 2.5,
              py: 0.8,
              fontSize: "0.8rem",
              fontWeight: 800,
              textTransform: "none",
              background: "linear-gradient(135deg, #0056D2 0%, #003C96 100%)",
              boxShadow: "0 4px 14px rgba(0, 86, 210, 0.3)",
              "&:hover": { background: "linear-gradient(135deg, #0045A8 0%, #002D72 100%)" },
            }}
          >
            {exportingPdf ? "Exporting..." : "Export PDF"}
          </Button>
        </Stack>
      </Paper>

      {/* ATS Modal */}
      <AtsScoreModal open={atsOpen} onClose={() => setAtsOpen(false)} resumeData={resumeData} />

      {/* Gemini Key Config Dialog */}
      <Dialog open={keyDialogOpen} onClose={() => setKeyDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Configure Google Gemini API Key</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Paste your free Google Gemini API key from Google AI Studio to enable live custom AI prompts. Leave empty to use the system default API key.
          </Typography>
          <TextField
            fullWidth
            size="small"
            label="Gemini API Key"
            placeholder="AIzaSy..."
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setKeyDialogOpen(false)} sx={{ fontWeight: 700 }}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveKey} sx={{ fontWeight: 800, borderRadius: 2 }}>
            Save Key
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
