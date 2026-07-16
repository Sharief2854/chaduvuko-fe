import React, { useState } from "react";
import {
    Box,
    Grid,
    Card,
    CardContent,
    Stack,
    Typography,
    Divider,
    Button,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    FormControlLabel,
    Checkbox,
    Chip,
    Paper,
    useTheme
} from "@mui/material";
import {
    Add,
    Delete,
    Source
} from "@mui/icons-material";
import API from "../../../api/API";

const FormTemplates = ({ templates, onRefresh, setSuccessMessage, setErrorMessage }) => {
    const theme = useTheme();
    const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [newTemplate, setNewTemplate] = useState({
        name: "",
        fields: [{ label: "", type: "url", required: true }]
    });

    const handleAddTemplateField = () => {
        setNewTemplate({
            ...newTemplate,
            fields: [...newTemplate.fields, { label: "", type: "url", required: true }]
        });
    };

    const handleRemoveTemplateField = (idx) => {
        setNewTemplate({
            ...newTemplate,
            fields: newTemplate.fields.filter((_, i) => i !== idx)
        });
    };

    const handleTemplateFieldChange = (idx, prop, val) => {
        const updatedFields = [...newTemplate.fields];
        updatedFields[idx][prop] = val;
        setNewTemplate({ ...newTemplate, fields: updatedFields });
    };

    const handleCreateTemplate = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setSubmitting(true);
        try {
            await API.post("/trainer/tasks/templates", newTemplate);
            setSuccessMessage("Form template created successfully!");
            setTemplateDialogOpen(false);
            setNewTemplate({
                name: "",
                fields: [{ label: "", type: "url", required: true }]
            });
            if (onRefresh) onRefresh();
        } catch (err) {
            setErrorMessage("Failed to create template.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="subtitle1" fontWeight={700}>Reusable Templates</Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => setTemplateDialogOpen(true)}
                    sx={{ borderRadius: 2 }}
                >
                    Create Form Template
                </Button>
            </Stack>

            {templates.length === 0 ? (
                <Paper sx={{ p: 5, textAlign: "center", color: "text.secondary", borderRadius: 3, boxShadow: "none", border: `1px solid ${theme.palette.divider}` }}>
                    <Source sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                    <Typography>No form templates created. Click "Create Form Template" to build one.</Typography>
                </Paper>
            ) : (
                <Grid container spacing={3}>
                    {templates.map((template) => (
                        <Grid size={{ xs: 12, md: 6 }} key={template._id}>
                            <Card sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}`, height: "100%", boxShadow: "none" }}>
                                <CardContent>
                                    <Typography variant="subtitle1" fontWeight={700} mb={2}>{template.name}</Typography>
                                    <Stack spacing={1.5}>
                                        {template.fields.map((field, idx) => (
                                            <Box
                                                key={idx}
                                                sx={{
                                                    p: 1.5,
                                                    bgcolor: "grey.50",
                                                    borderRadius: 2,
                                                    border: `1px solid ${theme.palette.divider}`,
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center"
                                                }}
                                            >
                                                <Typography variant="body2" fontWeight={600}>{field.label}</Typography>
                                                <Stack direction="row" spacing={1}>
                                                    <Chip label={field.type.toUpperCase()} size="small" variant="outlined" />
                                                    {field.required && <Chip label="Required" size="small" color="error" variant="outlined" />}
                                                </Stack>
                                            </Box>
                                        ))}
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Template Creation Dialog */}
            <Dialog open={templateDialogOpen} onClose={() => setTemplateDialogOpen(false)} maxWidth="sm" fullWidth>
                <form onSubmit={handleCreateTemplate}>
                    <DialogTitle>Create Form Template</DialogTitle>
                    <DialogContent>
                        <Stack spacing={2} sx={{ mt: 1 }}>
                            <TextField
                                label="Template Name"
                                fullWidth
                                required
                                value={newTemplate.name}
                                onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                                placeholder="e.g., Code & Demo Submission"
                            />
                            <Typography variant="subtitle2" fontWeight={700}>Form Fields</Typography>
                            {newTemplate.fields.map((field, idx) => (
                                <Stack direction="row" spacing={1} key={idx} alignItems="center">
                                    <TextField
                                        label="Field Label"
                                        size="small"
                                        required
                                        value={field.label}
                                        onChange={(e) => handleTemplateFieldChange(idx, "label", e.target.value)}
                                        placeholder="e.g. GitHub Repository"
                                        sx={{ flex: 2 }}
                                    />
                                    <TextField
                                        select
                                        label="Type"
                                        size="small"
                                        value={field.type}
                                        onChange={(e) => handleTemplateFieldChange(idx, "type", e.target.value)}
                                        sx={{ flex: 1 }}
                                    >
                                        <MenuItem value="text">Text Input</MenuItem>
                                        <MenuItem value="url">URL Link</MenuItem>
                                        <MenuItem value="textarea">Multi-line Text</MenuItem>
                                    </TextField>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={field.required}
                                                onChange={(e) => handleTemplateFieldChange(idx, "required", e.target.checked)}
                                            />
                                        }
                                        label="Required"
                                    />
                                    <IconButton
                                        color="error"
                                        onClick={() => handleRemoveTemplateField(idx)}
                                        disabled={newTemplate.fields.length === 1}
                                    >
                                        <Delete />
                                    </IconButton>
                                </Stack>
                            ))}
                            <Button startIcon={<Add />} onClick={handleAddTemplateField} variant="outlined" size="small">
                                Add Custom Field
                            </Button>
                        </Stack>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setTemplateDialogOpen(false)}>Cancel</Button>
                        <Button type="submit" variant="contained" disabled={submitting}>Save Template</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default FormTemplates;
