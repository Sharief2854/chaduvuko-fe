import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  Divider,
  useScrollTrigger,
  Slide,
  Tooltip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  School as SchoolIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useThemeContext } from '../../theme/ThemeProvider';

// ─── Nav links definition ───────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Home',     path: '/' },
  { label: 'Showcase', path: '/showcase' },
  { label: 'Login',    path: '/login' },
  { label: 'Register', path: '/register' },
];

// ─── Slide on scroll up ──────────────────────────────────────────────────────
function HideOnScrollDown({ children }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

// ─── Main Navbar ─────────────────────────────────────────────────────────────
export default function Navbar() {
  const theme = useTheme();
  const { toggleTheme, mode } = useThemeContext();
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Scroll trigger: true when page has scrolled past the threshold
  const scrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: 60,
  });

  const isDark = mode === 'dark';

  // AppBar background logic
  const appBarBg = scrolled
    ? isDark
      ? 'rgba(18, 18, 28, 0.88)'
      : 'rgba(255, 255, 255, 0.88)'
    : 'transparent';

  const appBarShadow = scrolled ? theme.shadows[4] : 'none';

  const isActive = (path) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path);

  const handleDrawerToggle = () => setDrawerOpen((prev) => !prev);
  const handleDrawerClose = () => setDrawerOpen(false);

  // ─── Desktop nav links ────────────────────────────────────────────────────
  const DesktopLinks = () => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      {NAV_LINKS.map(({ label, path }) => {
        const active = isActive(path);
        return (
          <Button
            key={path}
            component={Link}
            to={path}
            disableRipple={false}
            sx={{
              position: 'relative',
              color: active
                ? theme.palette.primary.main
                : isDark
                ? 'rgba(255,255,255,0.82)'
                : 'rgba(30,30,50,0.82)',
              fontWeight: active ? 700 : 500,
              fontSize: '0.875rem',
              letterSpacing: '0.02em',
              textTransform: 'none',
              px: 1.5,
              py: 0.75,
              borderRadius: 2,
              transition: 'color 0.2s ease',
              '&:hover': {
                color: theme.palette.primary.main,
                backgroundColor: isDark
                  ? 'rgba(255,255,255,0.06)'
                  : 'rgba(0,0,0,0.04)',
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: 4,
                left: '50%',
                transform: active ? 'translateX(-50%) scaleX(1)' : 'translateX(-50%) scaleX(0)',
                transformOrigin: 'center',
                width: '60%',
                height: 2,
                borderRadius: 2,
                backgroundColor: theme.palette.primary.main,
                transition: 'transform 0.25s ease',
              },
              '&:hover::after': {
                transform: 'translateX(-50%) scaleX(1)',
              },
            }}
          >
            {label}
          </Button>
        );
      })}
    </Box>
  );

  // ─── Mobile Drawer ────────────────────────────────────────────────────────
  const MobileDrawer = () => (
    <Drawer
      anchor="right"
      open={drawerOpen}
      onClose={handleDrawerClose}
      PaperProps={{
        sx: {
          width: 280,
          background: isDark
            ? 'linear-gradient(160deg, #12121c 0%, #1a1a2e 100%)'
            : 'linear-gradient(160deg, #ffffff 0%, #f4f6fb 100%)',
          borderLeft: `1px solid ${
            isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
          }`,
          pt: 1,
        },
      }}
    >
      {/* Drawer Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2.5,
          py: 1.5,
        }}
      >
        <Box
          component={Link}
          to="/"
          onClick={handleDrawerClose}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            textDecoration: 'none',
          }}
        >
          <Box
            component="img"
            src="/logo.jpg"
            alt="Logo"
            sx={{
              width: 28,
              height: 28,
              borderRadius: "6px",
              objectFit: "cover",
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
            }}
          />
          <Typography
            variant="subtitle1"
            fontWeight={700}
            sx={{
              color: isDark ? '#fff' : '#1e1e32',
              letterSpacing: '-0.01em',
            }}
          >
            chaduvuko
          </Typography>
        </Box>
        <IconButton
          onClick={handleDrawerClose}
          size="small"
          aria-label="Close navigation menu"
          sx={{ color: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)' }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider
        sx={{
          borderColor: isDark
            ? 'rgba(255,255,255,0.08)'
            : 'rgba(0,0,0,0.08)',
          mx: 2,
        }}
      />

      {/* Drawer Nav Links */}
      <List sx={{ px: 1.5, pt: 1.5, flex: 1 }}>
        {NAV_LINKS.map(({ label, path }) => {
          const active = isActive(path);
          return (
            <ListItem key={path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                to={path}
                onClick={handleDrawerClose}
                selected={active}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  py: 1.25,
                  '&.Mui-selected': {
                    backgroundColor: isDark
                      ? 'rgba(99,102,241,0.15)'
                      : 'rgba(99,102,241,0.1)',
                    '&:hover': {
                      backgroundColor: isDark
                        ? 'rgba(99,102,241,0.22)'
                        : 'rgba(99,102,241,0.15)',
                    },
                  },
                  '&:hover': {
                    backgroundColor: isDark
                      ? 'rgba(255,255,255,0.06)'
                      : 'rgba(0,0,0,0.04)',
                  },
                }}
              >
                <ListItemText
                  primary={label}
                  primaryTypographyProps={{
                    fontWeight: active ? 700 : 500,
                    fontSize: '0.95rem',
                    color: active
                      ? theme.palette.primary.main
                      : isDark
                      ? 'rgba(255,255,255,0.85)'
                      : 'rgba(30,30,50,0.85)',
                  }}
                />
                {active && (
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: theme.palette.primary.main,
                      ml: 1,
                      flexShrink: 0,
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
            ? 'rgba(255,255,255,0.08)'
            : 'rgba(0,0,0,0.08)',
          mx: 2,
          mb: 2,
        }}
      />

      {/* Drawer Footer */}
      <Box sx={{ px: 2.5, pb: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {/* Dark / Light toggle */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 1,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.55)',
              fontWeight: 500,
            }}
          >
            {isDark ? 'Dark Mode' : 'Light Mode'}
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
                ? 'rgba(255,255,255,0.06)'
                : 'rgba(0,0,0,0.05)',
              '&:hover': {
                backgroundColor: isDark
                  ? 'rgba(255,255,255,0.12)'
                  : 'rgba(0,0,0,0.1)',
              },
            }}
          >
            {isDark ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
          </IconButton>
        </Box>

        {/* Get Started CTA */}
        <Button
          component={Link}
          to="/register"
          onClick={handleDrawerClose}
          variant="contained"
          fullWidth
          sx={{
            py: 1.2,
            borderRadius: 2.5,
            fontWeight: 700,
            fontSize: '0.9rem',
            textTransform: 'none',
            letterSpacing: '0.02em',
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            boxShadow: `0 4px 14px ${theme.palette.primary.main}55`,
            '&:hover': {
              background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
              boxShadow: `0 6px 18px ${theme.palette.primary.main}77`,
              transform: 'translateY(-1px)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          Get Started
        </Button>
      </Box>
    </Drawer>
  );

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <>
      <HideOnScrollDown>
        <AppBar
          position="fixed"
          elevation={0}
          sx={{
            background: appBarBg,
            backdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
            boxShadow: appBarShadow,
            borderBottom: scrolled
              ? `1px solid ${
                  isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
                }`
              : 'none',
            transition: 'background 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
            color: isDark ? '#fff' : '#1e1e32',
          }}
        >
          <Toolbar
            sx={{
              minHeight: { xs: 64, md: 70 },
              px: { xs: 2, sm: 4, md: 6, lg: 10 },
              justifyContent: 'space-between',
            }}
          >
            {/* ── Logo ── */}
            <Box
              component={Link}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                textDecoration: 'none',
                userSelect: 'none',
                '&:hover .logo-icon': {
                  transform: 'rotate(-8deg) scale(1.1)',
                },
              }}
            >
              <Box
                component="img"
                src="/logo.jpg"
                alt="Codegnan LMS Logo"
                className="logo-icon"
                sx={{
                  width: { xs: 30, md: 34 },
                  height: { xs: 30, md: 34 },
                  borderRadius: "8px",
                  objectFit: "cover",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                  transition: 'transform 0.25s ease',
                }}
              />
              <Typography
                variant="h6"
                component="span"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '1rem', md: '1.15rem' },
                  letterSpacing: '-0.02em',
                  color: isDark ? '#fff' : '#1e1e32',
                  lineHeight: 1,
                  '& span': {
                    color: theme.palette.primary.main,
                  },
                }}
              >
                chaduvuko
              </Typography>
            </Box>

            {/* ── Desktop Nav ── */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <DesktopLinks />

                {/* Dark / Light toggle — desktop */}
                <Tooltip
                  title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  arrow
                >
                  <IconButton
                    onClick={toggleTheme}
                    size="small"
                    aria-label="Toggle dark/light mode"
                    sx={{
                      ml: 1,
                      color: isDark
                        ? theme.palette.warning.light
                        : theme.palette.primary.main,
                      backgroundColor: isDark
                        ? 'rgba(255,255,255,0.07)'
                        : 'rgba(0,0,0,0.05)',
                      border: `1px solid ${
                        isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'
                      }`,
                      borderRadius: 2,
                      p: 0.75,
                      '&:hover': {
                        backgroundColor: isDark
                          ? 'rgba(255,255,255,0.14)'
                          : 'rgba(0,0,0,0.1)',
                        transform: 'scale(1.08)',
                      },
                      transition: 'all 0.2s ease',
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

            {/* ── Mobile: hamburger ── */}
            {isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {/* Dark / Light toggle — mobile top bar */}
                <IconButton
                  onClick={toggleTheme}
                  size="small"
                  aria-label="Toggle dark/light mode"
                  sx={{
                    color: isDark
                      ? theme.palette.warning.light
                      : theme.palette.primary.main,
                    '&:hover': { transform: 'scale(1.1)' },
                    transition: 'transform 0.2s ease',
                  }}
                >
                  {isDark ? (
                    <LightModeIcon fontSize="small" />
                  ) : (
                    <DarkModeIcon fontSize="small" />
                  )}
                </IconButton>

                <IconButton
                  onClick={handleDrawerToggle}
                  aria-label="Open navigation menu"
                  edge="end"
                  sx={{
                    color: isDark ? 'rgba(255,255,255,0.85)' : 'rgba(30,30,50,0.85)',
                    '&:hover': {
                      backgroundColor: isDark
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(0,0,0,0.06)',
                    },
                  }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            )}
          </Toolbar>
        </AppBar>
      </HideOnScrollDown>

      {/* Mobile Drawer */}
      <MobileDrawer />

      {/* Toolbar spacer so content doesn't hide under fixed AppBar */}
      <Toolbar sx={{ minHeight: { xs: 64, md: 70 } }} />
    </>
  );
}