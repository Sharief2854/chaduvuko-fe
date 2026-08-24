import React from "react";
import { Box, Button, Stack, Chip, useTheme, alpha } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { ArrowForward, AutoAwesome, OpenInNew } from "@mui/icons-material";

export const MAIN_NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Public Showcase", path: "/showcase" },
  { label: "AI Resume Studio", path: "/resume-templates", isNew: true, openInNewTab: true },
];

export default function NavLinks({ onLinkClick }) {
  const theme = useTheme();
  const location = useLocation();
  const isDark = theme.palette.mode === "dark";

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
      {/* Navigation Links */}
      <Stack direction="row" spacing={0.75} alignItems="center">
        {MAIN_NAV_ITEMS.map(({ label, path, isNew, openInNewTab }) => {
          const active = isActive(path);

          return (
            <Button
              key={path}
              component={openInNewTab ? "a" : Link}
              {...(openInNewTab
                ? { href: path, target: "_blank", rel: "noopener noreferrer" }
                : { to: path })}
              onClick={onLinkClick}
              sx={{
                position: "relative",
                color: active
                  ? theme.palette.primary.main
                  : isDark
                  ? "rgba(255,255,255,0.85)"
                  : "#334155",
                fontWeight: active ? 800 : 600,
                fontSize: "0.88rem",
                letterSpacing: "-0.01em",
                textTransform: "none",
                px: 1.75,
                py: 0.75,
                borderRadius: 2.5,
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                bgcolor: active
                  ? isDark
                    ? "rgba(0, 86, 210, 0.15)"
                    : "rgba(0, 86, 210, 0.08)"
                  : "transparent",
                "&:hover": {
                  color: theme.palette.primary.main,
                  bgcolor: isDark
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(0,0,0,0.04)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              {label}

              {isNew && (
                <Chip
                  icon={<AutoAwesome sx={{ fontSize: "11px !important", color: "#FFFFFF !important" }} />}
                  label="AI"
                  size="small"
                  sx={{
                    ml: 0.8,
                    height: 18,
                    fontSize: "0.62rem",
                    fontWeight: 900,
                    borderRadius: 1,
                    px: 0.2,
                    background: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
                    color: "#FFFFFF",
                    boxShadow: "0 2px 6px rgba(124, 58, 237, 0.35)",
                  }}
                />
              )}
            </Button>
          );
        })}
      </Stack>

      {/* Auth Action Buttons */}
      <Stack direction="row" spacing={1.25} alignItems="center" sx={{ ml: 1.5 }}>
        <Button
          component={Link}
          to="/login"
          onClick={onLinkClick}
          variant="outlined"
          size="small"
          sx={{
            borderRadius: 2.5,
            px: 2.2,
            py: 0.7,
            fontSize: "0.84rem",
            fontWeight: 700,
            textTransform: "none",
            borderColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)",
            color: isDark ? "#FFFFFF" : "#0F172A",
            transition: "all 0.2s ease",
            "&:hover": {
              borderColor: "primary.main",
              color: "primary.main",
              bgcolor: alpha(theme.palette.primary.main, 0.06),
              transform: "translateY(-1px)",
            },
          }}
        >
          Sign In
        </Button>

        <Button
          component={Link}
          to="/register"
          onClick={onLinkClick}
          variant="contained"
          size="small"
          endIcon={<ArrowForward sx={{ fontSize: "14px !important" }} />}
          sx={{
            borderRadius: 2.5,
            px: 2.5,
            py: 0.75,
            fontSize: "0.84rem",
            fontWeight: 800,
            textTransform: "none",
            background: "linear-gradient(135deg, #0056D2 0%, #003C96 100%)",
            boxShadow: "0 4px 14px rgba(0, 86, 210, 0.3)",
            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            "&:hover": {
              background: "linear-gradient(135deg, #0045A8 0%, #002D72 100%)",
              boxShadow: "0 6px 20px rgba(0, 86, 210, 0.45)",
              transform: "translateY(-1.5px)",
            },
          }}
        >
          Get Started
        </Button>
      </Stack>
    </Box>
  );
}
