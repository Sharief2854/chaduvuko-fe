import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "./theme/ThemeProvider";
import { SnackbarProvider } from "./context/SnackbarContext";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  "661181358684-6tqtj43inkliqbneu7qos63h8mlpku1b.apps.googleusercontent.com";

ReactDOM.createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
    <ThemeProvider>
      <CssBaseline />
      <SnackbarProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </SnackbarProvider>
    </ThemeProvider>
  </GoogleOAuthProvider>
);