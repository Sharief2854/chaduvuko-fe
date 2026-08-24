import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  CircularProgress,
  Stack,
  Box,
  Typography,
  useTheme,
  alpha,
} from "@mui/material";
import { Warning, Error, Info, HelpOutline } from "@mui/icons-material";

/**
 * Reusable Confirmation Dialog Modal
 */
export default function ConfirmDialog({
  open,
  title = "Confirm Action",
  description = "Are you sure you want to perform this action?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  severity = "warning", // 'warning' | 'error' | 'info' | 'primary'
  loading = false,
  onConfirm,
  onClose,
}) {
  const theme = useTheme();

  const severityConfig = {
    warning: {
      color: theme.palette.warning.main,
      icon: <Warning sx={{ fontSize: 28 }} />,
    },
    error: {
      color: theme.palette.error.main,
      icon: <Error sx={{ fontSize: 28 }} />,
    },
    info: {
      color: theme.palette.info.main,
      icon: <Info sx={{ fontSize: 28 }} />,
    },
    primary: {
      color: theme.palette.primary.main,
      icon: <HelpOutline sx={{ fontSize: 28 }} />,
    },
  };

  const currentSeverity = severityConfig[severity] || severityConfig.warning;

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 1,
          boxShadow: theme.shadows[12],
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 1,
              borderRadius: 2,
              backgroundColor: alpha(currentSeverity.color, 0.12),
              color: currentSeverity.color,
            }}
          >
            {currentSeverity.icon}
          </Box>
          <Typography variant="h6" fontWeight={700}>
            {title}
          </Typography>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <DialogContentText sx={{ color: "text.secondary", fontSize: "0.95rem" }}>
          {description}
        </DialogContentText>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2, pt: 1 }}>
        <Button
          onClick={onClose}
          disabled={loading}
          variant="outlined"
          color="inherit"
          sx={{ borderRadius: 2, px: 2.5 }}
        >
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          disabled={loading}
          variant="contained"
          color={severity === "error" ? "error" : severity === "warning" ? "warning" : "primary"}
          startIcon={loading ? <CircularProgress size={18} color="inherit" /> : null}
          sx={{ borderRadius: 2, px: 2.5, fontWeight: 600 }}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
