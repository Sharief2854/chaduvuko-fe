// theme/GlobalStyles.jsx
import { GlobalStyles as MuiGlobalStyles } from "@mui/material";

const GlobalStyles = () => {
    return (
        <MuiGlobalStyles
            styles={{
                // ── Utility: Glass surface ────────────────────────────────────
                ".glass": {
                    background: "rgba(255,255,255,0.65)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                },
                ".glass-dark": {
                    background: "rgba(13,17,23,0.7)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.06)",
                },

                // ── Utility: Gradient text ────────────────────────────────────
                ".gradient-text": {
                    background: "linear-gradient(135deg, #4338CA 0%, #0284C7 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                },

                // ── Utility: Truncate ─────────────────────────────────────────
                ".truncate": {
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                },
                ".line-clamp-2": {
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                },

                // ── Animations ────────────────────────────────────────────────
                ".fade-in": { animation: "fadeIn 0.25s ease" },
                ".slide-up": { animation: "slideUp 0.3s ease" },
                ".scale-in": { animation: "scaleIn 0.2s ease" },

                "@keyframes fadeIn": {
                    from: { opacity: 0 },
                    to:   { opacity: 1 },
                },
                "@keyframes slideUp": {
                    from: { opacity: 0, transform: "translateY(12px)" },
                    to:   { opacity: 1, transform: "translateY(0)" },
                },
                "@keyframes scaleIn": {
                    from: { opacity: 0, transform: "scale(0.97)" },
                    to:   { opacity: 1, transform: "scale(1)" },
                },
                "@keyframes spin": {
                    from: { transform: "rotate(0deg)" },
                    to:   { transform: "rotate(360deg)" },
                },

                // ── Page transition ───────────────────────────────────────────
                "#root": {
                    isolation: "isolate",
                },
            }}
        />
    );
};

export default GlobalStyles;