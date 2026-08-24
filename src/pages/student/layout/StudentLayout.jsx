// layouts/StudentLayout.jsx
import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import {
    Dashboard,
    School,
    Quiz,
    Person,
    Settings,
    LibraryBooks,
    Code,
    Assignment,
    Description,
} from "@mui/icons-material";
import SidebarLayout from "../../../components/SidebarLayout";
import API from "../../../api/API";

const StudentLayout = () => {
    const navigate = useNavigate();
    const [userData, setUserData] = useState({
        name: "Student User",
        email: "student@example.com",
        avatar: null,
        role: "Student",
        batch: null,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await API.get("/student/profile");
            if (response.data.success) {
                const { profile } = response.data.data;
                setUserData({
                    name: profile.name || "Student User",
                    email: profile.email || "student@example.com",
                    avatar: profile.avatar || null,
                    role: profile.role || "Student",
                    batch: profile.batch ? `${profile.batch.name}` : null,
                });
            }
        } catch (error) {
            console.error("Failed to fetch profile:", error);
        } finally {
            setLoading(false);
        }
    };

    const studentNavItems = [
        {
            text: "Dashboard",
            icon: <Dashboard />,
            path: "/student/dashboard",
            exact: true,
        },
        {
            text: "All Courses",
            icon: <LibraryBooks />,
            path: "/student/courses",
        },
        {
            text: "My Courses",
            icon: <School />,
            path: "/student/myCourses",
        },
        {
            text: "Tasks & Projects",
            icon: <Assignment />,
            path: "/student/tasks",
        },
        {
            text: "Quizzes",
            icon: <Quiz />,
            path: "/student/standalone/quizzes",
        },
        {
            text: "Resume Builder",
            icon: <Description />,
            path: "/student/resume-templates",
        },
        {
            text: "Compiler",
            icon: <Code />,
            path: "/student/coding-practice",
        },
        {
            text: "Profile",
            icon: <Person />,
            path: "/student/profile",
        },
    ];

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    if (loading) {
        return (
            <SidebarLayout
                role="student"
                appName="Student Portal"
                userName="Loading..."
                userEmail="loading..."
                userRole="Student"
                navItems={studentNavItems}
                notifications={0}
                showSearch={true}
                showNotifications={true}
                showThemeToggle={true}
                showUserInfo={true}
                showLogout={true}
                onLogout={handleLogout}
                profileUrl="/student/profile"
                userBatch={userData.batch}
            >
                <Outlet />
            </SidebarLayout>
        );
    }

    return (
        <SidebarLayout
            role="student"
            appName="Student Portal"
            userName={userData.name}
            userEmail={userData.email}
            userAvatar={userData.avatar}
            userRole={userData.role}
            navItems={studentNavItems}
            notifications={0}
            showSearch={true}
            showNotifications={true}
            showThemeToggle={true}
            showUserInfo={true}
            showLogout={true}
            onLogout={handleLogout}
            profileUrl="/student/profile"
            userBatch={userData.batch}
        >
            <Outlet />
        </SidebarLayout>
    );
};

export default StudentLayout;