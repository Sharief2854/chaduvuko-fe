import React from "react";
import { Outlet } from "react-router-dom";
import LandingNavbar from "../components/LandingNavbar/LandingNavbar";
import { Box } from "@mui/material";

/**
 * Public Landing Layout wrapper with LandingNavbar and dynamic child route Outlet
 */
export default function LandingLayout() {
  return (
    <>
    <Box sx={{mb:8}}>
      <LandingNavbar/>
    </Box>
      <Outlet />
    </>
  );
}
