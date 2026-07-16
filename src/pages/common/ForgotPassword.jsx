import { useState } from "react";
import {
    Box,
    Paper,
    TextField,
    Typography,
    Button,
    Link,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    InputAdornment,
    Fade,
    Alert,
    Stepper,
    Step,
    StepLabel,
    Snackbar,
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import VerifiedIcon from "@mui/icons-material/Verified";

import { Link as RouterLink, useNavigate } from "react-router-dom";
import API from "../../api/API";

function ForgotPassword() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [otpOpen, setOtpOpen] = useState(false);
    const [emailVerified, setEmailVerified] = useState(false);
    const [step, setStep] = useState(0);

    // Snackbar state
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const showSnackbar = (message, severity = "success") => {
        setSnackbar({
            open: true,
            message,
            severity,
        });
    };

    const handleCloseSnackbar = () => {
        setSnackbar({
            ...snackbar,
            open: false,
        });
    };

    // Step 1: Send OTP for password reset
    const handleSendOtp = async () => {
        if (!email) {
            showSnackbar("Please enter your email address", "error");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showSnackbar("Please enter a valid email address", "error");
            return;
        }

        try {
            setOtpLoading(true);
            const response = await API.post("/auth/forgot-password/send-otp", {
                email: email,
            });

            if (response.data.success) {
                setOtpOpen(true);
                showSnackbar(response.data.message || "OTP sent successfully!", "success");
            } else {
                showSnackbar(response.data.message || "Failed to send OTP", "error");
            }
        } catch (error) {
            showSnackbar(
                error.response?.data?.message || "Failed to send OTP",
                "error"
            );
        } finally {
            setOtpLoading(false);
        }
    };

    // Step 2: Verify OTP for password reset
    const handleVerifyOtp = async () => {
        if (!otp || otp.length < 4) {
            showSnackbar("Please enter a valid OTP", "error");
            return;
        }

        try {
            const response = await API.post("/auth/forgot-password/verify-otp", {
                email: email,
                otp: otp,
            });

            if (response.data.success) {
                setEmailVerified(true);
                setOtpOpen(false);
                setOtp("");
                setStep(1);
                showSnackbar(response.data.message || "OTP verified successfully!", "success");
            } else {
                showSnackbar(response.data.message || "Invalid OTP", "error");
            }
        } catch (error) {
            showSnackbar(
                error.response?.data?.message || "Invalid OTP",
                "error"
            );
        }
    };

    // Step 3: Reset Password
    const handleResetPassword = async (e) => {
        e.preventDefault();

        if (!emailVerified) {
            showSnackbar("Please verify your email first", "error");
            return;
        }

        if (newPassword !== confirmPassword) {
            showSnackbar("Passwords do not match", "error");
            return;
        }

        if (newPassword.length < 6) {
            showSnackbar("Password must be at least 6 characters", "error");
            return;
        }

        try {
            setLoading(true);
            const response = await API.post("/auth/forgot-password/reset-password", {
                email: email,
                password: newPassword,
            });

            if (response.data.success) {
                showSnackbar(response.data.message || "Password reset successful!", "success");

                // Clear form
                setEmail("");
                setOtp("");
                setNewPassword("");
                setConfirmPassword("");
                setEmailVerified(false);
                setStep(0);

                setTimeout(() => {
                    navigate("/login");
                }, 1500);
            } else {
                showSnackbar(response.data.message || "Password reset failed", "error");
            }
        } catch (error) {
            showSnackbar(
                error.response?.data?.message || "Password reset failed",
                "error"
            );
        } finally {
            setLoading(false);
        }
    };

    // Resend OTP
    const handleResendOtp = async () => {
        try {
            setOtpLoading(true);
            const response = await API.post("/api/auth/forgot-password", {
                email: email,
            });

            if (response.data.success) {
                showSnackbar(response.data.message || "OTP resent successfully!", "success");
            } else {
                showSnackbar(response.data.message || "Failed to resend OTP", "error");
            }
        } catch (error) {
            showSnackbar(
                error.response?.data?.message || "Failed to resend OTP",
                "error"
            );
        } finally {
            setOtpLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "background.default",
                transition: "background-color 0.3s ease",
                px: 2,
                py: 4,
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    p: 4,
                    width: "100%",
                    maxWidth: 520,
                    borderRadius: 4,
                    border: 1,
                    borderColor: "divider",
                }}
            >
                <Box sx={{ textAlign: "center", mb: 3 }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        Forgot Password
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {step === 0
                            ? "Enter your email to reset your password"
                            : "Create a new password for your account"}
                    </Typography>
                </Box>

                <Stepper activeStep={step} sx={{ mb: 3 }}>
                    <Step>
                        <StepLabel>Verify Email</StepLabel>
                    </Step>
                    <Step>
                        <StepLabel>Reset Password</StepLabel>
                    </Step>
                </Stepper>

                {emailVerified && step === 1 && (
                    <Alert
                        icon={<TaskAltIcon />}
                        severity="success"
                        sx={{ mb: 3 }}
                    >
                        Email verified successfully! You can now reset your password.
                    </Alert>
                )}

                <form onSubmit={handleResetPassword}>
                    {/* Step 1: Email Verification */}
                    <Fade in={step === 0} timeout={400}>
                        <Box>
                            <TextField
                                fullWidth
                                label="Email Address"
                                name="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={emailVerified}
                                required
                                placeholder="you@example.com"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailIcon />
                                        </InputAdornment>
                                    ),
                                    endAdornment: emailVerified && (
                                        <InputAdornment position="end">
                                            <VerifiedIcon color="success" />
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{ mb: 2 }}
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                onClick={handleSendOtp}
                                disabled={!email || emailVerified || otpLoading}
                                sx={{ height: 48 }}
                            >
                                {otpLoading ? (
                                    <CircularProgress size={24} color="inherit" />
                                ) : emailVerified ? (
                                    "✓ Verified"
                                ) : (
                                    "Send Verification Code"
                                )}
                            </Button>

                            {!emailVerified && (
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ display: "block", mt: 1.5, textAlign: "center" }}
                                >
                                    We'll send a 6-digit verification code to your email
                                </Typography>
                            )}
                        </Box>
                    </Fade>

                    {/* Step 2: Reset Password */}
                    <Fade in={step === 1} timeout={400}>
                        <Box sx={{ display: step === 1 ? "block" : "none" }}>
                            <TextField
                                fullWidth
                                label="New Password"
                                name="newPassword"
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                placeholder="At least 6 characters"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockIcon />
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{ mb: 2 }}
                            />

                            <TextField
                                fullWidth
                                label="Confirm New Password"
                                name="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                placeholder="Re-enter your new password"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockIcon />
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{ mb: 3 }}
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                type="submit"
                                disabled={loading}
                                sx={{ height: 48 }}
                            >
                                {loading ? (
                                    <CircularProgress size={24} color="inherit" />
                                ) : (
                                    "Reset Password"
                                )}
                            </Button>
                        </Box>
                    </Fade>
                </form>

                <Box sx={{ mt: 3, textAlign: "center" }}>
                    <Typography variant="body2" color="text.secondary">
                        Remember your password?{" "}
                        <Link
                            component={RouterLink}
                            to="/login"
                            underline="hover"
                        >
                            Back to Login
                        </Link>
                    </Typography>
                </Box>
            </Paper>

            {/* OTP Dialog */}
            <Dialog
                open={otpOpen}
                onClose={() => setOtpOpen(false)}
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle>
                    <Typography variant="h6">Verify Your Email</Typography>
                </DialogTitle>

                <DialogContent>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Enter the 6-digit verification code sent to:
                        <br />
                        <strong>{email}</strong>
                    </Typography>

                    <TextField
                        fullWidth
                        label="Verification Code"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter 6-digit code"
                        autoFocus
                        inputProps={{
                            maxLength: 6,
                        }}
                    />

                    <Button
                        variant="text"
                        size="small"
                        onClick={handleResendOtp}
                        disabled={otpLoading}
                        sx={{ mt: 2 }}
                    >
                        {otpLoading ? "Sending..." : "Resend Code"}
                    </Button>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button onClick={() => setOtpOpen(false)}>Cancel</Button>
                    <Button
                        variant="contained"
                        onClick={handleVerifyOtp}
                        disabled={!otp || otp.length < 4}
                    >
                        Verify
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar - Bottom Right */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}

export default ForgotPassword;