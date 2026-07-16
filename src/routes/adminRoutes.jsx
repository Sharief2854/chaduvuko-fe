// routes/adminRoutes.jsx
import React from "react";
import { Route } from "react-router-dom";
import AdminLayout from "../pages/admin/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageTrainers from "../pages/admin/ManageTrainers";
import AddTrainer from "../pages/admin/AddTrainer";
import StudentManagement from "../pages/admin/manageStudents/StudentManagement";
import StudentReportDetails from "../pages/trainer/students/StudentReportDetails";
import CreateEditStudent from "../pages/admin/manageStudents/CreateEditStudent";
import EnrollStudent from "../pages/admin/manageStudents/EnrollStudent";
import AdminProfile from "../pages/admin/profile/AdminProfile";
import ManageTasks from "../pages/trainer/tasks/ManageTasks";

export const adminRoutes = (
    <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="tasks" element={<ManageTasks />} />
        <Route path="dashboard">
            <Route index element={<AdminDashboard />} />
            <Route path="students">
                <Route index element={<StudentManagement />} />
                <Route path=":studentId/report" element={<StudentReportDetails />} />
            </Route>
        </Route>

        <Route path="manageTrainers" element={<ManageTrainers />} />
        <Route path="addTrainer" element={<AddTrainer />} />

        {/* Student Management - Nested Routes */}
        <Route path="students">
            <Route index element={<StudentManagement />} />
            <Route path="create" element={<CreateEditStudent />} />
            <Route path=":studentId">
                <Route index element={<StudentReportDetails />} />
                <Route path="edit" element={<CreateEditStudent />} />
                <Route path="enroll" element={<EnrollStudent />} />
            </Route>
        </Route>
        <Route path="profile" element={<AdminProfile />} />
    </Route>
);

export default adminRoutes;