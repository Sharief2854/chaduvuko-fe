import React, { useState, useEffect } from "react";
import {
    Box,
    Paper,
    Tabs,
    Tab,
    Typography,
    Stack,
    Alert,
    CircularProgress,
    useTheme
} from "@mui/material";
import {
    Assignment,
    FactCheck,
    Source,
    Visibility
} from "@mui/icons-material";
import API from "../../../api/API";

// Import Refactored Components
import AssignedTasks from "./AssignedTasks";
import StudentSubmissions from "./StudentSubmissions";
import FormTemplates from "./FormTemplates";
import ShowcasePreview from "./ShowcasePreview";

const ManageTasks = () => {
    const theme = useTheme();

    // Check user role from localStorage
    const userString = localStorage.getItem("user");
    const userObj = userString ? JSON.parse(userString) : null;
    const isUserAdmin = userObj?.role === "admin";

    // Set initial active tab
    const [activeTab, setActiveTab] = useState(isUserAdmin ? 3 : 0);

    // Common State
    const [batches, setBatches] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [submissions, setSubmissions] = useState([]);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // Submissions Filter State
    const [filters, setFilters] = useState({
        batch: "",
        task: "",
        status: ""
    });

    useEffect(() => {
        fetchInitialData();
    }, []);

    useEffect(() => {
        if (isUserAdmin) {
            // Admin only needs showcase submissions list
            fetchSubmissions();
        } else {
            if (activeTab === 0) fetchTasks();
            if (activeTab === 1 || activeTab === 3) fetchSubmissions();
            if (activeTab === 2) fetchTemplates();
        }
    }, [activeTab, filters, isUserAdmin]);

    const fetchInitialData = async () => {
        try {
            setLoading(true);
            const batchRes = await API.get("/trainer/batches");
            setBatches(batchRes.data.data || []);
            
            if (!isUserAdmin) {
                const templateRes = await API.get("/trainer/tasks/templates");
                setTemplates(templateRes.data.data || []);
            }
        } catch (err) {
            setError("Failed to load configuration data.");
        } finally {
            setLoading(false);
        }
    };

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const res = await API.get("/trainer/tasks");
            setTasks(res.data.data || []);
        } catch (err) {
            setError("Failed to load tasks.");
        } finally {
            setLoading(false);
        }
    };

    const fetchSubmissions = async () => {
        try {
            setLoading(true);
            const params = {};
            if (filters.batch) params.batch = filters.batch;
            if (filters.task) params.task = filters.task;
            if (filters.status) params.status = filters.status;

            const res = await API.get("/trainer/tasks/submissions", { params });
            setSubmissions(res.data.data || []);
        } catch (err) {
            setError("Failed to load submissions.");
        } finally {
            setLoading(false);
        }
    };

    const fetchTemplates = async () => {
        try {
            setLoading(true);
            const res = await API.get("/trainer/tasks/templates");
            setTemplates(res.data.data || []);
        } catch (err) {
            setError("Failed to load templates.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h5" fontWeight={700}>
                        {isUserAdmin ? "Public Showcase Management" : "Task Assignment & Grading"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {isUserAdmin 
                            ? "Manage and moderate student projects showcased on the public portfolio." 
                            : "Create submission forms, assign tasks, and evaluate submissions."
                        }
                    </Typography>
                </Box>
            </Stack>

            {successMessage && (
                <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccessMessage("")}>
                    {successMessage}
                </Alert>
            )}

            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
                    {error}
                </Alert>
            )}

            {/* Render Tab selector only for Trainers */}
            {!isUserAdmin && (
                <Paper sx={{ borderRadius: 3, overflow: "hidden", mb: 3, boxShadow: "none", border: `1px solid ${theme.palette.divider}` }}>
                    <Tabs
                        value={activeTab}
                        onChange={(e, val) => setActiveTab(val)}
                        indicatorColor="primary"
                        textColor="primary"
                        variant="fullWidth"
                    >
                        <Tab label="Assigned Tasks" icon={<Assignment />} iconPosition="start" />
                        <Tab label="Student Submissions" icon={<FactCheck />} iconPosition="start" />
                        <Tab label="Form Templates" icon={<Source />} iconPosition="start" />
                        <Tab label="Showcase Preview" icon={<Visibility />} iconPosition="start" />
                    </Tabs>
                </Paper>
            )}

            {loading && (
                <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
                    <CircularProgress />
                </Box>
            )}

            {/* TAB 0: Assigned Tasks (Trainer Only) */}
            {activeTab === 0 && !isUserAdmin && !loading && (
                <AssignedTasks 
                    tasks={tasks}
                    batches={batches}
                    templates={templates}
                    onRefresh={fetchTasks}
                    setSuccessMessage={setSuccessMessage}
                    setErrorMessage={setError}
                />
            )}

            {/* TAB 1: Student Submissions (Trainer Only) */}
            {activeTab === 1 && !isUserAdmin && !loading && (
                <StudentSubmissions 
                    submissions={submissions}
                    batches={batches}
                    tasks={tasks}
                    filters={filters}
                    setFilters={setFilters}
                    onRefresh={fetchSubmissions}
                    setSuccessMessage={setSuccessMessage}
                    setErrorMessage={setError}
                />
            )}

            {/* TAB 2: Form Templates (Trainer Only) */}
            {activeTab === 2 && !isUserAdmin && !loading && (
                <FormTemplates 
                    templates={templates}
                    onRefresh={fetchTemplates}
                    setSuccessMessage={setSuccessMessage}
                    setErrorMessage={setError}
                />
            )}

            {/* TAB 3: Showcase Preview (Trainer & Admin) */}
            {activeTab === 3 && !loading && (
                <ShowcasePreview 
                    submissions={submissions}
                    onRefresh={fetchSubmissions}
                    successMessage={successMessage}
                    errorMessage={error}
                    setSuccessMessage={setSuccessMessage}
                    setErrorMessage={setError}
                />
            )}
        </Box>
    );
};

export default ManageTasks;
