// components/ThemeToggle.jsx
import React from "react";
import { IconButton, Tooltip, useTheme, alpha } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { useThemeContext } from "../theme/ThemeProvider";

const ThemeToggle = () => {
    const { mode, toggleTheme, isDark } = useThemeContext();
    const theme = useTheme();

    return (
        <Tooltip title={`Switch to ${isDark ? "Light" : "Dark"} Theme`}>
            <IconButton
                onClick={toggleTheme}
                color="inherit"
                sx={{
                    transition: "all 0.3s ease",
                    borderRadius: 2,
                    p: 1,
                    "&:hover": {
                        transform: "rotate(30deg) scale(1.1)",
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                    },
                }}
            >
                {isDark ? (
                    <Brightness7 sx={{ fontSize: 28 }} />
                ) : (
                    <Brightness4 sx={{ fontSize: 28 }} />
                )}
            </IconButton>
        </Tooltip>
    );
};

export default ThemeToggle;