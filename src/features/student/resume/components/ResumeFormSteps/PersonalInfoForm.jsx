import React from "react";
import {
  Box,
  TextField,
  Grid,
  Typography,
  Paper,
  Stack,
  Avatar,
  useTheme,
  alpha,
} from "@mui/material";
import { Person, Email, Phone, LocationOn, Language, GitHub, LinkedIn } from "@mui/icons-material";

export default function PersonalInfoForm({ personalInfo, onChange }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const handleChange = (field) => (e) => {
    onChange(field, e.target.value);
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
      <Stack direction="row" alignItems="center" spacing={1.5} mb={2.5}>
        <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.15), color: "primary.main", width: 40, height: 40 }}>
          <Person fontSize="small" />
        </Avatar>
        <Box>
          <Typography variant="h6" fontWeight={700}>
            Personal & Contact Details
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Your full name, contact information, and developer portfolio links.
          </Typography>
        </Box>
      </Stack>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Full Name"
            value={personalInfo.fullName || ""}
            onChange={handleChange("fullName")}
            size="small"
            placeholder="e.g. Sharief"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Target Professional Title"
            value={personalInfo.title || ""}
            onChange={handleChange("title")}
            size="small"
            placeholder="e.g. Full Stack Web Developer"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Email Address"
            value={personalInfo.email || ""}
            onChange={handleChange("email")}
            size="small"
            placeholder="e.g. student@gmail.com"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Phone Number"
            value={personalInfo.phone || ""}
            onChange={handleChange("phone")}
            size="small"
            placeholder="e.g. +91 98765 43210"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="City, Country"
            value={personalInfo.location || ""}
            onChange={handleChange("location")}
            size="small"
            placeholder="e.g. Hyderabad, India"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="GitHub Profile URL"
            value={personalInfo.github || ""}
            onChange={handleChange("github")}
            size="small"
            placeholder="https://github.com/username"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="LinkedIn Profile URL"
            value={personalInfo.linkedin || ""}
            onChange={handleChange("linkedin")}
            size="small"
            placeholder="https://linkedin.com/in/username"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Portfolio / Showcase URL"
            value={personalInfo.portfolio || ""}
            onChange={handleChange("portfolio")}
            size="small"
            placeholder="https://myportfolio.vercel.app"
          />
        </Grid>
      </Grid>
    </Paper>
  );
}
