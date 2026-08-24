import { useState, useEffect } from "react";
import {
    Box, Paper, TextField, Typography, Button, Link,
    CircularProgress, Dialog, DialogTitle, DialogContent,
    DialogActions, InputAdornment, Fade, Alert, Stepper,
    Step, StepLabel, Snackbar, Grid, Chip, Stack, Skeleton,
    useTheme, alpha, Divider,
} from "@mui/material";

import VerifiedIcon from "@mui/icons-material/Verified";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";
import {
    School, CalendarToday, Schedule, People, CheckCircle, Group,
} from "@mui/icons-material";

import { Link as RouterLink, useNavigate } from "react-router-dom";
import API from "../../api/API";
import GoogleAuthButton from "../../components/common/GoogleAuthButton";


// ─── Batch Card ──────────────────────────────────────────────────────────────
const BatchCard = ({ batch, selected, onSelect }) => {
    const theme = useTheme();
    const pct = batch.maxStudents
        ? Math.round(((batch.students?.length || 0) / batch.maxStudents) * 100)
        : 0;
    const isFull = batch.maxStudents && (batch.students?.length || 0) >= batch.maxStudents;
    const fmt = (d) => new Date(d).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });

    return (
        <Box
            onClick={() => !isFull && onSelect(batch._id)}
            sx={{
                p: 2,
                borderRadius: 3,
                border: `2px solid`,
                borderColor: selected
                    ? "primary.main"
                    : isFull
                        ? alpha(theme.palette.error.main, 0.3)
                        : alpha(theme.palette.divider, 0.7),
                bgcolor: selected
                    ? alpha(theme.palette.primary.main, 0.06)
                    : isFull
                        ? alpha(theme.palette.error.main, 0.03)
                        : "background.paper",
                cursor: isFull ? "not-allowed" : "pointer",
                transition: "all 0.2s ease",
                position: "relative",
                "&:hover": isFull ? {} : {
                    borderColor: "primary.main",
                    transform: "translateY(-2px)",
                    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
                },
            }}
        >
            {/* Selection badge */}
            {selected && (
                <Box sx={{ position: "absolute", top: 10, right: 10 }}>
                    <CheckCircle sx={{ color: "primary.main", fontSize: 22 }} />
                </Box>
            )}
            {isFull && (
                <Chip label="Full" color="error" size="small"
                    sx={{ position: "absolute", top: 10, right: 10, fontWeight: 700, fontSize: "0.65rem" }} />
            )}

            <Stack spacing={1}>
                <Box>
                    <Typography variant="subtitle1" fontWeight={700} sx={{ pr: selected ? 3 : 0 }}>
                        {batch.name}
                    </Typography>
                    <Typography variant="caption" fontFamily="monospace"
                        sx={{ bgcolor: alpha(theme.palette.primary.main, 0.08), px: 1, py: 0.2, borderRadius: 1, fontSize: "0.68rem" }}>
                        {batch.code}
                    </Typography>
                </Box>

                <Stack direction="row" spacing={1} alignItems="center">
                    <School sx={{ fontSize: 14, color: "text.secondary" }} />
                    <Typography variant="body2" color="text.secondary" noWrap>{batch.course}</Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                    <People sx={{ fontSize: 14, color: "text.secondary" }} />
                    <Typography variant="caption" color="text.secondary">
                        By {batch.trainer?.name || "Trainer"}
                    </Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                    <CalendarToday sx={{ fontSize: 14, color: "text.secondary" }} />
                    <Typography variant="caption" color="text.secondary">
                        {fmt(batch.startDate)} → {fmt(batch.endDate)}
                    </Typography>
                </Stack>

                {(batch.schedule?.time || batch.schedule?.days?.length > 0) && (
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Schedule sx={{ fontSize: 14, color: "text.secondary" }} />
                        <Typography variant="caption" color="text.secondary" noWrap>
                            {batch.schedule?.days?.slice(0, 3).join(", ")}
                            {batch.schedule?.days?.length > 3 ? ` +${batch.schedule.days.length - 3}` : ""}
                            {batch.schedule?.time ? ` • ${batch.schedule.time}` : ""}
                        </Typography>
                    </Stack>
                )}

                {batch.maxStudents && (
                    <Box>
                        <Stack direction="row" justifyContent="space-between">
                            <Typography variant="caption" color="text.secondary">
                                {batch.students?.length || 0} / {batch.maxStudents} students
                            </Typography>
                            <Typography variant="caption" sx={{ color: isFull ? "error.main" : "success.main", fontWeight: 700 }}>
                                {isFull ? "Full" : `${batch.maxStudents - (batch.students?.length || 0)} seats left`}
                            </Typography>
                        </Stack>
                        <Box sx={{ height: 4, borderRadius: 2, bgcolor: alpha(theme.palette.divider, 0.5), mt: 0.5, overflow: "hidden" }}>
                            <Box sx={{
                                height: "100%",
                                width: `${Math.min(pct, 100)}%`,
                                borderRadius: 2,
                                bgcolor: isFull ? "error.main" : pct > 75 ? "warning.main" : "success.main",
                                transition: "width 0.4s ease",
                            }} />
                        </Box>
                    </Box>
                )}
            </Stack>
        </Box>
    );
};

