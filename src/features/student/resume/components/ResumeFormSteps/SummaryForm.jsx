import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Paper,
  Stack,
  Avatar,
  Button,
  CircularProgress,
  useTheme,
  alpha,
} from "@mui/material";
import { AutoAwesome, Description } from "@mui/icons-material";
import { generateAiSummary } from "../../services/resumeAiService";

export default function SummaryForm({ summary, targetRole, skills, geminiApiKey, onChange }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [generating, setGenerating] = useState(false);

  const handleAiGenerate = async () => {
    setGenerating(true);
    try {
      const generated = await generateAiSummary(targetRole || "Full Stack Developer", skills, geminiApiKey);
      onChange(generated);
    } catch (e) {
      console.error("AI Generation error:", e);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        bgcolor: isDark ? "#131b2e" : "#FFFFFF",
        border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : theme.palette.divider}`,
        mb: 3,
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Avatar sx={{ bgcolor: alpha(theme.palette.secondary.main, 0.15), color: "secondary.main", width: 40, height: 40 }}>
            <Description fontSize="small" />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Professional Summary
            </Typography>
            <Typography variant="caption" color="text.secondary">
              A 2-3 sentence overview highlighting your technical strengths and career target.
            </Typography>
          </Box>
        </Stack>

        <Button
          variant="contained"
          size="small"
          startIcon={generating ? <CircularProgress size={16} color="inherit" /> : <AutoAwesome />}
          onClick={handleAiGenerate}
          disabled={generating}
          sx={{
            background: "linear-gradient(135deg, #7C3AED 0%, #0056D2 100%)",
            color: "white",
            fontWeight: 700,
            textTransform: "none",
            borderRadius: 2,
            px: 2,
            boxShadow: "0 4px 14px rgba(124, 58, 237, 0.3)",
          }}
        >
          {generating ? "Generating AI Summary..." : "✨ AI Generate Summary"}
        </Button>
      </Stack>

      <TextField
        fullWidth
        multiline
        rows={3}
        value={summary || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. Dedicated Full Stack Web Developer proficient in React, Node.js, and Express..."
        size="small"
      />
    </Paper>
  );
}
