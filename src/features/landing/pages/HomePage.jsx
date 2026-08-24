import React from "react";
import { Box } from "@mui/material";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import ResumeStudioFeatureSection from "../components/ResumeStudioFeatureSection";
import RoleExperienceSection from "../components/RoleExperienceSection";
import ShowcaseCtaBanner from "../components/ShowcaseCtaBanner";
import LandingFooter from "../components/LandingFooter";

/**
 * Modularized Home / Landing Page assembling all landing sections
 */
export default function HomePage() {
  return (
    <Box sx={{ bgcolor: "background.default", color: "text.primary", overflowX: "hidden" }}>
      <HeroSection />
      <FeaturesSection />
      <ResumeStudioFeatureSection />
      <RoleExperienceSection />
      <ShowcaseCtaBanner />
      <LandingFooter />
    </Box>
  );
}