// ─── Main Register Component ──────────────────────────────────────────────────
function Register() {
    const navigate = useNavigate();
    const theme = useTheme();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [selectedBatchId, setSelectedBatchId] = useState("");
    const [batches, setBatches] = useState([]);
    const [batchLoading, setBatchLoading] = useState(false);

    const [loading, setLoading] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [otpOpen, setOtpOpen] = useState(false);
    const [otp, setOtp] = useState("");
    const [emailVerified, setEmailVerified] = useState(false);
    const [step, setStep] = useState(0); // 0=verify email, 1=select batch, 2=complete profile

    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const handleChange = (e) =>
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const showSnackbar = (message, severity = "success") =>
        setSnackbar({ open: true, message, severity });

    const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));
    const handleCloseOtpDialog = () => { setOtpOpen(false); setOtp(""); };

    // Fetch batches when moving to step 1
    useEffect(() => {
        if (step === 1) fetchBatches();
    }, [step]);

    const fetchBatches = async () => {
        try {
            setBatchLoading(true);
            const res = await API.get("/batches");
            setBatches(res.data.data || []);
        } catch {
            showSnackbar("Could not load batches. You can still register.", "warning");
        } finally {
            setBatchLoading(false);
        }
    };

    const handleSendOtp = async () => {
        if (!formData.email) { showSnackbar("Please enter your email address", "error"); return; }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) { showSnackbar("Please enter a valid email address", "error"); return; }
        try {
            setOtpLoading(true);
            await API.post("/otp/send-otp", { email: formData.email });
            setOtpOpen(true);
            showSnackbar("OTP sent successfully!", "success");
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to send OTP", "error");
        } finally { setOtpLoading(false); }
    };

    const handleVerifyOtp = async () => {
        if (!otp || otp.length < 6) { showSnackbar("Please enter the 6-digit code", "error"); return; }
        try {
            await API.post("/otp/verify-otp", { email: formData.email, otp });
            setEmailVerified(true);
            setOtpOpen(false);
            setOtp("");
            setStep(1); // Move to batch selection
            showSnackbar("Email verified successfully!", "success");
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Invalid OTP", "error");
        }
    };

    const handleResendOtp = async () => {
        try {
            setOtpLoading(true);
            await API.post("/otp/send-otp", { email: formData.email });
            showSnackbar("OTP resent successfully!", "success");
        } catch (error) {
            showSnackbar(error.response?.data?.message || "Failed to resend OTP", "error");
        } finally { setOtpLoading(false); }
    };

    const handleBatchNext = () => {
        if (!selectedBatchId) {
            showSnackbar("Please select a batch to continue", "error");
            return;
        }
        setStep(2);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!emailVerified) { showSnackbar("Please verify your email first", "error"); return; }
        if (formData.password !== formData.confirmPassword) { showSnackbar("Passwords do not match", "error"); return; }
        if (formData.password.length < 6) { showSnackbar("Password must be at least 6 characters", "error"); return; }

        try {
            setLoading(true);
            await API.post("/auth/register", {
                name: formData.name,
                password: formData.password,
                batchId: selectedBatchId || undefined,
            });
            showSnackbar("Registration successful! Welcome aboard 🎉", "success");
            setTimeout(() => navigate("/login"), 1500);
        } catch (error) {
            if (error.response?.status === 401) {
                setEmailVerified(false);
                setStep(0);
                setOtp("");
                showSnackbar("Your email verification expired. Please verify again.", "error");
            } else {
                showSnackbar(error.response?.data?.message || "Registration failed", "error");
            }
        } finally { setLoading(false); }
    };

    const STEPS = ["Verify Email", "Select Batch", "Create Account"];

    return (
        <Box sx={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            bgcolor: "background.default",
            transition: "background-color 0.3s ease",
            px: 2,
            py: 4,
        }}>
            <Paper elevation={3} sx={{
                p: { xs: 3, sm: 4 },
                width: "100%",
                maxWidth: step === 1 ? 760 : 520,
                borderRadius: 4,
                border: 1,
                borderColor: "divider",
                transition: "max-width 0.4s ease",
            }}>
                <Box sx={{ textAlign: "center", mb: 3 }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>Create Account</Typography>
                    <Typography variant="body2" color="text.secondary">
                        {step === 0 && "Start by verifying your email address"}
                        {step === 1 && "Choose a batch to join"}
                        {step === 2 && "Complete your profile to get started"}
                    </Typography>
                </Box>

                <Stepper activeStep={step} sx={{ mb: 4 }}>
                    {STEPS.map((label) => (
                        <Step key={label}><StepLabel>{label}</StepLabel></Step>
                    ))}
                </Stepper>

                {/* ── STEP 0: Email Verify ── */}
                <Fade in={step === 0} timeout={400}>
                    <Box sx={{ display: step === 0 ? "block" : "none" }}>
                        <TextField
                            fullWidth label="Email Address" name="email" type="email"
                            value={formData.email} onChange={handleChange}
                            disabled={emailVerified} required placeholder="you@example.com"
                            InputProps={{
                                startAdornment: <InputAdornment position="start"><EmailIcon /></InputAdornment>,
                                endAdornment: emailVerified && <InputAdornment position="end"><VerifiedIcon color="success" /></InputAdornment>,
                            }}
                            sx={{ mb: 2 }}
                        />
                        <Button fullWidth type="button" variant="contained" size="large"
                            onClick={handleSendOtp}
                            disabled={!formData.email || emailVerified || otpLoading}
                            sx={{ height: 48 }}>
                            {otpLoading ? <CircularProgress size={24} color="inherit" /> : emailVerified ? "✓ Verified" : "Send Verification Code"}
                        </Button>
                        {!emailVerified && (
                            <>
                                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5, textAlign: "center" }}>
                                    We'll send a 6-digit verification code to your email
                                </Typography>

                                <Box sx={{ display: "flex", alignItems: "center", my: 2.5 }}>
                                    <Divider sx={{ flex: 1 }} />
                                    <Typography variant="caption" color="text.secondary" sx={{ px: 1.5, fontWeight: 700 }}>
                                        OR REGISTER WITH
                                    </Typography>
                                    <Divider sx={{ flex: 1 }} />
                                </Box>

                                <GoogleAuthButton
                                    batchId={selectedBatchId}
                                    onError={(msg) => showSnackbar(msg, "error")}
                                    onAuthSuccess={(data) => {
                                        showSnackbar(data.message || "Google Registration successful!", "success");
                                        const role = data.user?.role;
                                        setTimeout(() => {
                                            if (role === "admin") navigate("/admin/dashboard");
                                            else if (role === "trainer") navigate("/trainer/dashboard");
                                            else if (role === "student") navigate("/student");
                                            else navigate("/dashboard");
                                        }, 800);
                                    }}
                                />
                            </>
                        )}
                    </Box>
                </Fade>

                {/* ── STEP 1: Batch Selection ── */}
                <Fade in={step === 1} timeout={400}>
                    <Box sx={{ display: step === 1 ? "block" : "none" }}>
                        {batchLoading ? (
                            <Grid container spacing={2}>
                                {[0, 1, 2].map((i) => <Grid size={{ xs: 12, sm: 6 }} key={i}><Skeleton variant="rounded" height={200} sx={{ borderRadius: 3 }} /></Grid>)}
                            </Grid>
                        ) : batches.length === 0 ? (
                            <Box sx={{ py: 5, textAlign: "center", color: "text.secondary" }}>
                                <Group sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                                <Typography variant="h6">No batches available</Typography>
                                <Typography variant="body2" mt={1}>Ask your trainer to create a batch, or skip to continue.</Typography>
                            </Box>
                        ) : (
                            <Grid container spacing={2}>
                                {batches.map((batch) => (
                                    <Grid size={{ xs: 12, sm: 6 }} key={batch._id}>
                                        <BatchCard
                                            batch={batch}
                                            selected={selectedBatchId === batch._id}
                                            onSelect={setSelectedBatchId}
                                        />
                                    </Grid>
                                ))}
                            </Grid>
                        )}

                        <Stack direction="row" justifyContent="space-between" mt={3} spacing={2}>
                            <Button variant="outlined" onClick={() => setStep(2)} sx={{ borderRadius: 2 }}>
                                Skip for now
                            </Button>
                            <Button variant="contained" onClick={handleBatchNext} disabled={!selectedBatchId}
                                sx={{ borderRadius: 2, flex: 1 }}>
                                Continue with Selected Batch
                            </Button>
                        </Stack>

                        {selectedBatchId && (
                            <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.06), border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}` }}>
                                <Typography variant="body2" color="primary" fontWeight={600}>
                                    ✓ Selected: {batches.find((b) => b._id === selectedBatchId)?.name}
                                </Typography>
                            </Box>
                        )}
                    </Box>
                </Fade>

                {/* ── STEP 2: Complete Profile ── */}
                <Fade in={step === 2} timeout={400}>
                    <Box sx={{ display: step === 2 ? "block" : "none" }}>
                        <form onSubmit={handleSubmit}>
                            {selectedBatchId && (
                                <Box sx={{ mb: 2, p: 1.5, borderRadius: 2, bgcolor: alpha(theme.palette.success.main, 0.06), border: `1px solid ${alpha(theme.palette.success.main, 0.2)}` }}>
                                    <Typography variant="body2" color="success.main" fontWeight={600}>
                                        ✓ Batch: {batches.find((b) => b._id === selectedBatchId)?.name}
                                    </Typography>
                                </Box>
                            )}

                            <TextField fullWidth label="Full Name" name="name" value={formData.name}
                                onChange={handleChange} required placeholder="John Doe"
                                InputProps={{ startAdornment: <InputAdornment position="start"><PersonIcon /></InputAdornment> }}
                                sx={{ mb: 2 }} />

                            <TextField fullWidth label="Password" name="password" type="password"
                                value={formData.password} onChange={handleChange}
                                required placeholder="At least 6 characters"
                                InputProps={{ startAdornment: <InputAdornment position="start"><LockIcon /></InputAdornment> }}
                                sx={{ mb: 2 }} />

                            <TextField fullWidth label="Confirm Password" name="confirmPassword" type="password"
                                value={formData.confirmPassword} onChange={handleChange}
                                required placeholder="Re-enter your password"
                                InputProps={{ startAdornment: <InputAdornment position="start"><LockIcon /></InputAdornment> }}
                                sx={{ mb: 3 }} />

                            <Button fullWidth type="submit" variant="contained" size="large"
                                disabled={loading} sx={{ height: 48 }}>
                                {loading ? <CircularProgress size={24} color="inherit" /> : "Create Account"}
                            </Button>

                            <Button fullWidth type="button" variant="text" sx={{ mt: 1 }}
                                onClick={() => setStep(1)}>
                                ← Back to batch selection
                            </Button>
                        </form>
                    </Box>
                </Fade>

                <Box sx={{ mt: 3, textAlign: "center" }}>
                    <Typography variant="body2" color="text.secondary">
                        Already have an account?{" "}
                        <Link component={RouterLink} to="/login" underline="hover">Sign In</Link>
                    </Typography>
                </Box>
            </Paper>

            {/* OTP Dialog */}
            <Dialog open={otpOpen} onClose={handleCloseOtpDialog} maxWidth="xs" fullWidth>
                <DialogTitle><Typography variant="h6">Verify Your Email</Typography></DialogTitle>
                <DialogContent>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Enter the 6-digit verification code sent to:<br />
                        <strong>{formData.email}</strong>
                    </Typography>
                    <TextField fullWidth label="Verification Code" value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter 6-digit code" autoFocus inputProps={{ maxLength: 6 }} />
                    <Button type="button" variant="text" size="small" onClick={handleResendOtp}
                        disabled={otpLoading} sx={{ mt: 2 }}>
                        {otpLoading ? "Sending..." : "Resend Code"}
                    </Button>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button type="button" onClick={handleCloseOtpDialog}>Cancel</Button>
                    <Button type="button" variant="contained" onClick={handleVerifyOtp}
                        disabled={!otp || otp.length < 6}>
                        Verify
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant="filled" sx={{ width: "100%" }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}

export default Register;