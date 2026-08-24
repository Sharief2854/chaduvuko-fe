import { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Typography,
  Button,
  Link,
  CircularProgress,
  Snackbar,
  Alert,
  InputAdornment,
  Divider,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import API from "../../api/API";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import GoogleAuthButton from "../../components/common/GoogleAuthButton";


function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      showSnackbar("Please fill in all fields", "error");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      if (response.data.success) {
        // Store Access Token
        localStorage.setItem("token", response.data.accessToken);

        // Store User Data
        localStorage.setItem("user", JSON.stringify(response.data.user));

        showSnackbar(response.data.message || "Login successful!", "success");

        const role = response.data.user.role;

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
        }, 1500);
      } else {
        showSnackbar(response.data.message || "Login Failed", "error");
      }
    } catch (error) {
      console.error(error);
      showSnackbar(
        error.response?.data?.message || "Login Failed",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
        bgcolor: "background.default",
        transition: "background-color 0.3s ease",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 450,
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <Box display="flex" justifyContent="center" mb={2}>
          <Box
            component="img"
            src="/logo.jpg"
            alt="Codegnan LMS Logo"
            sx={{
              width: 54,
              height: 54,
              borderRadius: "14px",
              objectFit: "cover",
              boxShadow: "0 4px 14px rgba(0,86,210,0.25)"
            }}
          />
        </Box>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          fontWeight="bold"
        >
          Login
        </Typography>

        <Typography
          variant="body2"
          align="center"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Sign in to your account
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon />
                </InputAdornment>
              ),
            }}
          />

          <Box sx={{ textAlign: "right", mt: 1 }}>
            <Link
              component={RouterLink}
              to="/forgotPassword"
              underline="hover"
            >
              Forgot Password?
            </Link>
          </Box>

          <Button
            fullWidth
            variant="contained"
            type="submit"
            disabled={loading}
            sx={{ mt: 2.5, height: 40, fontWeight: 700, borderRadius: 2.5 }}
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : "Sign In"}
          </Button>
        </form>

        <Box sx={{ display: "flex", alignItems: "center", my: 2.5 }}>
          <Divider sx={{ flex: 1 }} />
          <Typography variant="caption" color="text.secondary" sx={{ px: 1.5, fontWeight: 700 }}>
            OR
          </Typography>
          <Divider sx={{ flex: 1 }} />
        </Box>

        <GoogleAuthButton
          onError={(msg) => showSnackbar(msg, "error")}
          onAuthSuccess={(data) => {
            showSnackbar(data.message || "Google Login successful!", "success");
            const role = data.user?.role;
            setTimeout(() => {
              if (role === "admin") navigate("/admin/dashboard");
              else if (role === "trainer") navigate("/trainer/dashboard");
              else if (role === "student") navigate("/student");
              else navigate("/dashboard");
            }, 800);
          }}
        />

        <Typography align="center" sx={{ mt: 3 }}>
          Don't have an account?{" "}
          <Link component={RouterLink} to="/register" underline="hover" fontWeight={700}>
            Register
          </Link>
        </Typography>
      </Paper>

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

export default Login;