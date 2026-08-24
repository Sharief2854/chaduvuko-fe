import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Stack,
  LinearProgress,
  Chip,
  Divider,
  Paper,
  CircularProgress,
  IconButton,
  useTheme,
  alpha,
} from "@mui/material";
import {
  AutoAwesome,
  CheckCircle,
  Warning,
  Error as ErrorIcon,
  Close,
  TrendingUp,
  Lightbulb,
  LabelImportant,
} from "@mui/icons-material";
import { auditResumeAtsWithAiApi } from "../services/resumeAiService";

export default function AtsScoreModal({ open, onClose, resumeData }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [loadingAi, setLoadingAi] = useState(false);
  const [aiAuditResult, setAiAuditResult] = useState(null);

  const runAiAudit = async () => {
    setLoadingAi(true);
    try {
      const result = await auditResumeAtsWithAiApi(resumeData);
      setAiAuditResult(result);
    } catch (e) {
      console.error("AI ATS audit failed:", e);
    } finally {
      setLoadingAi(false);
    }
  };

  useEffect(() => {
    if (open) {
      runAiAudit();
    } else {
      setAiAuditResult(null);
    }
  }, [open]);

  const activeScore = aiAuditResult?.score || 0;
  const activeBreakdown = aiAuditResult?.breakdown || [];
  const activeInstructions = aiAuditResult?.aiInstructions || [];
  const activeStrengths = aiAuditResult?.strengths || [];
  const missingKeywords = aiAuditResult?.missingKeywords || [];

  const getScoreColor = (s) => {
    if (s >= 80) return "success.main";
    if (s >= 60) return "warning.main";
    return "error.main";
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3.5,
          bgcolor: isDark ? "#0F172A" : "#FFFFFF",
          backgroundImage: "none",
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          bgcolor: isDark ? "#1E293B" : "#F8FAFC",
          p: 2.5,
          borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : theme.palette.divider}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              p: 1,
              borderRadius: 2,
              background: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
              color: "#FFFFFF",
              display: "flex",
              boxShadow: "0 4px 12px rgba(124, 58, 237, 0.35)",
            }}
          >
            <AutoAwesome fontSize="small" />
          </Box>
          <Box>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="h6" fontWeight={800}>
                AI ATS Resume Scanner
              </Typography>
              <Chip
                label="Gemini AI Engine"
                size="small"
                color="secondary"
                sx={{ fontWeight: 800, fontSize: "0.68rem", height: 20 }}
              />
            </Stack>
            <Typography variant="caption" color="text.secondary">
              Real-time ATS parsing, score audit, and AI optimization instructions.
            </Typography>
          </Box>
        </Stack>

        <IconButton size="small" onClick={onClose} sx={{ color: "text.secondary" }}>
          <Close fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3, maxHeight: "72vh", overflowY: "auto" }}>
        {loadingAi && !aiAuditResult ? (
          <Stack spacing={2.5} alignItems="center" justifyContent="center" py={6}>
            <CircularProgress size={44} color="secondary" />
            <Box textAlign="center">
              <Typography variant="subtitle1" fontWeight={800} gutterBottom>
                Analyzing Resume with Google Gemini AI...
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360 }}>
                Evaluating ATS keywords, structure, readability, and technical metrics.
              </Typography>
            </Box>
          </Stack>
        ) : (
          aiAuditResult && (
            <>
              {/* Score Header Card */}
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  textAlign: "center",
                  background: isDark
                    ? "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)"
                    : "linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : theme.palette.divider}`,
                  mb: 2.5,
                }}
              >
                <Typography variant="caption" fontWeight={800} color="text.secondary" textTransform="uppercase" letterSpacing={1}>
                  ATS Compatibility Rating
                </Typography>

                <Typography variant="h2" fontWeight={900} sx={{ color: getScoreColor(activeScore), my: 0.5 }}>
                  {activeScore}
                  <Typography component="span" variant="h5" color="text.secondary" fontWeight={700}>
                    /100
                  </Typography>
                </Typography>

                {aiAuditResult?.verdict && (
                  <Typography variant="subtitle2" fontWeight={800} color="text.primary" mb={1.5}>
                    {aiAuditResult.verdict}
                  </Typography>
                )}

                <LinearProgress
                  variant={loadingAi ? "indeterminate" : "determinate"}
                  value={activeScore}
                  sx={{
                    height: 10,
                    borderRadius: 5,
                    bgcolor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
                    "& .MuiLinearProgress-bar": {
                      bgcolor: getScoreColor(activeScore),
                    },
                  }}
                />
              </Paper>

              {/* AI Actionable Instructions Box */}
              {activeInstructions.length > 0 && (
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 3,
                    bgcolor: isDark ? "#131b2e" : "#F5F3FF",
                    border: `1px solid ${isDark ? "rgba(124, 58, 237, 0.3)" : alpha(theme.palette.secondary.main, 0.25)}`,
                    mb: 2.5,
                  }}
                >
                  <Typography variant="subtitle2" fontWeight={900} color="secondary.main" mb={1.5} sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <Lightbulb fontSize="small" /> AI Instructions to Boost ATS Score:
                  </Typography>

                  <Stack spacing={1}>
                    {activeInstructions.map((instruction, idx) => (
                      <Box key={idx} sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                        <Box
                          sx={{
                            width: 20,
                            height: 20,
                            borderRadius: "50%",
                            bgcolor: "secondary.main",
                            color: "#FFFFFF",
                            fontSize: "0.72rem",
                            fontWeight: 800,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            mt: 0.2,
                          }}
                        >
                          {idx + 1}
                        </Box>
                        <Typography variant="body2" color="text.primary" sx={{ fontSize: "0.84rem", lineHeight: 1.55 }}>
                          {instruction}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Paper>
              )}

              {/* Missing Target Keywords Chips */}
              {missingKeywords.length > 0 && (
                <Box sx={{ mb: 2.5 }}>
                  <Typography variant="subtitle2" fontWeight={800} color="warning.main" mb={1} sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <LabelImportant fontSize="small" /> Missing Keywords Detected by AI:
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                    {missingKeywords.map((kw, i) => (
                      <Chip
                        key={i}
                        label={`+ Add ${kw}`}
                        size="small"
                        color="warning"
                        variant="outlined"
                        sx={{ fontWeight: 700, borderRadius: 1.5 }}
                      />
                    ))}
                  </Box>
                </Box>
              )}

              {/* AI Strengths */}
              {activeStrengths.length > 0 && (
                <Box sx={{ mb: 2.5 }}>
                  <Typography variant="subtitle2" fontWeight={800} color="success.main" mb={1} sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <TrendingUp fontSize="small" /> AI-Detected Strengths:
                  </Typography>
                  <Stack spacing={0.75}>
                    {activeStrengths.map((str, idx) => (
                      <Paper
                        key={idx}
                        variant="outlined"
                        sx={{
                          p: 1.25,
                          px: 1.75,
                          borderRadius: 2,
                          bgcolor: isDark ? "rgba(16, 185, 129, 0.05)" : "#F0FDF4",
                          borderColor: alpha(theme.palette.success.main, 0.25),
                        }}
                      >
                        <Typography variant="caption" fontWeight={700} color="text.primary">
                          ✓ {str}
                        </Typography>
                      </Paper>
                    ))}
                  </Stack>
                </Box>
              )}

              {/* Section Breakdown */}
              <Typography variant="subtitle2" fontWeight={800} mb={1.5}>
                Section-by-Section ATS Breakdown:
              </Typography>

              <Stack spacing={1.25}>
                {activeBreakdown.map((item, idx) => (
                  <Paper
                    key={idx}
                    variant="outlined"
                    sx={{
                      p: 1.25,
                      px: 2,
                      borderRadius: 2,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      bgcolor: isDark ? "#182238" : "#FAFAFA",
                      borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                    }}
                  >
                    <Typography variant="body2" fontWeight={700}>
                      {item.category}
                    </Typography>

                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography variant="caption" fontWeight={800}>
                        {item.score} / {item.max} pts
                      </Typography>
                      {item.status === "pass" ? (
                        <CheckCircle sx={{ fontSize: 18, color: "success.main" }} />
                      ) : item.status === "warn" ? (
                        <Warning sx={{ fontSize: 18, color: "warning.main" }} />
                      ) : (
                        <ErrorIcon sx={{ fontSize: 18, color: "error.main" }} />
                      )}
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </>
          )
        )}
      </DialogContent>

      <DialogActions sx={{ p: 2, px: 3, bgcolor: isDark ? "#1E293B" : "#F8FAFC", borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : theme.palette.divider}` }}>
        <Button
          variant="outlined"
          size="small"
          startIcon={loadingAi ? <CircularProgress size={14} /> : <AutoAwesome />}
          onClick={runAiAudit}
          disabled={loadingAi}
          sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
        >
          {loadingAi ? "Auditing with AI..." : "Re-Scan with AI"}
        </Button>

        <Button variant="contained" onClick={onClose} sx={{ borderRadius: 2, px: 3, fontWeight: 800, textTransform: "none" }}>
          Close Audit
        </Button>
      </DialogActions>
    </Dialog>
  );
}
