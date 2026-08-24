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
import { FolderSpecial, Add, Delete, AutoAwesome } from "@mui/icons-material";
import { enhanceAiBulletPoint } from "../../services/resumeAiService";

export default function ProjectsForm({
  projects = [],
  geminiApiKey,
  onAdd,
  onUpdate,
  onRemove,
}) {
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
        p: 3.5,
        borderRadius: 3,
        bgcolor: isDark ? "#131b2e" : "#FFFFFF",
        border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : theme.palette.divider}`,
        mb: 3,
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2.5} flexWrap="wrap" gap={1.5}>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Avatar sx={{ bgcolor: alpha(theme.palette.info.main, 0.15), color: "info.main", width: 44, height: 44 }}>
            <FolderSpecial fontSize="medium" />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={800}>
              Step 4: Projects & Capstone Work
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Practical web apps, GitHub repos, live Vercel deployments, and personal software projects.
            </Typography>
          </Box>
        </Stack>

        <Button
          variant="contained"
          size="small"
          startIcon={<Add />}
          onClick={() => onAdd()}
          sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}
        >
          Add Custom Project
        </Button>
      </Stack>

      <Stack spacing={2.5}>
        {projects.map((proj, index) => (
          <Paper
            key={proj.id}
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 2.5,
              borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)",
              bgcolor: isDark ? "#182238" : "#F8FAFC",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
              <Typography variant="subtitle2" fontWeight={800} color="primary">
                Project #{index + 1}
              </Typography>
              {projects.length > 1 && (
                <IconButton size="small" color="error" onClick={() => onRemove(proj.id)}>
                  <Delete fontSize="small" />
                </IconButton>
              )}
            </Stack>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Project Title"
                  value={proj.title || ""}
                  onChange={(e) => onUpdate(proj.id, "title", e.target.value)}
                  size="small"
                  placeholder="e.g. Chaduvuko LMS Platform"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Technologies / Tech Stack"
                  value={proj.techStack || ""}
                  onChange={(e) => onUpdate(proj.id, "techStack", e.target.value)}
                  size="small"
                  placeholder="e.g. React, Node.js, MongoDB, Material UI"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="GitHub Repository URL"
                  value={proj.githubUrl || ""}
                  onChange={(e) => onUpdate(proj.id, "githubUrl", e.target.value)}
                  size="small"
                  placeholder="https://github.com/username/project"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Live App / Vercel URL"
                  value={proj.liveUrl || ""}
                  onChange={(e) => onUpdate(proj.id, "liveUrl", e.target.value)}
                  size="small"
                  placeholder="https://project.vercel.app"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.75}>
                  <Typography variant="caption" fontWeight={700} color="text.secondary">
                    Project Architecture & Achievements
                  </Typography>
                  <Button
                    size="small"
                    startIcon={enhancingId === proj.id ? <CircularProgress size={12} /> : <AutoAwesome />}
                    onClick={() => handleEnhanceDescription(proj.id, proj.description)}
                    disabled={enhancingId === proj.id || !proj.description}
                    sx={{ textTransform: "none", fontSize: "0.78rem", fontWeight: 800, color: "secondary.main" }}
                  >
                    ✨ AI Enhance Bullet Point
                  </Button>
                </Stack>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  value={proj.description || ""}
                  onChange={(e) => onUpdate(proj.id, "description", e.target.value)}
                  size="small"
                  placeholder="Describe core features, architecture patterns, and technical highlights..."
                />
              </Grid>
            </Grid>
          </Paper>
        ))}
      </Stack>
    </Paper>
  );
}
