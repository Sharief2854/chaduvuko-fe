import React from "react";
import { Box, Typography, Chip, useTheme, alpha } from "@mui/material";
import { Link } from "react-router-dom";

export default function NavLogo({ onClick, size = "medium" }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const imageSize = size === "small" ? 28 : { xs: 30, sm: 34, md: 36 };
  const fontSize = size === "small" ? "1.05rem" : { xs: "1.1rem", sm: "1.2rem", md: "1.28rem" };

  return (
    <Box
      component={Link}
      to="/"
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.25,
        textDecoration: "none",
        userSelect: "none",
        cursor: "pointer",
        transition: "opacity 0.2s ease",
        "&:hover": {
          opacity: 0.9,
        },
        "&:hover .logo-icon": {
          transform: "rotate(-6deg) scale(1.08)",
          boxShadow: `0 4px 16px ${alpha(theme.palette.primary.main, 0.4)}`,
        },
      }}
    >
      {/* Brand Icon Image */}
      <Box
        component="img"
        src="/logo.jpg"
        alt="Chaduvuko LMS Logo"
        className="logo-icon"
        sx={{
          width: imageSize,
          height: imageSize,
          borderRadius: 2.2,
          objectFit: "cover",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.08)"}`,
          boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease",
        }}
      />

      {/* Brand Text & Badge */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
        <Typography
          variant="h6"
          component="span"
          sx={{
            fontWeight: 900,
            fontSize: fontSize,
            letterSpacing: "-0.03em",
            color: isDark ? "#FFFFFF" : "#0F172A",
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
          }}
        >
          chaduvuko
        </Typography>

        <Chip
          label="LMS"
          size="small"
          color="primary"
          sx={{
            height: 18,
            fontSize: "0.62rem",
            fontWeight: 900,
            letterSpacing: "0.05em",
            borderRadius: 1,
            px: 0.3,
            bgcolor: alpha(theme.palette.primary.main, 0.12),
            color: theme.palette.primary.main,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
          }}
        />
      </Box>
    </Box>
  );
}
