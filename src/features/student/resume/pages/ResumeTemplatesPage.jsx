import React, { useState } from "react";
import { Container } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import TemplateSelectionView from "../components/TemplateSelectionView";

const LOCAL_STORAGE_KEY = "chaduvuko_student_resume_draft";

export default function ResumeTemplatesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTemplate, setSelectedTemplate] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.template) return parsed.template;
      }
    } catch (e) {
      console.error("Failed to load saved template:", e);
    }
    return "classic";
  });

  const handleSelectTemplate = (templateId) => {
    setSelectedTemplate(templateId);

    // Save template selection directly into resume draft in localStorage
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      let draft = {};
      if (saved) {
        draft = JSON.parse(saved);
      }
      draft.template = templateId;
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(draft));
      localStorage.setItem("chaduvuko_resume_selected_template", templateId);
    } catch (e) {
      console.error("Failed to update template in draft:", e);
    }

    const isStudentRoute = location.pathname.startsWith("/student");
    const targetUrl = isStudentRoute
      ? `/student/resume-builder?template=${templateId}`
      : `/resume-builder?template=${templateId}`;

    navigate(targetUrl);
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3 } }}>
      <TemplateSelectionView
        selectedTemplate={selectedTemplate}
        onSelectTemplate={handleSelectTemplate}
      />
    </Container>
  );
}
