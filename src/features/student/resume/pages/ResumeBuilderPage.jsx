import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Button,
  Stack,
  Avatar,
  CircularProgress,
  Drawer,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  alpha,
} from "@mui/material";
import {
  ArrowForward,
  ArrowBack,
  AutoAwesome,
  CheckCircle,
  PictureAsPdf,
  Visibility,
  Close,
} from "@mui/icons-material";
import { useSearchParams } from "react-router-dom";
import html2pdf from "html2pdf.js";
import useResumeState from "../hooks/useResumeState";
import ResumeActionsBar from "../components/ResumeActionsBar";
import StepperBar from "../components/StepperBar";
import PersonalInfoForm from "../components/ResumeFormSteps/PersonalInfoForm";
import SummaryForm from "../components/ResumeFormSteps/SummaryForm";
import EducationForm from "../components/ResumeFormSteps/EducationForm";
import SkillsForm from "../components/ResumeFormSteps/SkillsForm";
import ProjectsForm from "../components/ResumeFormSteps/ProjectsForm";
import ExperienceForm from "../components/ResumeFormSteps/ExperienceForm";
import PdfViewer from "../components/ResumePreview/PdfViewer";
import AtsScoreModal from "../components/AtsScoreModal";
import JdTailorModal from "../components/JdTailorModal";

const STEP_TITLES = [
  "Contact Details",
  "Skills & Tech",
  "Education",
  "Projects",
  "Experience",
  "Summary",
  "Review & Export",
];

