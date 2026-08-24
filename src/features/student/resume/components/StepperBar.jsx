import React from "react";
import {
  Box,
  Paper,
  Stack,
  Typography,
  Tooltip,
  useTheme,
  alpha,
} from "@mui/material";
import {
  Person,
  Code,
  School,
  FolderSpecial,
  Work,
  Description,
  CheckCircle,
} from "@mui/icons-material";

const STEPS = [
  { id: 0, label: "Contact", subtitle: "Personal Info", icon: <Person sx={{ fontSize: 16 }} /> },
  { id: 1, label: "Skills", subtitle: "Tech Stack", icon: <Code sx={{ fontSize: 16 }} /> },
  { id: 2, label: "Education", subtitle: "Degrees & GPA", icon: <School sx={{ fontSize: 16 }} /> },
  { id: 3, label: "Projects", subtitle: "Portfolio Work", icon: <FolderSpecial sx={{ fontSize: 16 }} /> },
  { id: 4, label: "Experience", subtitle: "Work & Internships", icon: <Work sx={{ fontSize: 16 }} /> },
  { id: 5, label: "Summary", subtitle: "AI Bio", icon: <Description sx={{ fontSize: 16 }} /> },
  { id: 6, label: "Export", subtitle: "Review & PDF", icon: <CheckCircle sx={{ fontSize: 16 }} /> },
];

export default function StepperBar({ activeStep, onStepClick }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const progressPercent = Math.round(((activeStep + 1) / STEPS.length) * 100);
  const currentStep = STEPS[activeStep] || STEPS[0];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        bgcolor: isDark ? "#131b2e" : "#FFFFFF",
        border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
        boxShadow: isDark ? "0 8px 24px rgba(0,0,0,0.25)" : "0 4px 16px rgba(0,0,0,0.03)",
        mb: 2,
      }}
    >
      {/* Top Header: Step Counter & Progress Percentage */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1.5,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: "primary.main",
              boxShadow: "0 0 10px rgba(0, 86, 210, 0.8)",
            }}
          />
          <Typography variant="caption" fontWeight={800} color="text.secondary" textTransform="uppercase" letterSpacing={0.5}>
            Step {activeStep + 1} of {STEPS.length}:{" "}
            <span style={{ color: isDark ? "#38BDF8" : "#0056D2", fontWeight: 900 }}>
              {currentStep.label} ({currentStep.subtitle})
            </span>
          </Typography>
        </Stack>

        <Box
          sx={{
            px: 1.2,
            py: 0.3,
            borderRadius: 1.5,
            bgcolor: alpha(theme.palette.primary.main, 0.1),
            color: "primary.main",
            fontWeight: 800,
            fontSize: "0.72rem",
          }}
        >
          {progressPercent}% Completed
        </Box>
      </Box>

      {/* Segmented Linear Progress Bars */}
      <Stack direction="row" spacing={0.75} sx={{ mb: 2 }}>
        {STEPS.map((step, index) => {
          const isDone = activeStep >= index;
          const isCurrent = activeStep === index;

          return (
            <Box
              key={step.id}
              onClick={() => onStepClick(index)}
              sx={{
                flex: 1,
                height: 4,
                borderRadius: 2,
                cursor: "pointer",
                bgcolor: isDone
                  ? isCurrent
                    ? "primary.main"
                    : "success.main"
                  : isDark
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.06)",
                boxShadow: isCurrent ? "0 0 8px rgba(0, 86, 210, 0.6)" : "none",
                transition: "all 0.3s ease",
                "&:hover": {
                  height: 6,
                  bgcolor: "primary.light",
                },
              }}
            />
          );
        })}
      </Stack>

      {/* Stepper Interactive Pills Row */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: { xs: 0.5, sm: 1 },
          overflowX: "auto",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          pt: 0.5,
        }}
      >
        {STEPS.map((step, index) => {
          const isActive = activeStep === index;
          const isCompleted = activeStep > index;

          return (
            <Tooltip key={step.id} title={`${step.label} — ${step.subtitle}`} arrow>
              <Box
                onClick={() => onStepClick(index)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.75,
                  px: { xs: 0.8, sm: 1.25 },
                  py: 0.65,
                  borderRadius: 2.5,
                  cursor: "pointer",
                  flexShrink: 0,
                  background: isActive
                    ? "linear-gradient(135deg, #0056D2 0%, #003C96 100%)"
                    : isCompleted
                    ? alpha(theme.palette.success.main, 0.1)
                    : isDark
                    ? "rgba(255,255,255,0.03)"
                    : "#F8FAFC",
                  color: isActive
                    ? "#FFFFFF"
                    : isCompleted
                    ? "success.main"
                    : "text.secondary",
                  border: `1px solid ${
                    isActive
                      ? "transparent"
                      : isCompleted
                      ? alpha(theme.palette.success.main, 0.3)
                      : isDark
                      ? "rgba(255,255,255,0.05)"
                      : "rgba(0,0,0,0.05)"
                  }`,
                  boxShadow: isActive ? "0 4px 14px rgba(0, 86, 210, 0.35)" : "none",
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    transform: "translateY(-1px)",
                    background: isActive
                      ? "linear-gradient(135deg, #0045A8 0%, #002D72 100%)"
                      : isCompleted
                      ? alpha(theme.palette.success.main, 0.16)
                      : alpha(theme.palette.primary.main, 0.08),
                  },
                }}
              >
                {/* Step Circle Badge */}
                <Box
                  sx={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: isActive
                      ? "rgba(255,255,255,0.25)"
                      : isCompleted
                      ? "success.main"
                      : isDark
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(0,0,0,0.06)",
                    color: isCompleted || isActive ? "#FFFFFF" : "text.secondary",
                    fontSize: "0.72rem",
                    fontWeight: 900,
                  }}
                >
                  {isCompleted ? "✓" : index + 1}
                </Box>

                {/* Step Text Label */}
                <Typography
                  variant="caption"
                  fontWeight={isActive ? 900 : isCompleted ? 700 : 600}
                  sx={{
                    fontSize: "0.76rem",
                    whiteSpace: "nowrap",
                    display: { xs: isActive ? "inline" : "none", md: "inline" },
                    letterSpacing: "-0.01em",
                  }}
                >
                  {step.label}
                </Typography>
              </Box>
            </Tooltip>
          );
        })}
      </Box>
    </Paper>
  );
}
