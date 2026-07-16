import React, { createContext, useContext, useState } from "react";
import { Snackbar, Alert, IconButton, Slide } from "@mui/material";
import { Close } from "@mui/icons-material";

const SnackbarContext = createContext(null);

function SlideTransition(props) {
    return <Slide {...props} direction="left" />;
}

export const SnackbarProvider = ({ children }) => {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [severity, setSeverity] = useState("success"); // 'success' | 'error' | 'warning' | 'info'
    const [autoHideDuration, setAutoHideDuration] = useState(4000);

    const showSnackbar = (msg, sev = "success", duration = 4000) => {
        setMessage(msg);
        setSeverity(sev);
        setAutoHideDuration(duration);
        setOpen(true);
    };

    const handleClose = (event, reason) => {
        if (reason === "clickaway") {
            return;
        }
        setOpen(false);
    };

    return (
        <SnackbarContext.Provider value={{ showSnackbar }}>
            {children}
            <Snackbar
                open={open}
                autoHideDuration={autoHideDuration}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                TransitionComponent={SlideTransition}
            >
                <Alert
                    onClose={handleClose}
                    severity={severity}
                    variant="filled"
                    sx={{
                        width: "100%",
                        borderRadius: 3,
                        boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                        fontWeight: 600,
                        alignItems: "center"
                    }}
                    action={
                        <IconButton
                            size="small"
                            aria-label="close"
                            color="inherit"
                            onClick={handleClose}
                        >
                            <Close fontSize="small" />
                        </IconButton>
                    }
                >
                    {message}
                </Alert>
            </Snackbar>
        </SnackbarContext.Provider>
    );
};

export const useSnackbar = () => {
    const context = useContext(SnackbarContext);
    if (!context) {
        throw new Error("useSnackbar must be used within a SnackbarProvider");
    }
    return context;
};
