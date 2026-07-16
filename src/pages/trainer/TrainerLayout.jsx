// layouts/TrainerLayout.jsx
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import {
    Dashboard,
    People,
    VideoLibrary,
    CalendarToday,
    Message,
    Assessment,
    School,
    Quiz,
    BarChart,
    BookmarkAdded,
    Assignment,
} from "@mui/icons-material";
import SidebarLayout from "../../components/SidebarLayout";
import API from "../../api/API";

const TrainerLayout = () => {
    const [userData, setUserData] = useState({
        name: "Trainer User",
        email: "trainer@example.com",
        avatar: null,
        role: "Trainer",
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await API.get("/trainer/profile");
            if (response.data.success) {
                const { profile } = response.data.data;
                setUserData({
                    name: profile.name || "Trainer User",
                    email: profile.email || "trainer@example.com",
                    avatar: profile.avatar || null,
                    role: profile.role || "Trainer",
                });
            }
        } catch (error) {
            console.error("Failed to fetch profile:", error);
        } finally {
            setLoading(false);
        }
    };

    const trainerNavItems = [
        {
            text: "Dashboard",
            icon: <Dashboard />,
            path: "/trainer/dashboard",
            exact: true,
        },
        {
            text: "My Courses",
            icon: <School />,
            path: "/trainer/dashboard/courses",
        },
        {
            text: "Standalone Quizzes",
            icon: <Quiz />,
            path: "/trainer/dashboard/standalone/quizzes",
        },
        {
            text: "Students",
            icon: <People />,
            path: "/trainer/dashboard/students",
        },
        {
            text: "My Batches",
            icon: <BookmarkAdded />,
            path: "/trainer/dashboard/batches",
        },
        {
            text: "Tasks & Projects",
            icon: <Assignment />,
            path: "/trainer/dashboard/tasks",
        },
    ];

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    if (loading) {
        return (
            <SidebarLayout
                role="trainer"
                appName="Trainer Portal"
                userName="Loading..."
                userEmail="loading..."
                userRole="Trainer"
                navItems={trainerNavItems}
                notifications={0}
                showSearch={true}
                showNotifications={true}
                showThemeToggle={true}
                showUserInfo={true}
                showLogout={true}
                onLogout={handleLogout}
                profileUrl="/trainer/dashboard/profile"
            >
                <Outlet />
            </SidebarLayout>
        );
    }

    return (
        <SidebarLayout
            role="trainer"
            appName="Trainer Portal"
            userName={userData.name}
            userEmail={userData.email}
            userAvatar={userData.avatar}
            userRole={userData.role}
            navItems={trainerNavItems}
            notifications={8}
            showSearch={true}
            showNotifications={true}
            showThemeToggle={true}
            showUserInfo={true}
            showLogout={true}
            onLogout={handleLogout}
            profileUrl="/trainer/dashboard/profile"

        >
            <Outlet />
        </SidebarLayout>
    );
};

export default TrainerLayout;