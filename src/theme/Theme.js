// theme/Theme.js
import { createTheme, alpha } from "@mui/material/styles";

// Color palettes for Light and Dark modes
export const getDesignTokens = (mode) => {
    const isDark = mode === "dark";
    
    const colors = {
        primary: {
            main: isDark ? "#818CF8" : "#4F46E5", // Indigo 400 vs Indigo 600
            light: isDark ? "#A5B4FC" : "#818CF8",
            dark: isDark ? "#4F46E5" : "#3730A3",
            gradient: isDark 
                ? "linear-gradient(135deg, #818CF8 0%, #6366F1 100%)" 
                : "linear-gradient(135deg, #4F46E5 0%, #3730A3 100%)",
        },
        secondary: {
            main: isDark ? "#F472B6" : "#EC4899", // Pink 400 vs Pink 500
            light: isDark ? "#FBCFE8" : "#F472B6",
            dark: isDark ? "#EC4899" : "#BE185D",
            gradient: isDark 
                ? "linear-gradient(135deg, #F472B6 0%, #EC4899 100%)"
                : "linear-gradient(135deg, #EC4899 0%, #BE185D 100%)",
        },
        success: {
            main: isDark ? "#34D399" : "#10B981", // Emerald 400 vs Emerald 500
            light: isDark ? "#A7F3D0" : "#34D399",
            dark: isDark ? "#10B981" : "#047857",
            gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
        },
        warning: {
            main: isDark ? "#FBBF24" : "#F59E0B", // Amber 400 vs Amber 500
            light: isDark ? "#FDE68A" : "#FBBF24",
            dark: isDark ? "#F59E0B" : "#B45309",
            gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
        },
        info: {
            main: isDark ? "#60A5FA" : "#3B82F6", // Blue 400 vs Blue 500
            light: isDark ? "#BFDBFE" : "#60A5FA",
            dark: isDark ? "#3B82F6" : "#1D4ED8",
            gradient: "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
        },
        error: {
            main: isDark ? "#F87171" : "#EF4444", // Red 400 vs Red 500
            light: isDark ? "#FCA5A5" : "#F87171",
            dark: isDark ? "#EF4444" : "#B91C1C",
            gradient: "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
        },
        grey: {
            50: isDark ? "#0F172A" : "#F8FAFC",
            100: isDark ? "#1E293B" : "#F1F5F9",
            200: isDark ? "#334155" : "#E2E8F0",
            300: isDark ? "#475569" : "#CBD5E1",
            400: isDark ? "#64748B" : "#94A3B8",
            500: isDark ? "#94A3B8" : "#64748B",
            600: isDark ? "#CBD5E1" : "#475569",
            700: isDark ? "#E2E8F0" : "#334155",
            800: isDark ? "#F1F5F9" : "#1E293B",
            900: isDark ? "#F8FAFC" : "#0F172A",
        },
        background: {
            default: isDark ? "#0B0F19" : "#F8FAFC",
            paper: isDark ? "#111827" : "#FFFFFF",
        },
        text: {
            primary: isDark ? "#F8FAFC" : "#0F172A",
            secondary: isDark ? "#94A3B8" : "#475569",
            muted: isDark ? "#64748B" : "#94A3B8",
        },
    };

    return {
        palette: {
            mode,
            primary: colors.primary,
            secondary: colors.secondary,
            success: colors.success,
            warning: colors.warning,
            info: colors.info,
            error: colors.error,
            background: colors.background,
            text: colors.text,
            divider: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.08)",
            grey: colors.grey,
        },
        typography: {
            fontFamily: "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
            h1: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 800,
                fontSize: "2.5rem",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
            },
            h2: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "2rem",
                letterSpacing: "-0.01em",
                lineHeight: 1.3,
            },
            h3: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "1.75rem",
                lineHeight: 1.3,
                letterSpacing: "-0.01em",
            },
            h4: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "1.5rem",
                lineHeight: 1.4,
                letterSpacing: "-0.01em",
            },
            h5: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "1.25rem",
                lineHeight: 1.4,
            },
            h6: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "1rem",
                lineHeight: 1.5,
            },
            subtitle1: {
                fontSize: "1rem",
                fontWeight: 500,
                lineHeight: 1.5,
            },
            subtitle2: {
                fontSize: "0.875rem",
                fontWeight: 600,
                lineHeight: 1.5,
            },
            body1: {
                fontSize: "1rem",
                lineHeight: 1.7,
                color: isDark ? "#E2E8F0" : "#334155",
            },
            body2: {
                fontSize: "0.875rem",
                lineHeight: 1.6,
                color: isDark ? "#94A3B8" : "#475569",
            },
            button: {
                textTransform: "none",
                fontWeight: 600,
                letterSpacing: "0.01em",
            },
            caption: {
                fontSize: "0.75rem",
                lineHeight: 1.5,
                color: isDark ? "#64748B" : "#94A3B8",
            },
        },
        shape: {
            borderRadius: 12,
        },
        shadows: [
            "none",
            isDark ? "0 1px 2px rgba(0,0,0,0.5)" : "0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.02)",
            isDark ? "0 4px 6px -1px rgba(0,0,0,0.5)" : "0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.02)",
            isDark ? "0 10px 15px -3px rgba(0,0,0,0.5)" : "0 10px 15px -3px rgba(0,0,0,0.05), 0 4px 6px -2px rgba(0,0,0,0.02)",
            isDark ? "0 20px 25px -5px rgba(0,0,0,0.6)" : "0 20px 25px -5px rgba(0,0,0,0.06), 0 10px 10px -5px rgba(0,0,0,0.02)",
            isDark ? "0 25px 50px -12px rgba(0,0,0,0.7)" : "0 25px 50px -12px rgba(0,0,0,0.1)",
            ...Array(19).fill("none"),
        ],
        components: {
            MuiCssBaseline: {
                styleOverrides: {
                    "*": {
                        scrollbarWidth: "thin",
                        "&::-webkit-scrollbar": {
                            width: "8px",
                            height: "8px",
                        },
                        "&::-webkit-scrollbar-track": {
                            background: isDark ? "#0F172A" : "#F1F5F9",
                        },
                        "&::-webkit-scrollbar-thumb": {
                            background: isDark ? "#334155" : "#CBD5E1",
                            borderRadius: "10px",
                            "&:hover": {
                                background: isDark ? "#475569" : "#94A3B8",
                            },
                        },
                    },
                    body: {
                        backgroundColor: isDark ? "#0B0F19" : "#F8FAFC",
                        color: isDark ? "#F8FAFC" : "#0F172A",
                        transition: "background-color 0.3s ease, color 0.3s ease",
                    },
                },
            },
            MuiAppBar: {
                styleOverrides: {
                    root: {
                        backgroundImage: "none",
                        backgroundColor: isDark ? "rgba(11, 15, 25, 0.8)" : "rgba(248, 250, 252, 0.8)",
                        backdropFilter: "blur(20px)",
                        borderBottom: `1px solid ${isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.06)"}`,
                        boxShadow: "none",
                        color: isDark ? "#F8FAFC" : "#0F172A",
                    },
                },
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: "none",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        backgroundColor: isDark ? "#111827" : "#FFFFFF",
                    },
                },
            },
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 10,
                        padding: "10px 24px",
                        fontWeight: 600,
                        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                        boxShadow: "none",
                        "&:hover": {
                            transform: "translateY(-1.5px)",
                            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                        },
                    },
                    containedPrimary: {
                        background: colors.primary.gradient,
                        color: "#FFFFFF",
                        "&:hover": {
                            background: colors.primary.gradient,
                            opacity: 0.95,
                            boxShadow: `0 8px 20px ${alpha(colors.primary.main, isDark ? 0.3 : 0.25)}`,
                        },
                    },
                    containedSecondary: {
                        background: colors.secondary.gradient,
                        color: "#FFFFFF",
                        "&:hover": {
                            background: colors.secondary.gradient,
                            opacity: 0.95,
                            boxShadow: `0 8px 20px ${alpha(colors.secondary.main, isDark ? 0.3 : 0.25)}`,
                        },
                    },
                },
            },
            MuiCard: {
                styleOverrides: {
                    root: {
                        borderRadius: 16,
                        border: `1px solid ${isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.05)"}`,
                        boxShadow: isDark 
                            ? "0 4px 20px -2px rgba(0,0,0,0.4)" 
                            : "0 4px 20px -2px rgba(15, 23, 42, 0.05)",
                        background: isDark ? "#111827" : "#FFFFFF",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        "&:hover": {
                            transform: "translateY(-4px)",
                            boxShadow: isDark 
                                ? "0 12px 30px -4px rgba(0,0,0,0.6)" 
                                : "0 12px 30px -4px rgba(15, 23, 42, 0.1)",
                            borderColor: isDark ? "rgba(129, 140, 248, 0.3)" : "rgba(79, 70, 229, 0.2)",
                        },
                    },
                },
            },
            MuiTextField: {
                styleOverrides: {
                    root: {
                        "& .MuiOutlinedInput-root": {
                            borderRadius: 10,
                            backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
                            "& fieldset": {
                                borderColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(15, 23, 42, 0.1)",
                            },
                            "&:hover fieldset": {
                                borderColor: colors.primary.main,
                            },
                            "&.Mui-focused fieldset": {
                                borderColor: colors.primary.main,
                                borderWidth: "2px",
                            },
                        },
                    },
                },
            },
            MuiDrawer: {
                styleOverrides: {
                    paper: {
                        backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
                        borderRight: `1px solid ${isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.06)"}`,
                    },
                },
            },
        },
    };
};

export const theme = createTheme(getDesignTokens("light"));
export default theme;