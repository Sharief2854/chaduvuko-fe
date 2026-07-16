import React, { useState, useEffect } from "react";
import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    OutlinedInput,
    Box,
    Chip,
    Checkbox,
    ListItemText,
    CircularProgress,
    FormHelperText,
    useTheme,
    alpha
} from "@mui/material";
import API from "../api/API";

const BatchSelector = ({ value = [], onChange, label = "Restrict to Batches (Optional)", helperText = "If no batches are selected, this will be accessible to all students." }) => {
    const theme = useTheme();
    const [batches, setBatches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBatches = async () => {
            try {
                setLoading(true);
                const res = await API.get("/trainer/batches");
                if (res.data && res.data.success) {
                    setBatches(res.data.data || []);
                }
            } catch (err) {
                console.error("Error loading batches for selector:", err);
                setError("Failed to load batches");
            } finally {
                setLoading(false);
            }
        };

        fetchBatches();
    }, []);

    const handleChange = (event) => {
        const {
            target: { value: selectedVal },
        } = event;
        // On autofill we get a stringified value.
        const nextValue = typeof selectedVal === "string" ? selectedVal.split(",") : selectedVal;
        onChange(nextValue);
    };

    if (loading) {
        return (
            <Box display="flex" alignItems="center" gap={2} my={2}>
                <CircularProgress size={20} />
                <FormHelperText>Loading available batches...</FormHelperText>
            </Box>
        );
    }

    return (
        <FormControl fullWidth margin="normal" error={!!error}>
            <InputLabel id="batch-selector-label">{label}</InputLabel>
            <Select
                labelId="batch-selector-label"
                id="batch-selector"
                multiple
                value={value}
                onChange={handleChange}
                input={<OutlinedInput label={label} />}
                renderValue={(selected) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                        {selected.map((val) => {
                            const found = batches.find((b) => b._id === val);
                            return (
                                <Chip
                                    key={val}
                                    label={found ? `${found.name} (${found.code})` : val}
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                    sx={{
                                        fontWeight: 600,
                                        bgcolor: alpha(theme.palette.primary.main, 0.05),
                                    }}
                                />
                            );
                        })}
                    </Box>
                )}
                MenuProps={{
                    PaperProps: {
                        style: {
                            maxHeight: 224,
                            width: 250,
                        },
                    },
                }}
            >
                {batches.length === 0 ? (
                    <MenuItem disabled>No batches found. Create a batch first.</MenuItem>
                ) : (
                    batches.map((batch) => (
                        <MenuItem key={batch._id} value={batch._id}>
                            <Checkbox checked={value.indexOf(batch._id) > -1} color="primary" />
                            <ListItemText primary={batch.name} secondary={batch.code} />
                        </MenuItem>
                    ))
                )}
            </Select>
            <FormHelperText>{error || helperText}</FormHelperText>
        </FormControl>
    );
};

export default BatchSelector;
