import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Divider,
  useTheme,
} from "@mui/material";
import { Link } from "react-router-dom";
import { FOOTER_LINKS } from "../data/landingData.jsx";

export default function LandingFooter() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: isDark ? "#04070D" : "#F1F5F9",
        color: isDark ? "rgba(255, 255, 255, 0.75)" : "text.secondary",
        borderTop: 1,
        borderColor: "divider",
        pt: 8,
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5} mb={6}>
          {/* Brand Info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack direction="row" spacing={1.5} alignItems="center" mb={2}>
              <Box
                component="img"
                src="/logo.jpg"
                alt="chaduvuko logo"
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "8px",
                  objectFit: "cover",
                }}
              />
              <Typography
                variant="h6"
                fontWeight={900}
                sx={{
                  color: isDark ? "white" : "#0F172A",
                  letterSpacing: "-0.02em",
                }}
              >
                chaduvuko
              </Typography>
            </Stack>
            <Typography
              variant="body2"
              sx={{
                lineHeight: 1.8,
                maxWidth: 340,
                color: isDark ? "rgba(255, 255, 255, 0.6)" : "text.secondary",
                mb: 3,
              }}
            >
              The unified learning management platform connecting learners, industry trainers, and institutional administrators with interactive sandboxes and verified capstone portfolios.
            </Typography>
          </Grid>

          {/* Platform Links */}
          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography
              variant="subtitle2"
              fontWeight={800}
              sx={{
                color: isDark ? "white" : "#0F172A",
                mb: 2.5,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                fontSize: "0.78rem",
              }}
            >
              Platform
            </Typography>
            <Stack spacing={1.5}>
              {FOOTER_LINKS.platform.map((item, i) => {
                const isResume = item.path.includes("resume");
                return (
                  <Typography
                    key={i}
                    component={isResume ? "a" : Link}
                    {...(isResume
                      ? { href: item.path, target: "_blank", rel: "noopener noreferrer" }
                      : { to: item.path })}
                    variant="body2"
                    sx={{
                      color: isDark ? "rgba(255,255,255,0.65)" : "text.secondary",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                      "&:hover": { color: "primary.main" },
                      fontSize: "0.85rem",
                    }}
                  >
                    {item.label}
                  </Typography>
                );
              })}
            </Stack>
          </Grid>

          {/* Portals & Roles */}
          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography
              variant="subtitle2"
              fontWeight={800}
              sx={{
                color: isDark ? "white" : "#0F172A",
                mb: 2.5,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                fontSize: "0.78rem",
              }}
            >
              Access Portals
            </Typography>
            <Stack spacing={1.5}>
              {FOOTER_LINKS.roles.map((item, i) => (
                <Typography
                  key={i}
                  component={Link}
                  to={item.path}
                  variant="body2"
                  sx={{
                    color: isDark ? "rgba(255,255,255,0.65)" : "text.secondary",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                    "&:hover": { color: "primary.main" },
                    fontSize: "0.85rem",
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* Company & Support */}
          <Grid size={{ xs: 12, sm: 4, md: 2 }}>
            <Typography
              variant="subtitle2"
              fontWeight={800}
              sx={{
                color: isDark ? "white" : "#0F172A",
                mb: 2.5,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                fontSize: "0.78rem",
              }}
            >
              Support
            </Typography>
            <Stack spacing={1.5}>
              {FOOTER_LINKS.company.map((item, i) => (
                <Typography
                  key={i}
                  component={Link}
                  to={item.path}
                  variant="body2"
                  sx={{
                    color: isDark ? "rgba(255,255,255,0.65)" : "text.secondary",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                    "&:hover": { color: "primary.main" },
                    fontSize: "0.85rem",
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "divider", mb: 3 }} />

        {/* Bottom Copyright */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>
            © {new Date().getFullYear()} Chaduvuko LMS. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>
            Designed & Engineered with Next-Gen MERN Stack
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
