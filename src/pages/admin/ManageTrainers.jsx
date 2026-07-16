import { useEffect, useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    IconButton,
    CircularProgress,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useNavigate } from "react-router-dom";
import API from "../../api/API";

function ManageTrainers() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(false);

    const getTrainers = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                "/admin/trainers"
            );

            setTrainers(
                response.data.trainers || []
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Failed to fetch trainers"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTrainers();
    }, []);

    const deleteTrainer = async (id) => {
        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this trainer?"
            );

        if (!confirmDelete) return;

        try {
            await API.delete(
                `/admin/trainers/${id}`
            );

            alert(
                "Trainer deleted successfully"
            );

            getTrainers();
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Delete failed"
            );
        }
    };

    const toggleStatus = async (
        id,
        isActive
    ) => {
        try {
            await API.patch(
                `/admin/trainers/${id}/status`,
                {
                    isActive: !isActive,
                }
            );

            getTrainers();
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Status update failed"
            );
        }
    };

    const handleEdit = (id) => {
        navigate(
            `editTrainer/${id}`
        );
    };

    const filteredTrainers =
        trainers.filter((trainer) =>
            trainer.name
                ?.toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

    return (
        <Box>
            {/* Header */}
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
            >
                <Typography
                    variant="h4"
                    fontWeight="bold"
                >
                    Manage Trainers
                </Typography>

                <Button
                    variant="contained"
                    onClick={() =>
                        navigate(
                            "../addTrainer"
                        )
                    }
                >
                    Add Trainer
                </Button>
            </Box>

            {/* Search */}
            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <TextField
                        fullWidth
                        label="Search Trainer"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />
                </CardContent>
            </Card>

            {/* Table */}
            <TableContainer
                component={Paper}
            >
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                Name
                            </TableCell>

                            <TableCell>
                                Email
                            </TableCell>

                            <TableCell>
                                Status
                            </TableCell>

                            <TableCell>
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell
                                    colSpan={4}
                                    align="center"
                                >
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : filteredTrainers.length ===
                            0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={4}
                                    align="center"
                                >
                                    No Trainers Found
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredTrainers.map(
                                (trainer) => (
                                    <TableRow
                                        key={trainer._id}
                                    >
                                        <TableCell>
                                            {trainer.name}
                                        </TableCell>

                                        <TableCell>
                                            {trainer.email}
                                        </TableCell>

                                        <TableCell>
                                            {trainer.isActive ? (
                                                <Chip
                                                    label="Active"
                                                    color="success"
                                                />
                                            ) : (
                                                <Chip
                                                    label="Inactive"
                                                    color="error"
                                                />
                                            )}
                                        </TableCell>

                                        <TableCell>
                                            <IconButton
                                                color="primary"
                                                onClick={() =>
                                                    handleEdit(
                                                        trainer._id
                                                    )
                                                }
                                            >
                                                <EditIcon />
                                            </IconButton>

                                            <IconButton
                                                color="error"
                                                onClick={() =>
                                                    deleteTrainer(
                                                        trainer._id
                                                    )
                                                }
                                            >
                                                <DeleteIcon />
                                            </IconButton>

                                            <Button
                                                size="small"
                                                variant="outlined"
                                                sx={{
                                                    ml: 1,
                                                }}
                                                onClick={() =>
                                                    toggleStatus(
                                                        trainer._id,
                                                        trainer.isActive
                                                    )
                                                }
                                            >
                                                {trainer.isActive
                                                    ? "Deactivate"
                                                    : "Activate"}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                )
                            )
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

export default ManageTrainers;