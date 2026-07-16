// components/trainer/BulkTopicUpload.jsx
import { useState } from "react";
import {
    Box,
    Paper,
    Typography,
    Button,
    Stepper,
    Step,
    StepLabel,
    StepContent,
    LinearProgress,
    Alert,
    Chip,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Card,
    CardContent,
    useTheme,
    alpha,
    Snackbar,
    TextField,
    IconButton,
} from "@mui/material";
import {
    CloudUpload,
    Download,
    CheckCircle,
    Cancel,
    Error,
    Edit,
    Delete,
    Save,
    Close,
    Add,
} from "@mui/icons-material";
import * as XLSX from "xlsx";
import { useDropzone } from "react-dropzone";
import API from "../../api/API";

const BulkTopicUpload = ({ courseId, onUploadComplete }) => {
    const theme = useTheme();
    const [activeStep, setActiveStep] = useState(0);
    const [file, setFile] = useState(null);
    const [fileData, setFileData] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploadResult, setUploadResult] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });
    const [editingIndex, setEditingIndex] = useState(null);

    const steps = [
        "Upload Excel File",
        "Confirm & Upload",
    ];

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
            'application/vnd.ms-excel': ['.xls'],
        },
        maxFiles: 1,
        maxSize: 5242880,
        onDrop: handleFileDrop,
    });

    function handleFileDrop(acceptedFiles, rejectedFiles) {
        if (rejectedFiles.length > 0) {
            const error = rejectedFiles[0].errors[0];
            setSnackbar({
                open: true,
                message: `File error: ${error.message}`,
                severity: "error",
            });
            return;
        }

        const file = acceptedFiles[0];
        setFile(file);
        readExcelFile(file);
    }

    function readExcelFile(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                const jsonData = XLSX.utils.sheet_to_json(firstSheet);

                if (jsonData.length === 0) {
                    setSnackbar({
                        open: true,
                        message: "The Excel file is empty. Please add data and try again.",
                        severity: "error",
                    });
                    return;
                }

                setFileData(jsonData);
                setActiveStep(1);
                setSnackbar({
                    open: true,
                    message: `Successfully loaded ${jsonData.length} rows from the file.`,
                    severity: "success",
                });
            } catch (error) {
                setSnackbar({
                    open: true,
                    message: `Error reading file: ${error.message}`,
                    severity: "error",
                });
            }
        };
        reader.readAsArrayBuffer(file);
    }

    const handleUpload = async () => {
        if (fileData.length === 0) {
            setSnackbar({
                open: true,
                message: "No data to upload",
                severity: "error",
            });
            return;
        }

        try {
            setUploading(true);
            setUploadProgress(0);

            const progressInterval = setInterval(() => {
                setUploadProgress((prev) => {
                    if (prev >= 90) {
                        clearInterval(progressInterval);
                        return 90;
                    }
                    return prev + 10;
                });
            }, 300);

            const response = await API.post(
                `/trainer/topics/courses/${courseId}/bulk`,
                {
                    topics: fileData,
                }
            );

            clearInterval(progressInterval);
            setUploadProgress(100);

            if (response.data.success) {
                setUploadResult(response.data.data);
                setActiveStep(2);

                setSnackbar({
                    open: true,
                    message: response.data.message,
                    severity: response.data.data.insertedCount > 0 ? "success" : "warning",
                });

                if (response.data.data.insertedCount > 0 && onUploadComplete) {
                    setTimeout(() => {
                        onUploadComplete();
                    }, 2000);
                }
            } else {
                setSnackbar({
                    open: true,
                    message: response.data.message || "Upload failed",
                    severity: "error",
                });
            }

        } catch (error) {
            console.error("Upload error:", error);
            setSnackbar({
                open: true,
                message: error.response?.data?.message || "Failed to upload topics",
                severity: "error",
            });

            if (error.response?.data?.data) {
                setUploadResult(error.response.data.data);
                setActiveStep(2);
            }
        } finally {
            setUploading(false);
        }
    };

    const handleDownloadTemplate = () => {
        const template = [
            {
                topicName: "React Introduction",
                description: "Learn the basics of React",
                videoUrl: "https://drive.google.com/file/d/xxxxx/preview",
                order: 1,
            },
            {
                topicName: "React Components",
                description: "Understanding React components",
                videoUrl: "https://drive.google.com/file/d/xxxxx/preview",
                order: 2,
            },
        ];

        const ws = XLSX.utils.json_to_sheet(template);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Topics");

        ws['!cols'] = [
            { wch: 30 },
            { wch: 50 },
            { wch: 50 },
            { wch: 10 },
        ];

        XLSX.writeFile(wb, "topic_template.xlsx");
    };

    const handleReset = () => {
        setActiveStep(0);
        setFile(null);
        setFileData([]);
        setUploadResult(null);
        setUploadProgress(0);
        setUploading(false);
        setEditingIndex(null);
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    // Inline edit functions
    const handleStartEdit = (index) => {
        setEditingIndex(index);
    };

    const handleCancelEdit = () => {
        setEditingIndex(null);
    };

    const handleSaveEdit = (index) => {
        setEditingIndex(null);
        setSnackbar({
            open: true,
            message: "Row updated successfully",
            severity: "success",
        });
    };

    const handleEditChange = (index, field, value) => {
        const updatedData = [...fileData];
        updatedData[index] = {
            ...updatedData[index],
            [field]: value,
        };
        setFileData(updatedData);
    };

    const handleDeleteRow = (index) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this row?");
        if (!confirmDelete) return;

        const updatedData = fileData.filter((_, i) => i !== index);
        setFileData(updatedData);

        setSnackbar({
            open: true,
            message: "Row deleted successfully",
            severity: "success",
        });
    };

    const handleAddRow = () => {
        const newRow = {
            topicName: "",
            description: "",
            videoUrl: "",
            order: fileData.length + 1,
        };
        setFileData([...fileData, newRow]);

        setSnackbar({
            open: true,
            message: "New row added. Please fill in the details.",
            severity: "info",
        });
    };

    // Render step content
    const renderStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <Box>
                        <Box
                            {...getRootProps()}
                            sx={{
                                border: 2,
                                borderColor: isDragActive ? "primary.main" : "divider",
                                borderStyle: "dashed",
                                borderRadius: 2,
                                p: 4,
                                textAlign: "center",
                                cursor: "pointer",
                                bgcolor: isDragActive ? alpha(theme.palette.primary.main, 0.04) : "transparent",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    bgcolor: alpha(theme.palette.primary.main, 0.04),
                                    borderColor: "primary.main",
                                },
                            }}
                        >
                            <input {...getInputProps()} />
                            <CloudUpload sx={{ fontSize: 64, color: "primary.main", mb: 2 }} />
                            <Typography variant="h6" gutterBottom>
                                {isDragActive ? "Drop your Excel file here" : "Upload Excel File"}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Drag & drop or click to select
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
                                Supports .xlsx, .xls (Max 5MB)
                            </Typography>
                            <Button
                                variant="outlined"
                                startIcon={<Download />}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDownloadTemplate();
                                }}
                                sx={{ mt: 2 }}
                            >
                                Download Template
                            </Button>
                        </Box>

                        {file && (
                            <Alert severity="info" sx={{ mt: 2 }}>
                                <Stack direction="row" alignItems="center" spacing={1}>
                                    <Typography variant="body2">
                                        {file.name} ({(file.size / 1024).toFixed(1)} KB)
                                    </Typography>
                                    <Chip label={`${fileData.length} rows`} size="small" />
                                </Stack>
                            </Alert>
                        )}
                    </Box>
                );

            case 1:
                return (
                    <Box>
                        <Alert severity="info" sx={{ mb: 3 }}>
                            You are about to upload <strong>{fileData.length}</strong> topics to this course.
                        </Alert>

                        <Box sx={{ mb: 2, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
                            <Typography variant="subtitle2">
                                Preview of topics to upload:
                            </Typography>
                            <Button
                                variant="outlined"
                                size="small"
                                startIcon={<Add />}
                                onClick={handleAddRow}
                            >
                                Add Row
                            </Button>
                        </Box>

                        <Card variant="outlined" sx={{ mb: 3, maxHeight: 400, overflow: "auto" }}>
                            <CardContent sx={{ p: 1 }}>
                                <TableContainer>
                                    <Table size="small" stickyHeader>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell width={50}>#</TableCell>
                                                <TableCell>Topic Name</TableCell>
                                                <TableCell>Description</TableCell>
                                                <TableCell>Video URL</TableCell>
                                                <TableCell width={70}>Order</TableCell>
                                                <TableCell width={120} align="center">Actions</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {fileData.map((row, index) => {
                                                const isEditing = editingIndex === index;

                                                return (
                                                    <TableRow key={index} hover>
                                                        <TableCell>{index + 1}</TableCell>

                                                        {isEditing ? (
                                                            <>
                                                                <TableCell>
                                                                    <TextField
                                                                        fullWidth
                                                                        size="small"
                                                                        value={row.topicName || ''}
                                                                        onChange={(e) => handleEditChange(index, 'topicName', e.target.value)}
                                                                        placeholder="Topic Name"
                                                                    />
                                                                </TableCell>
                                                                <TableCell>
                                                                    <TextField
                                                                        fullWidth
                                                                        size="small"
                                                                        value={row.description || ''}
                                                                        onChange={(e) => handleEditChange(index, 'description', e.target.value)}
                                                                        placeholder="Description"
                                                                    />
                                                                </TableCell>
                                                                <TableCell>
                                                                    <TextField
                                                                        fullWidth
                                                                        size="small"
                                                                        value={row.videoUrl || ''}
                                                                        onChange={(e) => handleEditChange(index, 'videoUrl', e.target.value)}
                                                                        placeholder="Video URL"
                                                                    />
                                                                </TableCell>
                                                                <TableCell>
                                                                    <TextField
                                                                        fullWidth
                                                                        size="small"
                                                                        type="number"
                                                                        value={row.order || ''}
                                                                        onChange={(e) => handleEditChange(index, 'order', e.target.value)}
                                                                        placeholder="Order"
                                                                        inputProps={{ min: 1 }}
                                                                    />
                                                                </TableCell>
                                                                <TableCell align="center" colSpan={1}>
                                                                    <IconButton
                                                                        size="small"
                                                                        color="success"
                                                                        onClick={() => handleSaveEdit(index)}
                                                                    >
                                                                        <Save fontSize="small" />
                                                                    </IconButton>
                                                                    <IconButton
                                                                        size="small"
                                                                        color="error"
                                                                        onClick={handleCancelEdit}
                                                                    >
                                                                        <Close fontSize="small" />
                                                                    </IconButton>
                                                                </TableCell>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <TableCell>
                                                                    <Typography variant="body2" fontWeight="500">
                                                                        {row.topicName || '-'}
                                                                    </Typography>
                                                                </TableCell>
                                                                <TableCell>
                                                                    <Typography variant="body2" sx={{ maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                                                        {row.description || '-'}
                                                                    </Typography>
                                                                </TableCell>
                                                                <TableCell>
                                                                    <Typography variant="body2" sx={{ maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                                                        {row.videoUrl || '-'}
                                                                    </Typography>
                                                                </TableCell>
                                                                <TableCell>
                                                                    <Chip label={row.order || '-'} size="small" />
                                                                </TableCell>
                                                                <TableCell align="center">
                                                                    <IconButton
                                                                        size="small"
                                                                        color="primary"
                                                                        onClick={() => handleStartEdit(index)}
                                                                    >
                                                                        <Edit fontSize="small" />
                                                                    </IconButton>
                                                                    <IconButton
                                                                        size="small"
                                                                        color="error"
                                                                        onClick={() => handleDeleteRow(index)}
                                                                    >
                                                                        <Delete fontSize="small" />
                                                                    </IconButton>
                                                                </TableCell>
                                                            </>
                                                        )}
                                                    </TableRow>
                                                );
                                            })}
                                            {fileData.length === 0 && (
                                                <TableRow>
                                                    <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                                                        <Typography color="text.secondary">
                                                            No data to display. Add rows or upload a file.
                                                        </Typography>
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>

                        {uploading && (
                            <Box sx={{ width: "100%", mb: 3 }}>
                                <Typography variant="caption" color="text.secondary">
                                    Uploading: {Math.round(uploadProgress)}%
                                </Typography>
                                <LinearProgress variant="determinate" value={uploadProgress} sx={{ height: 8, borderRadius: 4 }} />
                            </Box>
                        )}

                        <Stack direction="row" spacing={2} flexWrap="wrap">
                            <Button
                                variant="outlined"
                                onClick={() => setActiveStep(0)}
                                disabled={uploading}
                            >
                                Back
                            </Button>
                            <Button
                                variant="contained"
                                color="success"
                                startIcon={<CloudUpload />}
                                onClick={handleUpload}
                                disabled={uploading || fileData.length === 0}
                                sx={{ minWidth: 180 }}
                            >
                                {uploading ? "Uploading..." : `Upload ${fileData.length} Topics`}
                            </Button>
                            <Button
                                variant="outlined"
                                color="error"
                                onClick={handleReset}
                                disabled={uploading}
                            >
                                Cancel
                            </Button>
                        </Stack>
                    </Box>
                );

            case 2:
                return (
                    <Box>
                        {uploadResult && (
                            <>
                                <Alert
                                    severity={uploadResult.insertedCount > 0 ? "success" : "warning"}
                                    sx={{ mb: 3 }}
                                >
                                    <Typography variant="h6">
                                        {uploadResult.insertedCount === uploadResult.total
                                            ? "✅ All Topics Uploaded Successfully!"
                                            : "⚠️ Partial Upload Completed"}
                                    </Typography>
                                    <Typography variant="body2">
                                        Successfully uploaded {uploadResult.insertedCount} out of {uploadResult.total} topics
                                    </Typography>
                                    {uploadResult.errorCount > 0 && (
                                        <Typography variant="body2" color="error">
                                            {uploadResult.errorCount} row(s) failed
                                        </Typography>
                                    )}
                                </Alert>

                                {uploadResult.errors && uploadResult.errors.length > 0 && (
                                    <Box sx={{ mb: 3 }}>
                                        <Typography variant="subtitle2" color="error" gutterBottom>
                                            Errors Details:
                                        </Typography>
                                        <TableContainer component={Paper} sx={{ maxHeight: 200, borderRadius: 2 }}>
                                            <Table size="small" stickyHeader>
                                                <TableHead>
                                                    <TableRow>
                                                        <TableCell>Row</TableCell>
                                                        <TableCell>Topic Name</TableCell>
                                                        <TableCell>Error</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {uploadResult.errors.map((err, index) => (
                                                        <TableRow key={index}>
                                                            <TableCell>{err.row || 'N/A'}</TableCell>
                                                            <TableCell>{err.topicName || 'N/A'}</TableCell>
                                                            <TableCell>
                                                                <Chip
                                                                    size="small"
                                                                    icon={<Error />}
                                                                    label={err.error}
                                                                    color="error"
                                                                />
                                                            </TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Box>
                                )}
                            </>
                        )}

                        <Stack direction="row" spacing={2}>
                            <Button
                                variant="contained"
                                onClick={handleReset}
                            >
                                Upload More
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => {
                                    if (onUploadComplete) onUploadComplete();
                                }}
                            >
                                Done
                            </Button>
                        </Stack>
                    </Box>
                );

            default:
                return null;
        }
    };

    return (
        <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h5" fontWeight="600" sx={{ mb: 3 }}>
                Bulk Upload Topics
            </Typography>

            <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((label, index) => (
                    <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                        <StepContent>
                            {renderStepContent(index)}
                        </StepContent>
                    </Step>
                ))}
            </Stepper>

            {activeStep === 2 && (
                <Box sx={{ mt: 3 }}>
                    {renderStepContent(2)}
                </Box>
            )}

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Paper>
    );
};

export default BulkTopicUpload;