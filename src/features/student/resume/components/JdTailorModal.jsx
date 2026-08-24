import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Stack,
  Chip,
  CircularProgress,
  Paper,
  Alert,
  Divider,
  IconButton,
  Tooltip,
  useTheme,
  alpha,
} from "@mui/material";
import {
  AutoAwesome,
  CheckCircle,
  Psychology,
  Code,
  Description,
  Close,
  ContentCopy,
} from "@mui/icons-material";
import { tailorResumeByJdApi } from "../services/resumeAiService";

export default function JdTailorModal({
  open,
  onClose,
  resumeData,
  onApplyTailoredData,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [jobTitle, setJobTitle] = useState(resumeData?.personalInfo?.title || "Full Stack Web Developer");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [tailoredResult, setTailoredResult] = useState(null);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      setError("Please paste a Job Description (JD) to analyze.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const result = await tailorResumeByJdApi(
        jobTitle,
        jobDescription,
        resumeData?.skills || []
      );
      setTailoredResult(result);
      setSelectedSkills(result.extractedSkills || []);
    } catch (err) {
      console.error("Failed to generate tailored resume:", err);
      setError("Failed to tailor resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleCopySummary = () => {
    if (tailoredResult?.tailoredSummary) {
      navigator.clipboard.writeText(tailoredResult.tailoredSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleApply = () => {
    if (!tailoredResult) return;

    onApplyTailoredData({
      jobTitle: tailoredResult.suggestedTitle || jobTitle,
      summary: tailoredResult.tailoredSummary,
      skills: selectedSkills,
    });

    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3.5,
          bgcolor: isDark ? "#0F172A" : "#FFFFFF",
          backgroundImage: "none",
          overflow: "hidden",
        },
      }}
    >
      {/* Executive Header */}
      <DialogTitle
        sx={{
          bgcolor: isDark ? "#1E293B" : "#F8FAFC",
          p: 2.5,
          px: 3,
          borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : theme.palette.divider}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2.5,
              background: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 14px rgba(124, 58, 237, 0.4)",
            }}
          >
            <Psychology fontSize="medium" />
          </Box>
          <Box>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="h6" fontWeight={900} letterSpacing="-0.01em">
                AI Job Description (JD) Tailor
              </Typography>
              <Chip
                label="Gemini Pro"
                size="small"
                sx={{
                  bgcolor: alpha(theme.palette.secondary.main, 0.15),
                  color: "secondary.main",
                  fontWeight: 800,
                  fontSize: "0.7rem",
                  height: 22,
                }}
              />
            </Stack>
            <Typography variant="caption" color="text.secondary">
              Paste the target job description. Gemini AI will match your summary & extract required ATS skills.
            </Typography>
          </Box>
        </Stack>

        <IconButton onClick={onClose} size="small" sx={{ color: "text.secondary" }}>
          <Close fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3, maxHeight: "75vh" }}>
        <Stack spacing={2.5} sx={{mt:3}}>
          {error && <Alert severity="warning" sx={{ borderRadius: 2 }}>{error}</Alert>}

          {/* Target Role Field */}
          <TextField
            fullWidth
            size="small"
            label="Target Job Title"
            placeholder="e.g. Python Developer, Senior React Engineer, Full Stack MERN Developer"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />

          {/* Job Description Textarea */}
          <Box>
            <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ display: "block", mb: 0.75 }}>
              Job Description (JD) Text:
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={6}
              // mt={2}
              placeholder="Paste responsibilities, required skills, and key requirements from the job posting..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2.5,
                  fontSize: "0.85rem",
                  fontFamily: "monospace",
                },
              }}
            />
          </Box>

          {/* AI Tailor Action Button */}
          <Button
            variant="contained"
            color="primary"
            fullWidth
            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <AutoAwesome />}
            onClick={handleGenerate}
            disabled={loading || !jobDescription.trim()}
            sx={{
              borderRadius: 2.5,
              py: 1.25,
              fontWeight: 800,
              fontSize: "0.92rem",
              textTransform: "none",
              background: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
              boxShadow: "0 6px 20px rgba(124, 58, 237, 0.35)",
              "&:hover": { background: "linear-gradient(135deg, #6D28D9 0%, #4338CA 100%)" },
            }}
          >
            {loading ? "Analyzing Job Description with Gemini AI..." : "✨ Generate AI Tailored Resume Profile"}
          </Button>

          {/* Tailored AI Results Card */}
          {tailoredResult && (
            <Paper
              elevation={0}
              sx={{
                p: 2.75,
                borderRadius: 3,
                bgcolor: isDark ? "#131b2e" : "#F8FAFC",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"}`,
                boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 2px 10px rgba(0,0,0,0.02)",
              }}
            >
              {/* Target Title */}
              <Box mb={2}>
                <Typography variant="caption" fontWeight={800} color="text.secondary" textTransform="uppercase" letterSpacing={0.5}>
                  Suggested Standard Role Title
                </Typography>
                <Typography variant="h6" fontWeight={800} color="primary">
                  {tailoredResult.suggestedTitle || jobTitle}
                </Typography>
              </Box>

              {/* Tailored Summary */}
              <Box mb={2.5}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
                  <Typography variant="subtitle2" fontWeight={800} color="secondary" sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <Description fontSize="small" /> Tailored Professional Summary:
                  </Typography>
                  <Tooltip title={copied ? "Copied!" : "Copy Summary"}>
                    <IconButton size="small" onClick={handleCopySummary}>
                      <ContentCopy fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: isDark ? "rgba(255,255,255,0.02)" : "#FFFFFF",
                    borderLeft: "4px solid #7C3AED",
                  }}
                >
                  <Typography variant="body2" sx={{ lineHeight: 1.65, color: isDark ? "#CBD5E1" : "#334155" }}>
                    "{tailoredResult.tailoredSummary}"
                  </Typography>
                </Paper>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Extracted Skills */}
              <Box mb={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="subtitle2" fontWeight={800} color="primary" sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <Code fontSize="small" /> Extracted Target Skills ({selectedSkills.length} selected):
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Click a tag to include/exclude
                  </Typography>
                </Stack>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {tailoredResult.extractedSkills?.map((sk) => {
                    const isSelected = selectedSkills.includes(sk);
                    return (
                      <Chip
                        key={sk}
                        label={sk}
                        size="small"
                        onClick={() => toggleSkill(sk)}
                        color={isSelected ? "primary" : "default"}
                        variant={isSelected ? "filled" : "outlined"}
                        sx={{
                          fontWeight: 700,
                          cursor: "pointer",
                          borderRadius: 2,
                        }}
                      />
                    );
                  })}
                </Box>
              </Box>

              {/* Suggested Project Achievements */}
              {tailoredResult.projectKeywords && (
                <Box>
                  <Divider sx={{ my: 1.5 }} />
                  <Typography variant="subtitle2" fontWeight={800} color="info.main" gutterBottom sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <AutoAwesome fontSize="small" /> Suggested Project Achievements for this JD:
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: "0.82rem", color: "text.secondary", lineHeight: 1.5 }}>
                    {tailoredResult.projectKeywords}
                  </Typography>
                </Box>
              )}
            </Paper>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2.5, px: 3, bgcolor: isDark ? "#1E293B" : "#F8FAFC", borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : theme.palette.divider}` }}>
        <Button onClick={onClose} sx={{ fontWeight: 700, textTransform: "none" }}>
          Cancel
        </Button>

        {tailoredResult && (
          <Button
            variant="contained"
            color="success"
            startIcon={<CheckCircle />}
            onClick={handleApply}
            sx={{
              borderRadius: 2.5,
              px: 3.5,
              py: 0.9,
              fontWeight: 900,
              textTransform: "none",
              boxShadow: "0 4px 14px rgba(16, 185, 129, 0.35)",
            }}
          >
            Apply Tailored Content to Resume
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
