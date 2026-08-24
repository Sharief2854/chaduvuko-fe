// routes/commonRoutes.jsx
import React from "react";
import { Route } from "react-router-dom";
import { LandingLayout, HomePage } from "../features/landing";
import Login from "../pages/common/Login";
import Register from "../pages/common/Register";
import ForgotPassword from "../pages/common/ForgotPassword";
import PublicShowcase from "../pages/common/PublicShowcase";
import ResumeBuilderPage from "../features/student/resume/pages/ResumeBuilderPage";
import ResumeTemplatesPage from "../features/student/resume/pages/ResumeTemplatesPage";

export const commonRoutes = (
    <Route path="/" element={<LandingLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgotPassword" element={<ForgotPassword />} />
        <Route path="showcase" element={<PublicShowcase />} />
        {/* Direct Public Access to AI Resume Studio without Authentication */}
        <Route path="resume-templates" element={<ResumeTemplatesPage />} />
        <Route path="resume-builder/templates" element={<ResumeTemplatesPage />} />
        <Route path="resume-builder" element={<ResumeBuilderPage />} />
    </Route>
);

export default commonRoutes;