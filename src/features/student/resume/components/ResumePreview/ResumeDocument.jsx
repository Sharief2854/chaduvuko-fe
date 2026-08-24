import React from "react";
import { Box, Paper, GlobalStyles } from "@mui/material";
import ClassicTemplate from "./ClassicTemplate";
import ModernTemplate from "./ModernTemplate";
import MinimalistTemplate from "./MinimalistTemplate";
import ExecutiveTemplate from "./ExecutiveTemplate";
import CreativeTemplate from "./CreativeTemplate";

export default function ResumeDocument({ data }) {
  const templateKey = (data?.template || "classic").toString().trim().toLowerCase();

  const renderTemplate = () => {
    switch (templateKey) {
      case "modern":
        return <ModernTemplate data={data} />;
      case "minimalist":
        return <MinimalistTemplate data={data} />;
      case "executive":
        return <ExecutiveTemplate data={data} />;
      case "creative":
        return <CreativeTemplate data={data} />;
      case "classic":
      default:
        return <ClassicTemplate data={data} />;
    }
  };

  return (
    <>
      {/* Global CSS Print Fix */}
      <GlobalStyles
        styles={{
          "@media print": {
            "body *": {
              visibility: "hidden !important",
            },
            "#printable-resume-document, #printable-resume-document *": {
              visibility: "visible !important",
            },
            "#printable-resume-document": {
              position: "absolute !important",
              left: "0 !important",
              top: "0 !important",
              width: "100% !important",
              margin: "0 !important",
              padding: "0 !important",
              boxShadow: "none !important",
            },
            "@page": {
              size: "A4 portrait",
              margin: "0mm",
            },
          },
        }}
      />

      <Box
        id="printable-resume-document"
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            width: "100%",
            maxWidth: "210mm",
            minHeight: "297mm",
            overflow: "hidden",
            borderRadius: 2,
            bgcolor: "#FFFFFF",
            color: "#000000",
            boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
            "@media print": {
              boxShadow: "none",
              borderRadius: 0,
              maxWidth: "100%",
            },
          }}
        >
          {renderTemplate()}
        </Paper>
      </Box>
    </>
  );
}
