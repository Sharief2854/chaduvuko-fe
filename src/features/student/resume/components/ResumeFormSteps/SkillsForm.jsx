import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Paper,
  Stack,
  Avatar,
  Chip,
  Button,
  Divider,
  Grid,
  useTheme,
  alpha,
} from "@mui/material";
import { Code, Add, AutoAwesome, CheckCircle } from "@mui/icons-material";
import { SKILL_CATEGORY_SUGGESTIONS } from "../../services/resumeAiService";

const PRESET_STACKS = {
  "MERN Stack": ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript (ES6+)", "REST APIs", "Git"],
  "Frontend Developer": ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Material UI", "Tailwind CSS", "Redux", "Axios"],
  "Java Developer": ["Java", "Spring Boot", "SQL", "PostgreSQL", "REST APIs", "Object-Oriented Programming (OOP)", "Git"],
  "Python Full Stack": ["Python", "Django", "JavaScript", "HTML5", "CSS3", "SQL", "Git", "REST APIs"],
};

export default function SkillsForm({ skills = [], onAdd, onRemove }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [newSkillInput, setNewSkillInput] = useState("");

  const handleAddInput = (e) => {
    if (e.key === "Enter" || e.type === "click") {
      e.preventDefault();
      if (newSkillInput.trim()) {
        onAdd(newSkillInput.trim());
        setNewSkillInput("");
      }
    }
  };

  const handleAddPreset = (presetSkills) => {
    presetSkills.forEach((s) => onAdd(s));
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
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <Avatar sx={{ bgcolor: alpha(theme.palette.warning.main, 0.15), color: "warning.main", width: 44, height: 44 }}>
          <Code fontSize="medium" />
        </Avatar>
        <Box>
          <Typography variant="h6" fontWeight={800}>
            Step 2: Technical Skills & Stack
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Select or type programming languages, frameworks, tools, and databases.
          </Typography>
        </Box>
      </Stack>

      {/* Quick Preset Stack Adders */}
      <Box sx={{ mb: 3, p: 2, borderRadius: 2.5, bgcolor: isDark ? "#182238" : "#F8FAFC", border: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}` }}>
        <Typography variant="caption" fontWeight={700} color="primary" sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}>
          <AutoAwesome sx={{ fontSize: 15 }} /> AI One-Click Tech Stack Presets:
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {Object.entries(PRESET_STACKS).map(([stackName, stackSkills]) => (
            <Button
              key={stackName}
              variant="outlined"
              size="small"
              onClick={() => handleAddPreset(stackSkills)}
              sx={{
                borderRadius: 2,
                fontSize: "0.78rem",
                textTransform: "none",
                fontWeight: 700,
                borderColor: alpha(theme.palette.primary.main, 0.3),
                "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.08) },
              }}
            >
              + Add {stackName} Skills
            </Button>
          ))}
        </Stack>
      </Box>

      {/* Custom Input */}
      <Stack direction="row" spacing={1.5} mb={3}>
        <TextField
          fullWidth
          size="small"
          label="Add Skill (Press Enter)"
          placeholder="e.g. React.js, Express, Docker, PostgreSQL"
          value={newSkillInput}
          onChange={(e) => setNewSkillInput(e.target.value)}
          onKeyDown={handleAddInput}
        />
        <Button variant="contained" size="small" onClick={handleAddInput} sx={{ px: 3, fontWeight: 700, borderRadius: 2 }}>
          Add Skill
        </Button>
      </Stack>

      {/* Current Skill Badges */}
      <Typography variant="subtitle2" fontWeight={800} mb={1.5}>
        Selected Skills ({skills.length}):
      </Typography>
      {skills.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic", mb: 3 }}>
          No skills added yet. Select from AI suggestions below or type a skill above.
        </Typography>
      ) : (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
          {skills.map((skill) => (
            <Chip
              key={skill}
              label={skill}
              onDelete={() => onRemove(skill)}
              color="primary"
              variant="filled"
              sx={{ fontWeight: 700, borderRadius: 2, px: 0.5 }}
            />
          ))}
        </Box>
      )}

      <Divider sx={{ mb: 2.5 }} />

      {/* Categorized AI Suggestions */}
      <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1.5 }}>
        <AutoAwesome sx={{ fontSize: 14, color: "secondary.main" }} /> AI Recommended Skill Tags (Click to toggle):
      </Typography>

      <Grid container spacing={2}>
        {Object.entries(SKILL_CATEGORY_SUGGESTIONS).map(([category, items]) => (
          <Grid size={{ xs: 12, sm: 4 }} key={category}>
            <Typography variant="caption" fontWeight={700} color="primary" sx={{ display: "block", mb: 1 }}>
              {category}
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
              {items.map((s) => {
                const isSelected = skills.includes(s);
                return (
                  <Chip
                    key={s}
                    label={s}
                    size="small"
                    onClick={() => (isSelected ? onRemove(s) : onAdd(s))}
                    variant={isSelected ? "filled" : "outlined"}
                    color={isSelected ? "primary" : "default"}
                    sx={{
                      cursor: "pointer",
                      fontWeight: isSelected ? 700 : 500,
                      borderRadius: 1.5,
                      borderColor: isSelected ? "primary.main" : "divider",
                    }}
                  />
                );
              })}
            </Box>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
}
