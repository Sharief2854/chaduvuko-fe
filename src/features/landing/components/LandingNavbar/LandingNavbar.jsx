import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Container,
  useScrollTrigger,
  Slide,
  Tooltip,
  useTheme,
  useMediaQuery,
  alpha,
} from "@mui/material";
import {
  Menu as MenuIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from "@mui/icons-material";
import { useThemeContext } from "../../../../theme/ThemeProvider";
import NavLogo from "./NavLogo";
import NavLinks from "./NavLinks";
import MobileNavDrawer from "./MobileNavDrawer";

// ─── Slide on scroll down ──────────────────────────────────────────────────────
function HideOnScrollDown({ children }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

// ─── Main Landing Navbar Component ───────────────────────────────────────────
export default function LandingNavbar() {
  const theme = useTheme();
  const { toggleTheme, mode } = useThemeContext();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const scrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: 40,
  });

  const isDark = mode === "dark";

  const appBarBg = scrolled
    ? isDark
      ? "rgba(10, 15, 29, 0.88)"
      : "rgba(255, 255, 255, 0.9)"
    : "transparent";

  const appBarShadow = scrolled
    ? isDark
      ? "0 10px 30px rgba(0, 0, 0, 0.5)"
      : "0 8px 25px rgba(0, 86, 210, 0.06)"
    : "none";

  const handleDrawerToggle = () => setDrawerOpen((prev) => !prev);
  const handleDrawerClose = () => setDrawerOpen(false);

  return (
    <>
      <HideOnScrollDown>
        <AppBar
          position="fixed"
          elevation={0}
          sx={{
            background: appBarBg,
            boxShadow: appBarShadow,
            backdropFilter: scrolled ? "blur(20px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            borderBottom: scrolled
              ? `1px solid ${
                  isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"
                }`
              : "1px solid transparent",
            // zIndex: (theme) => theme.zIndex.drawer + 1,
            py: scrolled ? 0.3 : 0.75,
            
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
            <Toolbar
              disableGutters
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                minHeight: { xs: 58, md: 66 },
              }}
            >
              {/* ── Brand Logo ── */}
              <NavLogo />

              {/* ── Desktop Navigation Links ── */}
              {!isMobile && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <NavLinks />

                  {/* Theme Mode Toggle Button */}
                  <Tooltip title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
                    <IconButton
                      onClick={toggleTheme}
                      size="small"
                      aria-label="Toggle light or dark theme"
                      sx={{
                        ml: 1,
                        color: isDark
                          ? theme.palette.warning.light
                          : theme.palette.primary.main,
                        backgroundColor: isDark
                          ? "rgba(255,255,255,0.06)"
                          : "rgba(0,0,0,0.04)",
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
                        transition: "all 0.25s ease",
                        "&:hover": {
                          backgroundColor: isDark
                            ? "rgba(255,255,255,0.12)"
                            : "rgba(0,0,0,0.08)",
                          transform: "rotate(15deg)",
                        },
                      }}
                    >
                      {isDark ? (
                        <LightModeIcon fontSize="small" />
                      ) : (
                        <DarkModeIcon fontSize="small" />
                      )}
                    </IconButton>
                  </Tooltip>
                </Box>
              )}

              {/* ── Mobile Hamburger Toggle ── */}
              {isMobile && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  {/* Theme Mode Toggle on Mobile */}
                  <IconButton
                    onClick={toggleTheme}
                    size="small"
                    aria-label="Toggle light or dark theme"
                    sx={{
                      color: isDark
                        ? theme.palette.warning.light
                        : theme.palette.primary.main,
                      bgcolor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
                    }}
                  >
                    {isDark ? (
                      <LightModeIcon fontSize="small" />
                    ) : (
                      <DarkModeIcon fontSize="small" />
                    )}
                  </IconButton>

                  {/* Menu Hamburger Button */}
                  <IconButton
                    onClick={handleDrawerToggle}
                    size="small"
                    aria-label="Open mobile navigation menu"
                    sx={{
                      color: isDark ? "#FFFFFF" : "#0F172A",
                      bgcolor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,86,210,0.08)",
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,86,210,0.15)"}`,
                    }}
                  >
                    <MenuIcon fontSize="small" />
                  </IconButton>
                </Box>
              )}
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScrollDown>

      {/* ── Mobile Drawer Navigation ── */}
      <MobileNavDrawer open={drawerOpen} onClose={handleDrawerClose} />
    </>
  );
}
