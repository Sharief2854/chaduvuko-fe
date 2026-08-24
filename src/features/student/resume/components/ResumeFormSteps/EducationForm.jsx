import React from "react";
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
  useTheme,
  alpha,
} from "@mui/material";
import { School, Add, Delete } from "@mui/icons-material";

export default function EducationForm({ education = [], onAdd, onUpdate, onRemove }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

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
          <Avatar sx={{ bgcolor: alpha(theme.palette.success.main, 0.15), color: "success.main", width: 40, height: 40 }}>
            <School fontSize="small" />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Education & Qualifications
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Your degree, institution, graduation timeline, and score/CGPA.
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
          Add Education
        </Button>
      </Stack>

      <Stack spacing={2.5}>
        {education.map((item, index) => (
          <Paper
            key={item.id}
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
                Education #{index + 1}
              </Typography>
              {education.length > 1 && (
                <IconButton size="small" color="error" onClick={() => onRemove(item.id)}>
                  <Delete fontSize="small" />
                </IconButton>
              )}
            </Stack>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Degree / Qualification"
                  value={item.degree || ""}
                  onChange={(e) => onUpdate(item.id, "degree", e.target.value)}
                  size="small"
                  placeholder="e.g. B.Tech in CSE"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Institution / College"
                  value={item.institution || ""}
                  onChange={(e) => onUpdate(item.id, "institution", e.target.value)}
                  size="small"
                  placeholder="e.g. JNTU Hyderabad"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  label="Location"
                  value={item.location || ""}
                  onChange={(e) => onUpdate(item.id, "location", e.target.value)}
                  size="small"
                  placeholder="e.g. Hyderabad"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  label="Year / Period"
                  value={item.year || ""}
                  onChange={(e) => onUpdate(item.id, "year", e.target.value)}
                  size="small"
                  placeholder="e.g. 2021 - 2025"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  label="Score / CGPA"
                  value={item.gpa || ""}
                  onChange={(e) => onUpdate(item.id, "gpa", e.target.value)}
                  size="small"
                  placeholder="e.g. 8.5 CGPA / 85%"
                />
              </Grid>
            </Grid>
          </Paper>
        ))}
      </Stack>
    </Paper>
  );
}
