import React, { useState, useEffect, useMemo } from "react";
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
import { useSearchParams } from "react-router-dom";
import API from "../../../api/API";

// Import Refactored Components
import AssignedTasks from "./AssignedTasks";
import StudentSubmissions from "./StudentSubmissions";
import FormTemplates from "./FormTemplates";
import ShowcasePreview from "./ShowcasePreview";

const TAB_KEYS = ["assigned", "submissions", "templates", "showcase"];
const TAB_INDEX_MAP = {
    assigned: 0,
    submissions: 1,
    templates: 2,
    showcase: 3
};

const ManageTasks = () => {
    const theme = useTheme();
    const [searchParams, setSearchParams] = useSearchParams();

    // Check user role from localStorage
    const userString = localStorage.getItem("user");
    const userObj = userString ? JSON.parse(userString) : null;
    const isUserAdmin = userObj?.role === "admin";

    // Sync activeTab with URL search params
    const tabParam = searchParams.get("tab");
    const activeTab = useMemo(() => {
        if (isUserAdmin) return 3;
        if (tabParam && TAB_INDEX_MAP[tabParam] !== undefined) {
            return TAB_INDEX_MAP[tabParam];
        }
        return 0;
    }, [tabParam, isUserAdmin]);

    // Submissions Filter State synced with URL query params
    const filters = useMemo(() => ({
        batch: searchParams.get("batch") || "",
        task: searchParams.get("task") || "",
        status: searchParams.get("status") || ""
    }), [searchParams]);

    // Common State
    const [batches, setBatches] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [submissions, setSubmissions] = useState([]);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        fetchInitialData();
    }, []);

    useEffect(() => {
        if (isUserAdmin) {
            fetchSubmissions();
        } else {
            if (activeTab === 0) fetchTasks();
            if (activeTab === 1 || activeTab === 3) fetchSubmissions();
            if (activeTab === 2) fetchTemplates();
        }
    }, [activeTab, filters, isUserAdmin]);

    const handleTabChange = (event, newValue) => {
        const tabKey = TAB_KEYS[newValue] || "assigned";
        const newParams = new URLSearchParams(searchParams);
        newParams.set("tab", tabKey);
        setSearchParams(newParams);
    };

    const handleFilterChange = (newFilters) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set("tab", "submissions");
        if (newFilters.batch) newParams.set("batch", newFilters.batch); else newParams.delete("batch");
        if (newFilters.task) newParams.set("task", newFilters.task); else newParams.delete("task");
        if (newFilters.status) newParams.set("status", newFilters.status); else newParams.delete("status");
        setSearchParams(newParams);
    };

    const handleSelectTaskForSubmissions = (taskId) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set("tab", "submissions");
        newParams.set("task", taskId);
        setSearchParams(newParams);
    };

    const fetchInitialData = async () => {
        try {
            setLoading(true);
            const batchRes = await API.get("/trainer/batches");
            setBatches(batchRes.data.data || []);
            
            if (!isUserAdmin) {
                const templateRes = await API.get("/trainer/tasks/templates");
                setTemplates(templateRes.data.data || []);
                const taskRes = await API.get("/trainer/tasks");
                setTasks(taskRes.data.data || []);
            }
        } catch (err) {
            setError("Failed to load configuration data.");
        } finally {
            setLoading(false);
        }
    };

    const fetchTasks = async (isSilent = false) => {
        try {
            if (!isSilent) setLoading(true);
            const res = await API.get("/trainer/tasks");
            setTasks(res.data.data || []);
        } catch (err) {
            setError("Failed to load tasks.");
        } finally {
            if (!isSilent) setLoading(false);
        }
    };

    const fetchSubmissions = async (isSilent = false) => {
        try {
            if (!isSilent) setLoading(true);
            const params = {};
            if (filters.batch) params.batch = filters.batch;
            if (filters.task) params.task = filters.task;
            if (filters.status) params.status = filters.status;

            const res = await API.get("/trainer/tasks/submissions", { params });
            setSubmissions(res.data.data || []);
        } catch (err) {
            setError("Failed to load submissions.");
        } finally {
            if (!isSilent) setLoading(false);
        }
    };

    const fetchTemplates = async (isSilent = false) => {
        try {
            if (!isSilent) setLoading(true);
            const res = await API.get("/trainer/tasks/templates");
            setTemplates(res.data.data || []);
        } catch (err) {
            setError("Failed to load templates.");
        } finally {
            if (!isSilent) setLoading(false);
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
                        onChange={handleTabChange}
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

            {loading && tasks.length === 0 && submissions.length === 0 && (
                <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
                    <CircularProgress />
                </Box>
            )}

            {/* TAB 0: Assigned Tasks (Trainer Only) */}
            {activeTab === 0 && !isUserAdmin && (
                <AssignedTasks 
                    tasks={tasks}
                    batches={batches}
                    templates={templates}
                    onRefresh={() => fetchTasks(true)}
                    onSelectTask={handleSelectTaskForSubmissions}
                    setSuccessMessage={setSuccessMessage}
                    setErrorMessage={setError}
                />
            )}

            {/* TAB 1: Student Submissions (Trainer Only) */}
            {activeTab === 1 && !isUserAdmin && (
                <StudentSubmissions 
                    submissions={submissions}
                    batches={batches}
                    tasks={tasks}
                    filters={filters}
                    setFilters={handleFilterChange}
                    onRefresh={() => fetchSubmissions(true)}
                    setSuccessMessage={setSuccessMessage}
                    setErrorMessage={setError}
                />
            )}

            {/* TAB 2: Form Templates (Trainer Only) */}
            {activeTab === 2 && !isUserAdmin && (
                <FormTemplates 
                    templates={templates}
                    onRefresh={() => fetchTemplates(true)}
                    setSuccessMessage={setSuccessMessage}
                    setErrorMessage={setError}
                />
            )}

            {/* TAB 3: Showcase Preview (Trainer & Admin) */}
            {activeTab === 3 && (
                <ShowcasePreview 
                    submissions={submissions}
                    onRefresh={() => fetchSubmissions(true)}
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
