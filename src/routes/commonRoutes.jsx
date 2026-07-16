// routes/commonRoutes.jsx
import React from "react";
import { Route } from "react-router-dom";
import LandingPage from "../pages/common/LandingPage";
import Home from "../pages/common/Home";
import Login from "../pages/common/Login";
import Register from "../pages/common/Register";
import ForgotPassword from "../pages/common/ForgotPassword";
import PublicShowcase from "../pages/common/PublicShowcase";

export const commonRoutes = (
    <Route path="/" element={<LandingPage />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgotPassword" element={<ForgotPassword />} />
        <Route path="showcase" element={<PublicShowcase />} />
    </Route>
);

export default commonRoutes;