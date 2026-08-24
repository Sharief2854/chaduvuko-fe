import React, { useState } from "react";
import {
  Button,
  CircularProgress,
  Box,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  Stack,
  Alert,
  useTheme,
  alpha,
} from "@mui/material";
import { Visibility, VisibilityOff, Lock, CheckCircle, School } from "@mui/icons-material";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import API from "../../api/API";

export default function GoogleAuthButton({
  text = "Continue with Google",
  batchId = null,
  onAuthSuccess = null,
  onError = null,
}) {
  const theme = useTheme();
  const navigate = useNavigate();
  const isDark = theme.palette.mode === "dark";

  const [loading, setLoading] = useState(false);

  // Password Setup Modal State for New Google Users
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [googleUserData, setGoogleUserData] = useState(null);
  const [registrationToken, setRegistrationToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submittingPassword, setSubmittingPassword] = useState(false);
  const [dialogError, setDialogError] = useState("");

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      const { credential } = credentialResponse;

      if (!credential) {
        throw new Error("No credential received from Google");
      }

      // Send credential to backend Google OAuth endpoint
      const response = await API.post("/auth/google", {
        credential,
        batchId: batchId || undefined,
      });

      if (response.data.success) {
        // If user is NEW and backend requires password setup:
        if (response.data.requiresPassword) {
          setGoogleUserData(response.data.googleUser);
          setRegistrationToken(response.data.googleRegistrationToken);
          setPassword("");
          setConfirmPassword("");
          setDialogError("");
          setPasswordDialogOpen(true);
          return;
        }

        // Otherwise (existing user), log in directly:
        const { accessToken, user, message } = response.data;
        localStorage.setItem("token", accessToken);
        localStorage.setItem("user", JSON.stringify(user));

        if (onAuthSuccess) {
          onAuthSuccess(response.data);
        } else {
          const role = user?.role;
          setTimeout(() => {
            if (role === "admin") {
              navigate("/admin/dashboard");
            } else if (role === "trainer") {
              navigate("/trainer/dashboard");
            } else if (role === "student") {
              navigate("/student");
            } else {
              navigate("/dashboard");
            }
          }, 400);
        }
      } else {
        throw new Error(response.data.message || "Google Authentication failed");
      }
    } catch (err) {
      console.error("Google Auth error:", err);
      const errMsg =
        err.response?.data?.message ||
        err.message ||
        "Google sign-in failed. Please try again.";
      if (onError) {
        onError(errMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleFailure = (error) => {
    console.error("Google Login Failed:", error);
    if (onError) {
      onError("Google login popup was closed or encountered an error.");
    }
  };

  const handleCompleteRegistration = async (e) => {
    e.preventDefault();
    setDialogError("");

    if (!password) {
      setDialogError("Please enter a password.");
      return;
    }

    if (password.length < 6) {
      setDialogError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setDialogError("Passwords do not match.");
      return;
    }

    try {
      setSubmittingPassword(true);
      const response = await API.post("/auth/google/complete-registration", {
        googleRegistrationToken: registrationToken,
        password,
        batchId: batchId || undefined,
      });

      if (response.data.success) {
        const { accessToken, user } = response.data;
        localStorage.setItem("token", accessToken);
        localStorage.setItem("user", JSON.stringify(user));

        setPasswordDialogOpen(false);

        if (onAuthSuccess) {
          onAuthSuccess(response.data);
        } else {
          const role = user?.role;
          setTimeout(() => {
            if (role === "admin") {
              navigate("/admin/dashboard");
            } else if (role === "trainer") {
              navigate("/trainer/dashboard");
            } else if (role === "student") {
              navigate("/student");
            } else {
              navigate("/dashboard");
            }
          }, 400);
        }
      } else {
        setDialogError(response.data.message || "Failed to complete registration.");
      }
    } catch (err) {
      console.error("Error completing Google registration:", err);
      setDialogError(
        err.response?.data?.message ||
          "Registration failed. Your session may have expired. Please try Google Sign-In again."
      );
    } finally {
      setSubmittingPassword(false);
    }
  };

  return (
    <>
      <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
        {loading ? (
          <Button
            fullWidth
            disabled
            variant="outlined"
            sx={{
              py: 1.2,
              borderRadius: 2.5,
              borderColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)",
            }}
          >
            <CircularProgress size={22} sx={{ mr: 1.5 }} />
            Authenticating with Google...
          </Button>
        ) : (
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              "& > div": {
                width: "100% !important",
              },
              "& iframe": {
                margin: "0 auto !important",
              },
            }}
          >
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleFailure}
              theme={isDark ? "filled_black" : "outline"}
              size="large"
              text="continue_with"
              shape="pill"
              width="100%"
            />
          </Box>
        )}
      </Box>

      {/* ── Password Setup Modal For New Google Users ── */}
      <Dialog
        open={passwordDialogOpen}
        onClose={() => !submittingPassword && setPasswordDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3.5,
            p: 1.5,
            bgcolor: isDark ? "#0F172A" : "#FFFFFF",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)"}`,
          },
        }}
      >
        <DialogTitle sx={{ pb: 1, textAlign: "center" }}>
          <Stack alignItems="center" spacing={1.5}>
            <Avatar
              src={googleUserData?.picture}
              alt={googleUserData?.name}
              sx={{
                width: 56,
                height: 56,
                border: `2px solid ${theme.palette.primary.main}`,
                boxShadow: "0 4px 12px rgba(0,86,210,0.2)",
              }}
            />
            <Box>
              <Typography variant="h6" fontWeight={800} lineHeight={1.2}>
                Set Your Account Password
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Welcome, <strong>{googleUserData?.name}</strong> ({googleUserData?.email})
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>

        <DialogContent sx={{ pt: 1 }}>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2.5, textAlign: "center", fontSize: "0.85rem" }}
          >
            Please create a password for your account. You will be able to log in using either Google or your email & password.
          </Typography>

          {dialogError && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2, fontSize: "0.82rem" }}>
              {dialogError}
            </Alert>
          )}

          <form onSubmit={handleCompleteRegistration} id="google-password-form">
            <Stack spacing={2}>
              <TextField
                fullWidth
                size="small"
                label="New Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock fontSize="small" sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                size="small"
                label="Confirm Password"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-type your password"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock fontSize="small" sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        edge="end"
                      >
                        {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Stack>
          </form>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
          <Button
            type="submit"
            form="google-password-form"
            fullWidth
            variant="contained"
            disabled={submittingPassword}
            sx={{
              py: 1.2,
              borderRadius: 2.5,
              fontWeight: 800,
              fontSize: "0.9rem",
              textTransform: "none",
              background: "linear-gradient(135deg, #0056D2 0%, #7C3AED 100%)",
              boxShadow: "0 4px 14px rgba(0,86,210,0.3)",
              "&:hover": {
                background: "linear-gradient(135deg, #0045A8 0%, #6D28D9 100%)",
              },
            }}
          >
            {submittingPassword ? (
              <>
                <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
                Creating Account...
              </>
            ) : (
              "Complete Registration & Sign In"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
