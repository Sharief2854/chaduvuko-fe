// theme/Theme.js
import { createTheme, alpha } from "@mui/material/styles";

export const getDesignTokens = (mode) => {
    const isDark = mode === "dark";

    // ── Color System ─────────────────────────────────────────────────────────
    // Professional slate-blue palette — authoritative, clean, LMS-grade
    const primary = {
        main:  isDark ? "#5C93FC" : "#0056D2",
        light: isDark ? "#82AEFF" : "#2A75E6",
        dark:  isDark ? "#2A75E6" : "#003E9E",
        contrastText: "#FFFFFF",
    };

    const secondary = {
        main:  isDark ? "#94A3B8" : "#475569",
        light: isDark ? "#CBD5E1" : "#64748B",
        dark:  isDark ? "#64748B" : "#334155",
        contrastText: "#FFFFFF",
    };

    const success = {
        main:  isDark ? "#22C55E" : "#16A34A",
        light: isDark ? "#4ADE80" : "#22C55E",
        dark:  isDark ? "#16A34A" : "#166534",
    };

    const warning = {
        main:  isDark ? "#F59E0B" : "#D97706",
        light: isDark ? "#FCD34D" : "#F59E0B",
        dark:  isDark ? "#D97706" : "#B45309",
    };

    const error = {
        main:  isDark ? "#F87171" : "#DC2626",
        light: isDark ? "#FCA5A5" : "#F87171",
        dark:  isDark ? "#EF4444" : "#991B1B",
    };

    const info = {
        main:  isDark ? "#38BDF8" : "#0284C7",
        light: isDark ? "#7DD3FC" : "#38BDF8",
        dark:  isDark ? "#0284C7" : "#075985",
    };

    const bg = {
        default: isDark ? "#0D1117" : "#F4F6F9",
        paper:   isDark ? "#161B22" : "#FFFFFF",
        subtle:  isDark ? "#1C2333" : "#F8FAFC",
    };

    const text = {
        primary:   isDark ? "#E2E8F0" : "#0F172A",
        secondary: isDark ? "#8B9DB5" : "#4B5563",
        disabled:  isDark ? "#4B5563" : "#9CA3AF",
    };

    return {
        palette: {
            mode,
            primary,
            secondary,
            success,
            warning,
            error,
            info,
            background: bg,
            text,
            divider: isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)",
            grey: {
                50:  isDark ? "#0D1117" : "#F8FAFC",
                100: isDark ? "#161B22" : "#F1F5F9",
                200: isDark ? "#1C2333" : "#E2E8F0",
                300: isDark ? "#263147" : "#CBD5E1",
                400: isDark ? "#3D4F6B" : "#94A3B8",
                500: isDark ? "#5B7094" : "#64748B",
                600: isDark ? "#8B9DB5" : "#475569",
                700: isDark ? "#B0BFCF" : "#334155",
                800: isDark ? "#CBD5E1" : "#1E293B",
                900: isDark ? "#E2E8F0" : "#0F172A",
            },
        },

        // ── Typography ────────────────────────────────────────────────────────
        // Compact but crisp — Inter for body, Plus Jakarta Sans for headings
        typography: {
            fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
            fontSize: 13, // base = 13px instead of 16px for tighter feel

            h1: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "1.75rem",    // 28px
                lineHeight: 1.25,
                letterSpacing: "-0.02em",
            },
            h2: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "1.375rem",  // 22px
                lineHeight: 1.3,
                letterSpacing: "-0.015em",
            },
            h3: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "1.125rem",  // 18px
                lineHeight: 1.4,
                letterSpacing: "-0.01em",
            },
            h4: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "1rem",      // 16px
                lineHeight: 1.4,
                letterSpacing: "-0.01em",
            },
            h5: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.9375rem", // 15px
                lineHeight: 1.4,
            },
            h6: {
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.875rem",  // 14px
                lineHeight: 1.5,
            },
            subtitle1: {
                fontSize: "0.875rem",  // 14px
                fontWeight: 500,
                lineHeight: 1.5,
            },
            subtitle2: {
                fontSize: "0.8125rem", // 13px
                fontWeight: 600,
                lineHeight: 1.5,
            },
            body1: {
                fontSize: "0.875rem",  // 14px
                lineHeight: 1.6,
            },
            body2: {
                fontSize: "0.8125rem", // 13px
                lineHeight: 1.55,
                color: text.secondary,
            },
            button: {
                textTransform: "none",
                fontWeight: 500,
                fontSize: "0.8125rem", // 13px
                letterSpacing: "0.01em",
            },
            caption: {
                fontSize: "0.75rem",   // 12px
                lineHeight: 1.4,
                color: text.secondary,
            },
            overline: {
                fontSize: "0.6875rem", // 11px
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
            },
        },

        // ── Shape ─────────────────────────────────────────────────────────────
        shape: { borderRadius: 8 },

        // ── Spacing ───────────────────────────────────────────────────────────
        // Keep default 8px unit but components will use smaller multiples
        spacing: 8,

        // ── Shadows ───────────────────────────────────────────────────────────
        shadows: [
            "none",
            isDark
                ? "0 1px 3px rgba(0,0,0,0.4)"
                : "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
            isDark
                ? "0 2px 6px rgba(0,0,0,0.45)"
                : "0 2px 6px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)",
            isDark
                ? "0 4px 12px rgba(0,0,0,0.5)"
                : "0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)",
            isDark
                ? "0 8px 20px rgba(0,0,0,0.55)"
                : "0 8px 20px rgba(0,0,0,0.07), 0 3px 6px rgba(0,0,0,0.04)",
            isDark
                ? "0 12px 28px rgba(0,0,0,0.6)"
                : "0 12px 28px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)",
            ...Array(19).fill("none"),
        ],

        // ── Component overrides ───────────────────────────────────────────────
        components: {

            // ─ CSS Baseline ──────────────────────────────────────────────────
            MuiCssBaseline: {
                styleOverrides: {
                    "*": {
                        scrollbarWidth: "thin",
                        scrollbarColor: isDark
                            ? "#263147 transparent"
                            : "#CBD5E1 transparent",
                        "&::-webkit-scrollbar": { width: "5px", height: "5px" },
                        "&::-webkit-scrollbar-track": { background: "transparent" },
                        "&::-webkit-scrollbar-thumb": {
                            background: isDark ? "#263147" : "#CBD5E1",
                            borderRadius: "6px",
                            "&:hover": {
                                background: isDark ? "#3D4F6B" : "#94A3B8",
                            },
                        },
                    },
                    body: {
                        backgroundColor: bg.default,
                        color: text.primary,
                        fontSize: "0.875rem",
                        lineHeight: 1.6,
                        transition: "background-color 0.2s ease",
                    },
                    "a": {
                        color: primary.main,
                        textDecoration: "none",
                        "&:hover": { textDecoration: "underline" },
                    },
                },
            },

            // ─ AppBar ────────────────────────────────────────────────────────
            MuiAppBar: {
                defaultProps: { elevation: 0 },
                styleOverrides: {
                    root: {
                        backgroundImage: "none",
                        backgroundColor: isDark
                            ? "rgba(13,17,23,0.92)"
                            : "rgba(255,255,255,0.95)",
                        backdropFilter: "blur(12px)",
                        borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                        boxShadow: "none",
                        color: text.primary,
                    },
                },
            },

            // ─ Toolbar ───────────────────────────────────────────────────────
            MuiToolbar: {
                styleOverrides: {
                    root: {
                        minHeight: "52px !important",
                        paddingLeft: "16px !important",
                        paddingRight: "16px !important",
                    },
                },
            },

            // ─ Drawer ────────────────────────────────────────────────────────
            MuiDrawer: {
                styleOverrides: {
                    paper: {
                        backgroundColor: isDark ? "#0D1117" : "#FFFFFF",
                        borderRight: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                        boxShadow: "none",
                    },
                },
            },

            // ─ Button ────────────────────────────────────────────────────────
            MuiButton: {
                defaultProps: { size: "small", disableElevation: true },
                styleOverrides: {
                    root: {
                        borderRadius: 4,
                        fontWeight: 500,
                        fontSize: "0.75rem",
                        lineHeight: 1.4,
                        letterSpacing: "0.01em",
                        boxShadow: "none",
                        transition: "all 0.15s ease",
                        "&:hover": {
                            boxShadow: "none",
                            transform: "none",
                        },
                    },
                    sizeSmall: {
                        padding: "2.5px 8px",
                        fontSize: "0.6875rem",
                    },
                    sizeMedium: {
                        padding: "4px 12px",
                        fontSize: "0.75rem",
                    },
                    sizeLarge: {
                        padding: "6px 16px",
                        fontSize: "0.8125rem",
                    },
                    containedPrimary: {
                        backgroundColor: primary.main,
                        "&:hover": {
                            backgroundColor: primary.dark,
                            boxShadow: "none",
                        },
                    },
                    containedSecondary: {
                        backgroundColor: secondary.main,
                        "&:hover": {
                            backgroundColor: secondary.dark,
                            boxShadow: "none",
                        },
                    },
                    outlinedPrimary: {
                        borderColor: alpha(primary.main, 0.35),
                        "&:hover": {
                            borderColor: primary.main,
                            backgroundColor: alpha(primary.main, 0.04),
                        },
                    },
                    text: {
                        "&:hover": {
                            backgroundColor: isDark
                                ? "rgba(255,255,255,0.05)"
                                : "rgba(0,0,0,0.04)",
                        },
                    },
                },
            },

            // ─ IconButton ────────────────────────────────────────────────────
            MuiIconButton: {
                defaultProps: { size: "small" },
                styleOverrides: {
                    root: {
                        borderRadius: 6,
                        transition: "all 0.15s ease",
                        "&:hover": {
                            backgroundColor: isDark
                                ? "rgba(255,255,255,0.06)"
                                : "rgba(0,0,0,0.05)",
                        },
                    },
                    sizeSmall: { padding: 5 },
                    sizeMedium: { padding: 7 },
                },
            },

            // ─ Paper ─────────────────────────────────────────────────────────
            MuiPaper: {
                defaultProps: { elevation: 0 },
                styleOverrides: {
                    root: {
                        backgroundImage: "none",
                        backgroundColor: bg.paper,
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                        borderRadius: 8,
                    },
                    elevation0: { boxShadow: "none" },
                    elevation1: {
                        boxShadow: isDark
                            ? "0 1px 3px rgba(0,0,0,0.4)"
                            : "0 1px 3px rgba(0,0,0,0.06)",
                    },
                    elevation2: {
                        boxShadow: isDark
                            ? "0 2px 8px rgba(0,0,0,0.45)"
                            : "0 2px 8px rgba(0,0,0,0.07)",
                    },
                },
            },

            // ─ Card ──────────────────────────────────────────────────────────
            MuiCard: {
                defaultProps: { elevation: 0 },
                styleOverrides: {
                    root: {
                        borderRadius: 8,
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                        backgroundColor: bg.paper,
                        boxShadow: "none",
                        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                        "&:hover": {
                            borderColor: isDark
                                ? "rgba(99,102,241,0.3)"
                                : "rgba(67,56,202,0.2)",
                            boxShadow: isDark
                                ? "0 4px 16px rgba(0,0,0,0.4)"
                                : "0 4px 16px rgba(0,0,0,0.08)",
                        },
                    },
                },
            },

            // ─ CardContent ───────────────────────────────────────────────────
            MuiCardContent: {
                styleOverrides: {
                    root: {
                        padding: "16px",
                        "&:last-child": { paddingBottom: "16px" },
                    },
                },
            },

            // ─ CardHeader ────────────────────────────────────────────────────
            MuiCardHeader: {
                styleOverrides: {
                    root: { padding: "14px 16px" },
                    title: { fontSize: "0.875rem", fontWeight: 600 },
                    subheader: { fontSize: "0.75rem" },
                },
            },

            // ─ TextField & Input ─────────────────────────────────────────────
            MuiTextField: {
                defaultProps: { size: "small" },
            },
            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        borderRadius: 6,
                        fontSize: "0.8125rem",
                        backgroundColor: isDark ? "#1C2333" : "#FFFFFF",
                        transition: "box-shadow 0.15s ease",
                        "& fieldset": {
                            borderColor: isDark
                                ? "rgba(255,255,255,0.1)"
                                : "rgba(0,0,0,0.12)",
                            transition: "border-color 0.15s ease",
                        },
                        "&:hover fieldset": {
                            borderColor: isDark
                                ? "rgba(255,255,255,0.2)"
                                : "rgba(0,0,0,0.25)",
                        },
                        "&.Mui-focused fieldset": {
                            borderColor: primary.main,
                            borderWidth: "1.5px",
                        },
                        "&.Mui-focused": {
                            boxShadow: `0 0 0 3px ${alpha(primary.main, 0.12)}`,
                        },
                    },
                    input: {
                        padding: "7px 12px",
                        fontSize: "0.8125rem",
                    },
                    inputSizeSmall: {
                        padding: "5px 10px",
                        fontSize: "0.8125rem",
                    },
                },
            },
            MuiInputLabel: {
                styleOverrides: {
                    root: { fontSize: "0.8125rem" },
                    sizeSmall: { fontSize: "0.8125rem" },
                },
            },
            MuiFormHelperText: {
                styleOverrides: {
                    root: { fontSize: "0.7rem", marginTop: 3 },
                },
            },

            // ─ Select ────────────────────────────────────────────────────────
            MuiSelect: {
                defaultProps: { size: "small" },
            },

            // ─ Autocomplete ──────────────────────────────────────────────────
            MuiAutocomplete: {
                styleOverrides: {
                    paper: { borderRadius: 6, fontSize: "0.8125rem" },
                    option: { fontSize: "0.8125rem", minHeight: 32 },
                    listbox: { padding: "4px" },
                },
            },

            // ─ MenuItem ──────────────────────────────────────────────────────
            MuiMenuItem: {
                styleOverrides: {
                    root: {
                        fontSize: "0.8125rem",
                        minHeight: 32,
                        paddingTop: 5,
                        paddingBottom: 5,
                        borderRadius: 4,
                        margin: "1px 4px",
                        "&:hover": {
                            backgroundColor: isDark
                                ? "rgba(255,255,255,0.06)"
                                : "rgba(0,0,0,0.04)",
                        },
                        "&.Mui-selected": {
                            backgroundColor: isDark
                                ? alpha(primary.main, 0.18)
                                : alpha(primary.main, 0.08),
                            "&:hover": {
                                backgroundColor: isDark
                                    ? alpha(primary.main, 0.24)
                                    : alpha(primary.main, 0.12),
                            },
                        },
                    },
                },
            },

            // ─ Menu ──────────────────────────────────────────────────────────
            MuiMenu: {
                styleOverrides: {
                    paper: {
                        borderRadius: 8,
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                        boxShadow: isDark
                            ? "0 8px 24px rgba(0,0,0,0.5)"
                            : "0 8px 24px rgba(0,0,0,0.1)",
                        minWidth: 160,
                    },
                    list: { padding: "4px" },
                },
            },

            // ─ Chip ──────────────────────────────────────────────────────────
            MuiChip: {
                defaultProps: { size: "small" },
                styleOverrides: {
                    root: {
                        borderRadius: 5,
                        fontWeight: 500,
                        fontSize: "0.7rem",
                        height: 22,
                    },
                    sizeSmall: {
                        height: 20,
                        fontSize: "0.6875rem",
                        "& .MuiChip-label": { padding: "0 7px" },
                    },
                    sizeMedium: {
                        height: 26,
                        fontSize: "0.75rem",
                        "& .MuiChip-label": { padding: "0 9px" },
                    },
                    colorPrimary: {
                        backgroundColor: isDark
                            ? alpha(primary.main, 0.2)
                            : alpha(primary.main, 0.1),
                        color: primary.light,
                        "&.MuiChip-outlined": {
                            borderColor: alpha(primary.main, 0.4),
                        },
                    },
                    colorSuccess: {
                        backgroundColor: isDark
                            ? alpha(success.main, 0.2)
                            : alpha(success.main, 0.1),
                        color: isDark ? success.light : success.dark,
                    },
                    colorWarning: {
                        backgroundColor: isDark
                            ? alpha(warning.main, 0.2)
                            : alpha(warning.main, 0.1),
                        color: isDark ? warning.light : warning.dark,
                    },
                    colorError: {
                        backgroundColor: isDark
                            ? alpha(error.main, 0.2)
                            : alpha(error.main, 0.1),
                        color: isDark ? error.light : error.dark,
                    },
                    colorInfo: {
                        backgroundColor: isDark
                            ? alpha(info.main, 0.2)
                            : alpha(info.main, 0.1),
                        color: isDark ? info.light : info.dark,
                    },
                },
            },

            // ─ Tabs ──────────────────────────────────────────────────────────
            MuiTabs: {
                styleOverrides: {
                    root: { minHeight: 38 },
                    indicator: {
                        height: 2,
                        borderRadius: "2px 2px 0 0",
                    },
                },
            },
            MuiTab: {
                styleOverrides: {
                    root: {
                        minHeight: 38,
                        fontSize: "0.8125rem",
                        fontWeight: 500,
                        textTransform: "none",
                        padding: "6px 14px",
                        minWidth: "auto",
                        "&.Mui-selected": { fontWeight: 600 },
                    },
                },
            },

            // ─ Table ─────────────────────────────────────────────────────────
            MuiTable: {
                styleOverrides: {
                    root: { fontSize: "0.8125rem" },
                },
            },
            MuiTableHead: {
                styleOverrides: {
                    root: {
                        "& .MuiTableCell-head": {
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                            color: text.secondary,
                            backgroundColor: isDark
                                ? "rgba(255,255,255,0.03)"
                                : "rgba(0,0,0,0.02)",
                            padding: "8px 14px",
                            borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                        },
                    },
                },
            },
            MuiTableCell: {
                styleOverrides: {
                    root: {
                        fontSize: "0.8125rem",
                        padding: "9px 14px",
                        borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"}`,
                    },
                },
            },
            MuiTableRow: {
                styleOverrides: {
                    root: {
                        transition: "background-color 0.1s ease",
                        "&:hover td": {
                            backgroundColor: isDark
                                ? "rgba(255,255,255,0.025)"
                                : "rgba(0,0,0,0.02)",
                        },
                        "&:last-child td": { borderBottom: "none" },
                    },
                },
            },

            // ─ Dialog ────────────────────────────────────────────────────────
            MuiDialog: {
                styleOverrides: {
                    paper: {
                        borderRadius: 10,
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                        boxShadow: isDark
                            ? "0 20px 60px rgba(0,0,0,0.7)"
                            : "0 20px 60px rgba(0,0,0,0.12)",
                    },
                },
            },
            MuiDialogTitle: {
                styleOverrides: {
                    root: {
                        fontSize: "0.9375rem",
                        fontWeight: 600,
                        padding: "16px 20px 12px",
                        borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                    },
                },
            },
            MuiDialogContent: {
                styleOverrides: {
                    root: { padding: "16px 20px" },
                },
            },
            MuiDialogActions: {
                styleOverrides: {
                    root: {
                        padding: "10px 20px 16px",
                        gap: 8,
                        borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                    },
                },
            },

            // ─ Alert ─────────────────────────────────────────────────────────
            MuiAlert: {
                defaultProps: { variant: "outlined" },
                styleOverrides: {
                    root: {
                        borderRadius: 7,
                        fontSize: "0.8125rem",
                        padding: "7px 14px",
                        alignItems: "center",
                    },
                    icon: { padding: "0", fontSize: "1rem" },
                    message: { padding: "0" },
                    outlinedSuccess: {
                        borderColor: alpha(success.main, 0.4),
                        backgroundColor: alpha(success.main, isDark ? 0.08 : 0.05),
                        color: isDark ? success.light : success.dark,
                    },
                    outlinedError: {
                        borderColor: alpha(error.main, 0.4),
                        backgroundColor: alpha(error.main, isDark ? 0.08 : 0.05),
                        color: isDark ? error.light : error.dark,
                    },
                    outlinedWarning: {
                        borderColor: alpha(warning.main, 0.4),
                        backgroundColor: alpha(warning.main, isDark ? 0.08 : 0.05),
                        color: isDark ? warning.light : warning.dark,
                    },
                    outlinedInfo: {
                        borderColor: alpha(info.main, 0.4),
                        backgroundColor: alpha(info.main, isDark ? 0.08 : 0.05),
                        color: isDark ? info.light : info.dark,
                    },
                },
            },

            // ─ Tooltip ───────────────────────────────────────────────────────
            MuiTooltip: {
                defaultProps: { arrow: true, placement: "top" },
                styleOverrides: {
                    tooltip: {
                        fontSize: "0.7rem",
                        borderRadius: 5,
                        padding: "4px 9px",
                        backgroundColor: isDark ? "#263147" : "#1E293B",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    },
                    arrow: {
                        color: isDark ? "#263147" : "#1E293B",
                    },
                },
            },

            // ─ Avatar ────────────────────────────────────────────────────────
            MuiAvatar: {
                styleOverrides: {
                    root: {
                        width: 32,
                        height: 32,
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        backgroundColor: alpha(primary.main, 0.15),
                        color: primary.main,
                    },
                },
            },

            // ─ Badge ─────────────────────────────────────────────────────────
            MuiBadge: {
                styleOverrides: {
                    badge: {
                        fontSize: "0.625rem",
                        minWidth: 16,
                        height: 16,
                        padding: "0 4px",
                        fontWeight: 600,
                    },
                },
            },

            // ─ ListItem / ListItemButton ──────────────────────────────────────
            MuiListItem: {
                styleOverrides: {
                    root: { paddingTop: 2, paddingBottom: 2 },
                },
            },
            MuiListItemButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 6,
                        margin: "1px 4px",
                        fontSize: "0.8125rem",
                        paddingTop: 6,
                        paddingBottom: 6,
                        transition: "all 0.15s ease",
                        "&:hover": {
                            backgroundColor: isDark
                                ? "rgba(255,255,255,0.05)"
                                : "rgba(0,0,0,0.04)",
                        },
                        "&.Mui-selected": {
                            backgroundColor: isDark
                                ? alpha(primary.main, 0.18)
                                : alpha(primary.main, 0.08),
                            color: primary.main,
                            "&:hover": {
                                backgroundColor: isDark
                                    ? alpha(primary.main, 0.24)
                                    : alpha(primary.main, 0.12),
                            },
                            "& .MuiListItemIcon-root": {
                                color: primary.main,
                            },
                        },
                    },
                },
            },
            MuiListItemIcon: {
                styleOverrides: {
                    root: {
                        minWidth: 34,
                        color: text.secondary,
                        "& svg": { fontSize: "1.1rem" },
                    },
                },
            },
            MuiListItemText: {
                styleOverrides: {
                    primary: { fontSize: "0.8125rem", fontWeight: 500 },
                    secondary: { fontSize: "0.75rem" },
                },
            },

            // ─ Divider ───────────────────────────────────────────────────────
            MuiDivider: {
                styleOverrides: {
                    root: {
                        borderColor: isDark
                            ? "rgba(255,255,255,0.07)"
                            : "rgba(0,0,0,0.07)",
                    },
                },
            },

            // ─ Breadcrumbs ───────────────────────────────────────────────────
            MuiBreadcrumbs: {
                styleOverrides: {
                    root: { fontSize: "0.75rem" },
                    separator: { color: text.secondary },
                },
            },

            // ─ Pagination ────────────────────────────────────────────────────
            MuiPaginationItem: {
                styleOverrides: {
                    root: {
                        fontSize: "0.75rem",
                        minWidth: 28,
                        height: 28,
                        borderRadius: 5,
                    },
                },
            },

            // ─ Switch ────────────────────────────────────────────────────────
            MuiSwitch: {
                defaultProps: { size: "small" },
                styleOverrides: {
                    root: { padding: 6 },
                    thumb: { width: 14, height: 14 },
                    track: { borderRadius: 8 },
                },
            },

            // ─ Checkbox / Radio ───────────────────────────────────────────────
            MuiCheckbox: {
                defaultProps: { size: "small" },
                styleOverrides: {
                    root: {
                        padding: 5,
                        "& svg": { fontSize: "1.1rem" },
                    },
                },
            },
            MuiRadio: {
                defaultProps: { size: "small" },
                styleOverrides: {
                    root: { padding: 5 },
                },
            },

            // ─ Accordion ─────────────────────────────────────────────────────
            MuiAccordion: {
                defaultProps: { elevation: 0, disableGutters: true },
                styleOverrides: {
                    root: {
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                        borderRadius: "8px !important",
                        marginBottom: 6,
                        backgroundColor: bg.paper,
                        "&::before": { display: "none" },
                    },
                },
            },
            MuiAccordionSummary: {
                styleOverrides: {
                    root: { padding: "0 14px", minHeight: 44 },
                    content: {
                        fontSize: "0.8125rem",
                        fontWeight: 500,
                        margin: "10px 0",
                    },
                },
            },
            MuiAccordionDetails: {
                styleOverrides: {
                    root: {
                        padding: "8px 14px 14px",
                        fontSize: "0.8125rem",
                    },
                },
            },

            // ─ Stepper ───────────────────────────────────────────────────────
            MuiStepLabel: {
                styleOverrides: {
                    label: { fontSize: "0.8125rem" },
                },
            },

            // ─ Skeleton ──────────────────────────────────────────────────────
            MuiSkeleton: {
                defaultProps: { animation: "wave" },
                styleOverrides: {
                    root: { borderRadius: 6 },
                },
            },

            // ─ CircularProgress ───────────────────────────────────────────────
            MuiCircularProgress: {
                defaultProps: { size: 24, thickness: 3.5 },
            },

            // ─ LinearProgress ─────────────────────────────────────────────────
            MuiLinearProgress: {
                styleOverrides: {
                    root: { borderRadius: 4, height: 5 },
                    bar: { borderRadius: 4 },
                },
            },

            // ─ Snackbar ───────────────────────────────────────────────────────
            MuiSnackbar: {
                defaultProps: {
                    anchorOrigin: { vertical: "bottom", horizontal: "right" },
                    autoHideDuration: 4000,
                },
            },

            // ─ Container ──────────────────────────────────────────────────────
            MuiContainer: {
                styleOverrides: {
                    root: {
                        paddingLeft: "20px",
                        paddingRight: "20px",
                        "@media (min-width: 600px)": {
                            paddingLeft: "24px",
                            paddingRight: "24px",
                        },
                    },
                },
            },

            // ─ Fab ────────────────────────────────────────────────────────────
            MuiFab: {
                defaultProps: { size: "small" },
                styleOverrides: {
                    root: {
                        boxShadow: isDark
                            ? "0 4px 14px rgba(0,0,0,0.5)"
                            : "0 4px 14px rgba(0,0,0,0.15)",
                    },
                    sizeSmall: { width: 36, height: 36 },
                },
            },
        },
    };
};

export const theme = createTheme(getDesignTokens("light"));
export default theme;