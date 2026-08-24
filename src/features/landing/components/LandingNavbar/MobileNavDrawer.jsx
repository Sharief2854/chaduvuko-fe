import React from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Button,
  Chip,
  useTheme,
  Stack,
  alpha,
} from "@mui/material";
import {
  Close as CloseIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  ArrowForward,
  Home as HomeIcon,
  EmojiEvents as ShowcaseIcon,
  Psychology as ResumeIcon,
  AutoAwesome,
} from "@mui/icons-material";
import { Link, useLocation } from "react-router-dom";
import NavLogo from "./NavLogo";
import { useThemeContext } from "../../../../theme/ThemeProvider";

const MOBILE_NAV_LINKS = [
  { label: "Home", path: "/", icon: <HomeIcon /> },
  { label: "Public Showcase", path: "/showcase", icon: <ShowcaseIcon /> },
  { label: "AI Resume Studio", path: "/resume-templates", icon: <ResumeIcon />, isNew: true, openInNewTab: true },
];

export default function MobileNavDrawer({ open, onClose }) {
  const theme = useTheme();
  const location = useLocation();
  const { toggleTheme, mode } = useThemeContext();
  const isDark = mode === "dark";

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "85%", sm: 320 },
          maxWidth: 340,
          background: isDark
            ? "linear-gradient(160deg, #0A0F1D 0%, #111827 100%)"
            : "linear-gradient(160deg, #FFFFFF 0%, #F8FAFC 100%)",
          borderLeft: `1px solid ${
            isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"
          }`,
          pt: 1.5,
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* Drawer Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2.5,
          py: 1.5,
        }}
      >
        <NavLogo onClick={onClose} size="small" />
        <IconButton
          onClick={onClose}
          size="small"
          aria-label="Close navigation menu"
          sx={{
            color: isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)",
            bgcolor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <Divider
        sx={{
          borderColor: isDark
            ? "rgba(255,255,255,0.08)"
            : "rgba(0,0,0,0.08)",
          mx: 2.5,
          my: 1,
        }}
      />

      {/* Drawer Nav Links */}
      <List sx={{ px: 2, pt: 1, flex: 1 }}>
        {MOBILE_NAV_LINKS.map(({ label, path, icon, isNew, openInNewTab }) => {
          const active = isActive(path);
          return (
            <ListItem key={path} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                component={openInNewTab ? "a" : Link}
                {...(openInNewTab
                  ? { href: path, target: "_blank", rel: "noopener noreferrer" }
                  : { to: path })}
                onClick={onClose}
                selected={active}
                sx={{
                  borderRadius: 2.5,
                  px: 2,
                  py: 1.3,
                  bgcolor: active
                    ? isDark
                      ? "rgba(0,86,210,0.18)"
                      : "rgba(0,86,210,0.08)"
                    : "transparent",
                  border: active
                    ? `1px solid ${alpha(theme.palette.primary.main, 0.3)}`
                    : "1px solid transparent",
                  "&:hover": {
                    bgcolor: isDark
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(0,0,0,0.04)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 36,
                    color: active ? "primary.main" : "text.secondary",
                    "& .MuiSvgIcon-root": { fontSize: 20 },
                  }}
                >
                  {icon}
                </ListItemIcon>
                <ListItemText
                  primary={label}
                  primaryTypographyProps={{
                    fontWeight: active ? 800 : 600,
                    fontSize: "0.92rem",
                    color: active
                      ? "primary.main"
                      : isDark
                      ? "#FFFFFF"
                      : "#1E293B",
                  }}
                />
                {isNew && (
                  <Chip
                    icon={<AutoAwesome sx={{ fontSize: "11px !important", color: "#FFFFFF !important" }} />}
                    label="AI"
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: "0.62rem",
                      fontWeight: 900,
                      borderRadius: 1,
                      px: 0.2,
                      background: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
                      color: "#FFFFFF",
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider
        sx={{
          borderColor: isDark
            ? "rgba(255,255,255,0.08)"
            : "rgba(0,0,0,0.08)",
          mx: 2.5,
          mb: 2,
        }}
      />

      {/* Drawer Footer Actions */}
      <Box sx={{ px: 2.5, pb: 3, display: "flex", flexDirection: "column", gap: 1.5 }}>
        {/* Dark / Light toggle */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 1.25,
            px: 2,
            borderRadius: 2.5,
            bgcolor: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"}`,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.65)",
              fontWeight: 700,
              fontSize: "0.85rem",
            }}
          >
            {isDark ? "Dark Theme Active" : "Light Theme Active"}
          </Typography>
          <IconButton
            onClick={toggleTheme}
            size="small"
            aria-label="Toggle dark/light mode"
            sx={{
              color: isDark
                ? theme.palette.warning.light
                : theme.palette.primary.main,
              backgroundColor: isDark
                ? "rgba(255,255,255,0.08)"
                : "rgba(0,0,0,0.06)",
            }}
          >
            {isDark ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
          </IconButton>
        </Box>

        <Stack spacing={1.25} mt={0.5}>
          <Button
            component={Link}
            to="/login"
            onClick={onClose}
            variant="outlined"
            fullWidth
            sx={{
              py: 1.1,
              borderRadius: 2.5,
              fontWeight: 700,
              fontSize: "0.88rem",
              textTransform: "none",
              borderColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)",
            }}
          >
            Sign In
          </Button>

          <Button
            component={Link}
            to="/register"
            onClick={onClose}
            variant="contained"
            fullWidth
            endIcon={<ArrowForward />}
            sx={{
              py: 1.2,
              borderRadius: 2.5,
              fontWeight: 800,
              fontSize: "0.9rem",
              textTransform: "none",
              background: "linear-gradient(135deg, #0056D2 0%, #003C96 100%)",
              boxShadow: "0 4px 14px rgba(0, 86, 210, 0.35)",
            }}
          >
            Get Started Free
          </Button>
        </Stack>
      </Box>
    </Drawer>
  );
}
