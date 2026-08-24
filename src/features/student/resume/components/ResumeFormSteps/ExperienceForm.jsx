import React, { useState } from "react";
import {
  Box,
  TextField,
  Grid,
  Typography,
  Paper,
  Stack,
  Avatar,
  Button,
  IconButton,
  CircularProgress,
  useTheme,
  alpha,
} from "@mui/material";
import { Work, Add, Delete, AutoAwesome } from "@mui/icons-material";
import { enhanceAiBulletPoint } from "../../services/resumeAiService";

export default function ExperienceForm({ experience = [], geminiApiKey, onAdd, onUpdate, onRemove }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [enhancingId, setEnhancingId] = useState(null);

  const handleEnhanceDescription = async (id, currentText) => {
    if (!currentText) return;
    setEnhancingId(id);
    try {
      const enhanced = await enhanceAiBulletPoint(currentText, geminiApiKey);
      onUpdate(id, "description", enhanced);
    } catch (e) {
      console.error("AI enhancement failed:", e);
    } finally {
      setEnhancingId(null);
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
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2.5}>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Avatar sx={{ bgcolor: alpha(theme.palette.error.main, 0.15), color: "error.main", width: 40, height: 40 }}>
            <Work fontSize="small" />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Work & Internship Experience
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Internships, freelance roles, certifications, or software engineering positions.
            </Typography>
          </Box>
        </Stack>

        <Button
          variant="outlined"
          size="small"
          startIcon={<Add />}
          onClick={onAdd}
          sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
        >
          Add Experience
        </Button>
      </Stack>

      <Stack spacing={2.5}>
        {experience.map((exp, index) => (
          <Paper
            key={exp.id}
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 2.5,
              borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)",
              bgcolor: isDark ? "#182238" : "#F8FAFC",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
              <Typography variant="subtitle2" fontWeight={700} color="primary">
                Experience / Role #{index + 1}
              </Typography>
              {experience.length > 0 && (
                <IconButton size="small" color="error" onClick={() => onRemove(exp.id)}>
                  <Delete fontSize="small" />
                </IconButton>
              )}
            </Stack>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Role / Title"
                  value={exp.role || ""}
                  onChange={(e) => onUpdate(exp.id, "role", e.target.value)}
                  size="small"
                  placeholder="e.g. Web Development Intern"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Company / Organization"
                  value={exp.company || ""}
                  onChange={(e) => onUpdate(exp.id, "company", e.target.value)}
                  size="small"
                  placeholder="e.g. Codegnan IT Solutions"
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Duration / Timeline"
                  value={exp.duration || ""}
                  onChange={(e) => onUpdate(exp.id, "duration", e.target.value)}
                  size="small"
                  placeholder="e.g. Jun 2024 - Sep 2024"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.75}>
                  <Typography variant="caption" fontWeight={600} color="text.secondary">
                    Responsibilities & Achievements
                  </Typography>
                  <Button
                    size="small"
                    startIcon={enhancingId === exp.id ? <CircularProgress size={12} /> : <AutoAwesome />}
                    onClick={() => handleEnhanceDescription(exp.id, exp.description)}
                    disabled={enhancingId === exp.id || !exp.description}
                    sx={{ textTransform: "none", fontSize: "0.75rem", fontWeight: 700 }}
                  >
                    ✨ AI Polish Bullet
                  </Button>
                </Stack>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  value={exp.description || ""}
                  onChange={(e) => onUpdate(exp.id, "description", e.target.value)}
                  size="small"
                  placeholder="e.g. Engineered responsive UI components in React, integrated backend REST APIs..."
                />
              </Grid>
            </Grid>
          </Paper>
        ))}
      </Stack>
    </Paper>
  );
}
