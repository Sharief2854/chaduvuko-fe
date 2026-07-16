// layouts/AdminLayout.jsx
import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import {
    Dashboard,
    People,
    Assessment,
    Feedback,
    Settings,
    Verified,
    BarChart,
    School,
    Person,
    Assignment,
} from "@mui/icons-material";
import API from "../../api/API";
import SidebarLayout from "../../components/SidebarLayout";

const AdminLayout = () => {
    const navigate = useNavigate();
    const [userData, setUserData] = useState({
        name: "Admin User",
        email: "admin@example.com",
        avatar: null,
        role: "Administrator",
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await API.get("/admin/profile");
            if (response.data.success) {
                const { profile } = response.data.data;
                setUserData({
                    name: profile.name || "Admin User",
                    email: profile.email || "admin@example.com",
                    avatar: profile.avatar || null,
                    role: profile.role || "Administrator",
                });
            }
        } catch (error) {
            console.error("Failed to fetch profile:", error);
        } finally {
            setLoading(false);
        }
    };

    const adminNavItems = [
        {
            text: "Dashboard",
            icon: <Dashboard />,
            path: "/admin/dashboard",
            exact: true,
        },
        {
            text: "Trainer List",
            icon: <People />,
            path: "/admin/manageTrainers",
        },
        {
            text: "Students",
            icon: <People />,
            path: "/admin/students",
        },
        {
            text: "Tasks",
            icon: <Assignment />,
            path: "/admin/tasks",
        },
        {
            text: "Profile",
            icon: <Person />,
            path: "/admin/profile",
        },
    ];

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    if (loading) {
        return (
            <SidebarLayout
                role="admin"
                appName="Admin Portal"
                userName="Loading..."
                userEmail="loading..."
                userRole="Administrator"
                navItems={adminNavItems}
                notifications={0}
                showSearch={true}
                showNotifications={true}
                showThemeToggle={true}
                showUserInfo={true}
                showLogout={true}
                onLogout={handleLogout}
                profileUrl="/admin/profile"
            >
                <Outlet />
            </SidebarLayout>
        );
    }

    return (
        <SidebarLayout
            role="admin"
            appName="Admin Portal"
            userName={userData.name}
            userEmail={userData.email}
            userAvatar={userData.avatar}
            userRole={userData.role}
            navItems={adminNavItems}
            notifications={3}
            showSearch={true}
            showNotifications={true}
            showThemeToggle={true}
            showUserInfo={true}
            showLogout={true}
            onLogout={handleLogout}
            profileUrl="/admin/profile"
        >
            <Outlet />
        </SidebarLayout>
    );
};

export default AdminLayout;