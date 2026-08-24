import React, { useState } from "react";
import {
  Button,
  CircularProgress,
  Box,
  Typography,
  useTheme,
  alpha,
} from "@mui/material";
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
        const { accessToken, user, message } = response.data;

        // Store auth tokens and profile in localStorage
        localStorage.setItem("token", accessToken);
        localStorage.setItem("user", JSON.stringify(user));

        if (onAuthSuccess) {
          onAuthSuccess(response.data);
        } else {
          // Automatic Role-Based Navigation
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

  return (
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
  );
}