export default function ResumeBuilderPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));
  const isDark = theme.palette.mode === "dark";
  const [searchParams] = useSearchParams();

  const [activeStep, setActiveStep] = useState(0);
  const [atsModalOpen, setAtsModalOpen] = useState(false);
  const [jdTailorModalOpen, setJdTailorModalOpen] = useState(false);
  const [exportingStep7, setExportingStep7] = useState(false);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);

  const {
    resume,
    geminiApiKey,
    saveGeminiKey,
    updatePersonalInfo,
    setSummary,
    setTemplate,
    applyJdTailoredData,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    addExperience,
    updateExperience,
    removeExperience,
    resetResume,
  } = useResumeState();

  // Synchronize template selection from URL query parameters (e.g. ?template=modern)
  useEffect(() => {
    const tplParam = searchParams.get("template");
    if (tplParam && tplParam !== resume.template) {
      setTemplate(tplParam);
    }
  }, [searchParams, resume.template]);

  const handleNext = () => {
    setActiveStep((prev) => Math.min(prev + 1, STEP_TITLES.length - 1));
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleOpenPdfInBrowser = async () => {
    const element = document.getElementById("printable-resume-document");
    if (!element) return;

    const fullName = resume?.personalInfo?.fullName || "Student";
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
      const blobUrl = URL.createObjectURL(pdfBlob);
      window.open(blobUrl, "_blank");
    } catch (err) {
      console.error("Failed to open PDF in new tab:", err);
    }
  };

  const handleExportPdfStep7 = async () => {
    const element = document.getElementById("printable-resume-document");
    if (!element) return;

    setExportingStep7(true);
    const fullName = resume?.personalInfo?.fullName || "Student";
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
      setExportingStep7(false);
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 1.5, sm: 2 } }}>
      {/* Main Split Grid: Left Column Controls (5/12) & Right Column PDF Preview (7/12) */}
      <Grid container spacing={2.5}>
        {/* Left Column Controls & Forms */}
        <Grid size={{ xs: 12, lg: 5 }}>
          {/* Top Actions & Header Toolbar */}
          <ResumeActionsBar
            resumeData={resume}
            template={resume.template}
            onTemplateChange={setTemplate}
            onReset={resetResume}
            geminiApiKey={geminiApiKey}
            onSaveGeminiKey={saveGeminiKey}
            onOpenPdfView={handleOpenPdfInBrowser}
            onOpenJdTailor={() => setJdTailorModalOpen(true)}
          />

          {/* Stepper Navigation Timeline */}
          <StepperBar activeStep={activeStep} onStepClick={setActiveStep} />

          {/* Step Form Cards */}
          <Box sx={{ minHeight: 440 }}>
            {activeStep === 0 && (
              <PersonalInfoForm personalInfo={resume.personalInfo} onChange={updatePersonalInfo} />
            )}

            {activeStep === 1 && (
              <SkillsForm skills={resume.skills} onAdd={addSkill} onRemove={removeSkill} />
            )}

            {activeStep === 2 && (
              <EducationForm
                education={resume.education}
                onAdd={addEducation}
                onUpdate={updateEducation}
                onRemove={removeEducation}
              />
            )}

            {activeStep === 3 && (
              <ProjectsForm
                projects={resume.projects}
                geminiApiKey={geminiApiKey}
                onAdd={addProject}
                onUpdate={updateProject}
                onRemove={removeProject}
              />
            )}

            {activeStep === 4 && (
              <ExperienceForm
                experience={resume.experience}
                geminiApiKey={geminiApiKey}
                onAdd={addExperience}
                onUpdate={updateExperience}
                onRemove={removeExperience}
              />
            )}

            {activeStep === 5 && (
              <SummaryForm
                summary={resume.summary}
                targetRole={resume.personalInfo.title}
                skills={resume.skills}
                geminiApiKey={geminiApiKey}
                onChange={setSummary}
              />
            )}

            {activeStep === 6 && (
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, sm: 3.5 },
                  borderRadius: 3,
                  bgcolor: isDark ? "#131b2e" : "#FFFFFF",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                  textAlign: "center",
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: alpha(theme.palette.success.main, 0.15),
                    color: "success.main",
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 1.5,
                  }}
                >
                  <CheckCircle fontSize="large" />
                </Avatar>
                <Typography variant="h6" fontWeight={900} gutterBottom>
                  Resume Ready for Export!
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420, mx: "auto", mb: 3 }}>
                  Your resume data has been formatted into an ATS-compliant layout. You can audit your ATS score or download your PDF below.
                </Typography>

                <Stack direction="row" spacing={1.5} justifyContent="center" flexWrap="wrap" gap={1}>
                  <Button
                    variant="outlined"
                    color="secondary"
                    startIcon={<AutoAwesome />}
                    onClick={() => setAtsModalOpen(true)}
                    sx={{ borderRadius: 2, px: 2.5, py: 0.8, fontWeight: 700 }}
                  >
                    Run AI ATS Audit
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={exportingStep7 ? <CircularProgress size={16} color="inherit" /> : <PictureAsPdf />}
                    onClick={handleExportPdfStep7}
                    disabled={exportingStep7}
                    sx={{ borderRadius: 2, px: 3.5, py: 0.8, fontWeight: 800 }}
                  >
                    {exportingStep7 ? "Exporting PDF..." : "Export PDF"}
                  </Button>
                </Stack>
              </Paper>
            )}
          </Box>

          {/* Stepper Bottom Navigation */}
          <Paper
            elevation={0}
            sx={{
              p: 1.5,
              px: 2.5,
              borderRadius: 3,
              bgcolor: isDark ? "#131b2e" : "#FFFFFF",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: 1.5,
            }}
          >
            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              onClick={handleBack}
              disabled={activeStep === 0}
              sx={{ borderRadius: 2, fontWeight: 700, textTransform: "none" }}
            >
              Previous
            </Button>

            <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>
              Step {activeStep + 1} of {STEP_TITLES.length}: {STEP_TITLES[activeStep]}
            </Typography>

            {isMobile && (
              <Button
                variant="outlined"
                color="info"
                size="small"
                startIcon={<Visibility />}
                onClick={() => setMobilePreviewOpen(true)}
                sx={{ borderRadius: 2, fontWeight: 700, textTransform: "none" }}
              >
                Preview PDF
              </Button>
            )}

            <Button
              variant="contained"
              endIcon={<ArrowForward />}
              onClick={handleNext}
              disabled={activeStep === STEP_TITLES.length - 1}
              sx={{ borderRadius: 2, fontWeight: 800, textTransform: "none", px: 3 }}
            >
              Next Step
            </Button>
          </Paper>
        </Grid>

        {/* Right Column: Sticky Live Real-Time PDF Studio Preview (7/12) */}
        <Grid size={{ xs: 12, lg: 7 }} sx={{ display: { xs: "none", lg: "block" } }}>
          <Box sx={{ position: "sticky", top: 15, overflow: "hidden" }}>
            <PdfViewer data={resume} />
          </Box>
        </Grid>
      </Grid>

      {/* Mobile Live PDF Preview Drawer */}
      <Drawer
        anchor="bottom"
        open={mobilePreviewOpen}
        onClose={() => setMobilePreviewOpen(false)}
        PaperProps={{
          sx: {
            height: "90vh",
            borderRadius: "20px 20px 0 0",
            bgcolor: isDark ? "#0B1120" : "#334155",
            p: 1.5,
          },
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1} px={1}>
          <Typography variant="subtitle1" fontWeight={800} color="#FFFFFF">
            Mobile PDF Preview
          </Typography>
          <IconButton size="small" onClick={() => setMobilePreviewOpen(false)} sx={{ color: "#FFF" }}>
            <Close />
          </IconButton>
        </Stack>
        <PdfViewer data={resume} />
      </Drawer>

      {/* ATS Audit Modal */}
      <AtsScoreModal open={atsModalOpen} onClose={() => setAtsModalOpen(false)} resumeData={resume} />

      {/* AI Job Description (JD) Tailor Modal */}
      <JdTailorModal
        open={jdTailorModalOpen}
        onClose={() => setJdTailorModalOpen(false)}
        resumeData={resume}
        onApplyTailoredData={applyJdTailoredData}
      />
    </Container>
  );
}
