// theme/GlobalStyles.jsx
import { GlobalStyles as MuiGlobalStyles } from "@mui/material";

const GlobalStyles = () => {
    return (
        <MuiGlobalStyles
            styles={{
                "@import": "url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap')",

                // Glass effect
                ".glass-effect": {
                    background: "rgba(255, 255, 255, 0.7)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
                },
                ".dark .glass-effect": {
                    background: "rgba(0, 0, 0, 0.5)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                },

                // Gradient text
                ".gradient-text": {
                    background: "linear-gradient(135deg, #6C63FF 0%, #FF6B6B 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                },

                // Animations
                ".fade-in": {
                    animation: "fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                },
                ".slide-in": {
                    animation: "slideIn 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                },
                ".slide-up": {
                    animation: "slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                },
                ".scale-in": {
                    animation: "scaleIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                },

                // Keyframes
                "@keyframes fadeIn": {
                    "0%": {
                        opacity: 0,
                    },
                    "100%": {
                        opacity: 1,
                    },
                },
                "@keyframes slideIn": {
                    "0%": {
                        opacity: 0,
                        transform: "translateX(-30px)",
                    },
                    "100%": {
                        opacity: 1,
                        transform: "translateX(0)",
                    },
                },
                "@keyframes slideUp": {
                    "0%": {
                        opacity: 0,
                        transform: "translateY(30px)",
                    },
                    "100%": {
                        opacity: 1,
                        transform: "translateY(0)",
                    },
                },
                "@keyframes scaleIn": {
                    "0%": {
                        opacity: 0,
                        transform: "scale(0.95)",
                    },
                    "100%": {
                        opacity: 1,
                        transform: "scale(1)",
                    },
                },
            }}
        />
    );
};

export default GlobalStyles;