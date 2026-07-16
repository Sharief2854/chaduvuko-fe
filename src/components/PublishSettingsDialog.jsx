import React, { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Stack,
    IconButton,
    Divider,
    FormControlLabel,
    Switch,
    TextField,
    InputAdornment,
    Alert,
    Box,
    useTheme,
    alpha
} from "@mui/material";
import { Close, Refresh, CheckCircle, Shield, VpnKey } from "@mui/icons-material";
import BatchSelector from "./BatchSelector";

const generateRandomCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
};

const PublishSettingsDialog = ({
    open,
    onClose,
    onPublish,
    title = "",
    type = "course", // "course" or "quiz"
    initialData = null
}) => {
    const theme = useTheme();
    const [isCodeRequired, setIsCodeRequired] = useState(false);
    const [accessCode, setAccessCode] = useState("");
    const [batches, setBatches] = useState([]);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (open && initialData) {
            setIsCodeRequired(!!initialData.isCodeRequired);
            setAccessCode(initialData.accessCode || "");
            // Extract batch IDs
            setBatches(
                initialData.batches
                    ? initialData.batches.map((b) => (typeof b === "object" ? b._id : b))
                    : []
            );
        } else {
            setIsCodeRequired(false);
            setAccessCode("");
            setBatches([]);
        }
        setError("");
    }, [open, initialData]);

    const handleGenerateCode = () => {
        setAccessCode(generateRandomCode());
    };

    const handleSaveAndPublish = async () => {
        setError("");
        if (isCodeRequired && !accessCode.trim()) {
            setError("Please provide an access code or disable access code requirement.");
            return;
        }

        try {
            setSaving(true);
            await onPublish({
                isCodeRequired,
                accessCode: isCodeRequired ? accessCode.trim() : "",
                batches,
            });
            onClose();
        } catch (err) {
            console.error("Error publishing:", err);
            setError(err.response?.data?.message || `Failed to publish ${type}.`);
        } finally {
            setSaving(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: { borderRadius: 3, p: 1 },
            }}
        >
            <DialogTitle>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Box
                            sx={{
                                p: 1,
                                borderRadius: 2,
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                color: "primary.main",
                                display: "flex",
                            }}
                        >
                            <Shield />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={700}>
                                Publish Settings & Access Control
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {title}
                            </Typography>
                        </Box>
                    </Stack>
                    <IconButton onClick={onClose} size="small">
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <Divider />
            <DialogContent sx={{ mt: 1 }}>
                {error && (
                    <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                        {error}
                    </Alert>
                )}

                <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
                    Configure code requirements and assign batches before publishing this {type}.
                </Alert>

                <Stack spacing={3}>
                    {/* Access Code Settings */}
                    <Box>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={isCodeRequired}
                                    onChange={(e) => {
                                        setIsCodeRequired(e.target.checked);
                                        if (e.target.checked && !accessCode) {
                                            setAccessCode(generateRandomCode());
                                        }
                                    }}
                                    color="primary"
                                />
                            }
                            label={
                                <Box>
                                    <Typography variant="body2" fontWeight={600}>
                                        Require Access Code
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Students must enter this code to enroll/access.
                                    </Typography>
                                </Box>
                            }
                        />

                        {isCodeRequired && (
                            <TextField
                                fullWidth
                                margin="normal"
                                label="Access Code"
                                value={accessCode}
                                onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                                placeholder="Enter Access Code"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <VpnKey fontSize="small" />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={handleGenerateCode}
                                                size="small"
                                                title="Generate Code"
                                            >
                                                <Refresh fontSize="small" />
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        )}
                    </Box>

                    <Divider />

                    {/* Batch Restriction */}
                    <Box>
                        <Typography variant="subtitle2" fontWeight={700} mb={1}>
                            Restrict to Batches
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block" mb={2}>
                            Select which batches can view and access this {type}. Leave empty for all students.
                        </Typography>
                        <BatchSelector
                            value={batches}
                            onChange={setBatches}
                            label="Eligible Batches"
                            helperText=""
                        />
                    </Box>
                </Stack>
            </DialogContent>
            <Divider sx={{ mt: 2 }} />
            <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
                <Button onClick={onClose} disabled={saving} sx={{ borderRadius: 2 }}>
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    startIcon={<CheckCircle />}
                    onClick={handleSaveAndPublish}
                    disabled={saving}
                    sx={{ borderRadius: 2, px: 3 }}
                >
                    {saving ? "Publishing..." : "Save & Publish Now"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default PublishSettingsDialog;
