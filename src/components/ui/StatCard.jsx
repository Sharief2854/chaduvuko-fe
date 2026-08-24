import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Stack,
  Skeleton,
  useTheme,
  alpha,
} from "@mui/material";

/**
 * Reusable Metric / KPI StatCard component
 */
export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "primary",
  subtitle,
  trend,
  loading = false,
  onClick,
  sx = {},
}) {
  const theme = useTheme();

  const getColor = (c) => {
    if (theme.palette[c]?.main) {
      return theme.palette[c].main;
    }
    return c || theme.palette.primary.main;
  };

  const mainColor = getColor(color);

  return (
    <Card
      onClick={onClick}
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 3,
        border: `1px solid ${alpha(mainColor, 0.18)}`,
        boxShadow: `0 4px 20px 0 ${alpha(mainColor, 0.08)}`,
        cursor: onClick ? "pointer" : "default",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        background: `linear-gradient(135deg, ${alpha(
          mainColor,
          0.04
        )} 0%, ${theme.palette.background.paper} 100%)`,
        "&:hover": onClick
          ? {
              transform: "translateY(-4px)",
              boxShadow: `0 12px 28px 0 ${alpha(mainColor, 0.18)}`,
              borderColor: alpha(mainColor, 0.4),
            }
          : {
              boxShadow: `0 8px 24px 0 ${alpha(mainColor, 0.12)}`,
            },
        ...sx,
      }}
    >
      {/* Background Accent Decorative Circle */}
      <Box
        sx={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(
            mainColor,
            0.15
          )} 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box sx={{ flexGrow: 1, pr: 1 }}>
            <Typography
              variant="caption"
              sx={{
                fontWeight: 600,
                color: "text.secondary",
                textTransform: "uppercase",
                letterSpacing: 0.8,
                fontSize: "0.725rem",
              }}
            >
              {title}
            </Typography>

            <Box sx={{ mt: 0.75, mb: subtitle || trend ? 0.5 : 0 }}>
              {loading ? (
                <Skeleton width="60%" height={40} />
              ) : (
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: "text.primary",
                    fontSize: { xs: "1.5rem", sm: "1.875rem" },
                  }}
                >
                  {value !== undefined && value !== null ? value : 0}
                </Typography>
              )}
            </Box>

            {(subtitle || trend) && (
              <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 0.5 }}>
                {trend && (
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 700,
                      color: trend.startsWith("+") || trend.includes("up")
                        ? "success.main"
                        : "error.main",
                    }}
                  >
                    {trend}
                  </Typography>
                )}
                {subtitle && (
                  <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 500 }}>
                    {subtitle}
                  </Typography>
                )}
              </Stack>
            )}
          </Box>

          {Icon && (
            <Box
              sx={{
                p: 1.25,
                borderRadius: 2.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: alpha(mainColor, 0.12),
                color: mainColor,
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.08)",
                },
              }}
            >
              {React.isValidElement(Icon) ? (
                Icon
              ) : (
                <Icon sx={{ fontSize: 26 }} />
              )}
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
