import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Container,
    Grid,
    Card,
    CardContent,
} from "@mui/material";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

function LandingPage() {
    return (
        <>
            <Navbar/>
            <Outlet/>
        </>
    );
}

export default LandingPage;