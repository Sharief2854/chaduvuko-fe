import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Paper,
  Stack,
  Typography,
  IconButton,
  Button,
  Chip,
  CircularProgress,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
  useTheme,
} from "@mui/material";
import {
  ZoomIn,
  ZoomOut,
  RestartAlt,
  PictureAsPdf,
  Refresh,
  ViewAgenda,
} from "@mui/icons-material";
import html2pdf from "html2pdf.js";
import ResumeDocument from "./ResumeDocument";

export default function PdfViewer({ data }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [zoom, setZoom] = useState(1);
  const [exporting, setExporting] = useState(false);
  const [viewMode, setViewMode] = useState("pdf"); // 'pdf' for Realtime Native PDF, 'canvas' for Live Canvas
  const [pdfBlobUrl, setPdfBlobUrl] = useState(null);
  const [renderingPdf, setRenderingPdf] = useState(false);

  const debounceTimerRef = useRef(null);

  const templateKey = (data?.template || "classic").toString().trim().toLowerCase();
  const fullName = data?.personalInfo?.fullName || "Student";

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.15, 1.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.15, 0.65));
  const handleResetZoom = () => setZoom(1);

  const getTemplateLabel = (tplKey) => {
    switch (tplKey) {
      case "modern":
        return "Modern 2-Column Sidebar";
      case "minimalist":
        return "Minimalist Tech Stack";
      case "executive":
        return "Executive Corporate";
      case "creative":
        return "Creative Developer";
      case "classic":
      default:
        return "Classic ATS Template";
    }
  };

  // Generate real-time PDF Blob URL
  const generatePdfBlob = async () => {
    const element = document.getElementById("printable-resume-document");
    if (!element) return;

    setRenderingPdf(true);
    const fileName = `${fullName.trim().replace(/\s+/g, "_")}_Resume.pdf`;

    const opt = {
      margin: 0,
      filename: fileName,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["avoid-all", "css", "legacy"] },
    };

    try {
      const pdfBlob = await html2pdf().set(opt).from(element).output("blob");
      const url = URL.createObjectURL(pdfBlob);
      setPdfBlobUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
    } catch (err) {
      console.error("Realtime PDF generation failed:", err);
    } finally {
      setRenderingPdf(false);
    }
  };

  // Debounced auto-refresh of Realtime PDF blob when data changes
  useEffect(() => {
    if (viewMode === "pdf") {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = setTimeout(() => {
        generatePdfBlob();
      }, 500);
    }

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [data, viewMode]);

  const handleDownload = async () => {
    const element = document.getElementById("printable-resume-document");
    if (!element) return;

    setExporting(true);
    const fileName = `${fullName.trim().replace(/\s+/g, "_")}_Resume.pdf`;

    const opt = {
      margin: 0,
      filename: fileName,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["avoid-all", "css", "legacy"] },
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error("PDF Export error:", err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Hidden container always rendered for html2pdf generation */}
      <Box
        sx={{
          position: "absolute",
          left: "-9999px",
          top: 0,
          width: "210mm",
          zIndex: -1,
        }}
      >
        <div id="printable-resume-document">
          <ResumeDocument data={data} />
        </div>
      </Box>

      {/* PDF Studio Header Controls */}
      <Paper
        elevation={0}
        sx={{
          p: 1.25,
          px: 2,
          borderRadius: "12px 12px 0 0",
          bgcolor: isDark ? "#182238" : "#334155",
          color: "#FFFFFF",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        {/* Left Header Title */}
        <Stack direction="row" alignItems="center" spacing={1.25}>
          <PictureAsPdf sx={{ color: "#38BDF8", fontSize: 22 }} />
          <Box>
            <Typography variant="subtitle2" fontWeight={900} sx={{ lineHeight: 1.2, color: "#FFFFFF", fontSize: "0.85rem" }}>
              Live Real-Time PDF Studio
            </Typography>
            <Typography variant="caption" sx={{ color: "#94A3B8", fontSize: "0.72rem" }}>
              Template: {getTemplateLabel(templateKey)}
            </Typography>
          </Box>
        </Stack>

        {/* View Mode Toggle: Real PDF vs Canvas */}
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          size="small"
          onChange={(_, newMode) => newMode && setViewMode(newMode)}
          sx={{
            bgcolor: "rgba(0,0,0,0.25)",
            borderRadius: 2,
            "& .MuiToggleButton-root": {
              color: "#CBD5E1",
              fontSize: "0.72rem",
              fontWeight: 800,
              textTransform: "none",
              px: 1.5,
              py: 0.35,
              border: "none",
              "&.Mui-selected": {
                bgcolor: "#0284C7",
                color: "#FFFFFF",
                "&:hover": { bgcolor: "#0369A1" },
              },
            },
          }}
        >
          <ToggleButton value="pdf">
            <PictureAsPdf sx={{ fontSize: 14, mr: 0.5 }} /> Real PDF
          </ToggleButton>
          <ToggleButton value="canvas">
            <ViewAgenda sx={{ fontSize: 14, mr: 0.5 }} /> Canvas
          </ToggleButton>
        </ToggleButtonGroup>

        {/* Controls Section */}
        <Stack direction="row" alignItems="center" spacing={1}>
          {viewMode === "canvas" ? (
            <>
              <Chip
                label={`${Math.round(zoom * 100)}%`}
                size="small"
                sx={{ bgcolor: "rgba(255,255,255,0.15)", color: "#FFF", fontWeight: 700, fontSize: "0.75rem" }}
              />

              <Tooltip title="Zoom In">
                <IconButton size="small" onClick={handleZoomIn} sx={{ color: "#FFF" }}>
                  <ZoomIn fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Zoom Out">
                <IconButton size="small" onClick={handleZoomOut} sx={{ color: "#FFF" }}>
                  <ZoomOut fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Reset Zoom">
                <IconButton size="small" onClick={handleResetZoom} sx={{ color: "#FFF" }}>
                  <RestartAlt fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <Tooltip title="Refresh Realtime PDF">
              <IconButton
                size="small"
                onClick={generatePdfBlob}
                disabled={renderingPdf}
                sx={{ color: "#38BDF8" }}
              >
                {renderingPdf ? <CircularProgress size={14} color="inherit" /> : <Refresh fontSize="small" />}
              </IconButton>
            </Tooltip>
          )}

          <Button
            variant="contained"
            size="small"
            color="primary"
            startIcon={exporting ? <CircularProgress size={14} color="inherit" /> : <PictureAsPdf />}
            onClick={handleDownload}
            disabled={exporting}
            sx={{
              borderRadius: 2,
              px: 1.75,
              fontWeight: 800,
              textTransform: "none",
              bgcolor: "#0284C7",
              "&:hover": { bgcolor: "#0369A1" },
            }}
          >
            {exporting ? "Saving..." : "Export PDF"}
          </Button>
        </Stack>
      </Paper>

      {/* Main Viewport Content */}
      {viewMode === "pdf" ? (
        /* Real-Time Native PDF Viewer (iframe) */
        <Box
          sx={{
            // flex: 1,
            height: "100vh",
            bgcolor: isDark ? "#0B1120" : "#475569",
            borderRadius: "0 0 12px 12px",
            overflow: "hidden",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {renderingPdf && !pdfBlobUrl ? (
            <Stack spacing={2} alignItems="center">
              <CircularProgress size={36} sx={{ color: "#38BDF8" }} />
              <Typography variant="caption" color="#CBD5E1" fontWeight={700}>
                Rendering Realtime PDF Engine...
              </Typography>
            </Stack>
          ) : pdfBlobUrl ? (
            <iframe
              src={pdfBlobUrl}
              title="Real-Time PDF Viewer"
              style={{
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          ) : (
            <Typography variant="body2" color="#CBD5E1">
              Initializing Realtime PDF...
            </Typography>
          )}
        </Box>
      ) : (
        /* Live Canvas Viewport */
        <Box
          sx={{
            flex: 1,
            bgcolor: isDark ? "#0B1120" : "#475569",
            p: { xs: 1, sm: 1.5 },
            overflowY: "auto",
            maxHeight: "calc(100vh - 120px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderRadius: "0 0 12px 12px",
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-track": {
              background: isDark ? "#0B1120" : "#334155",
            },
            "&::-webkit-scrollbar-thumb": {
              background: isDark ? "#334155" : "#64748B",
              borderRadius: "3px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              background: "#0284C7",
            },
          }}
        >
          <Box
            sx={{
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
              transition: "transform 0.2s ease-in-out",
              width: "100%",
              maxWidth: "210mm",
            }}
          >
            <ResumeDocument data={data} />
          </Box>
        </Box>
      )}
    </Box>
  );
}
