// routes/AppRoutes.jsx
import React from "react";
import { Routes } from "react-router-dom";
import { commonRoutes } from "./commonRoutes";
import { adminRoutes } from "./adminRoutes";
import { trainerRoutes } from "./trainerRoutes";
import { studentRoutes } from "./studentRoutes";

function AppRoutes() {
    return (
        <Routes>
            {commonRoutes}
            {adminRoutes}
            {trainerRoutes}
            {studentRoutes}
        </Routes>
    );
}

export default AppRoutes;