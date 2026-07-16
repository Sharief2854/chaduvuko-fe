// components/Navbar/Navbar.jsx
import { useState, useEffect } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Box,
    Avatar,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Divider,
    useMediaQuery,
    useTheme,
    Tooltip,
    Badge,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon as DrawerListItemIcon,
    ListItemText as DrawerListItemText,
    alpha,
    Slide,
    useScrollTrigger,
} from "@mui/material";
import {
    Menu as MenuIcon,
    Dashboard,
    Person,
    Settings,
    Logout,
    School,
    AccountCircle,
    Help,
    Close,
    Notifications,
    Home,
    ChevronRight,
} from "@mui/icons-material";
import { Link, useNavigate, useLocation } from "react-router-dom";

const NavLayout = ({
    appName = "MyApp",
    appLogo = null,
    navLinks = [],
    userName = "User",
    userEmail = "user@example.com",
    userAvatar = null,
    onLogout = null,
    notifications = 0,
    showNotifications = true,
    showProfile = true,
    showSearch = false,
    searchComponent = null,
    menuItems = [],
    position = "sticky",
    elevation = 0,
    color = "primary",
    sx = {},
}) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isTablet = useMediaQuery(theme.breakpoints.down("md"));
    const trigger = useScrollTrigger();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const [notifAnchorEl, setNotifAnchorEl] = useState(null);

    // Close mobile drawer on route change
    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleProfileMenuClose = () => {
        setAnchorEl(null);
    };

    const handleNotificationsOpen = (event) => {
        setNotifAnchorEl(event.currentTarget);
    };

    const handleNotificationsClose = () => {
        setNotifAnchorEl(null);
    };

    const handleLogout = () => {
        if (onLogout) {
            onLogout();
        } else {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/login");
        }
        handleProfileMenuClose();
    };

    const handleNavigation = (path) => {
        if (path) {
            navigate(path);
        }
        handleProfileMenuClose();
        setMobileOpen(false);
    };

    // Get user initials
    const getUserInitials = () => {
        if (!userName) return "U";
        const names = userName.split(" ");
        if (names.length === 1) return names[0].charAt(0).toUpperCase();
        return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
    };

    // Check if link is active
    const isActive = (path) => {
        if (!path) return false;
        if (path === "/") return location.pathname === "/";
        return location.pathname.startsWith(path);
    };

    // Mobile drawer content
    const drawerContent = (
        <Box
            sx={{
                width: 280,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.paper",
            }}
        >
            {/* Drawer Header */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    p: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                }}
            >
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        color: "primary.main",
                    }}
                >
                    {appName}
                </Typography>
                <IconButton onClick={handleDrawerToggle} edge="end">
                    <Close />
                </IconButton>
            </Box>

            {/* User Info in Drawer */}
            <Box
                sx={{
                    p: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                }}
            >
                <Avatar
                    sx={{
                        width: 44,
                        height: 44,
                        bgcolor: "primary.main",
                    }}
                    src={userAvatar || undefined}
                >
                    {userAvatar ? null : getUserInitials()}
                </Avatar>
                <Box>
                    <Typography variant="subtitle1" fontWeight={600}>
                        {userName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {userEmail}
                    </Typography>
                </Box>
            </Box>

            {/* Navigation Links */}
            <List sx={{ flex: 1, pt: 2, px: 1 }}>
                {navLinks.map((link, index) => (
                    <ListItem key={index} disablePadding>
                        <ListItemButton
                            onClick={() => {
                                if (link.onClick) {
                                    link.onClick();
                                } else if (link.path) {
                                    navigate(link.path);
                                }
                                setMobileOpen(false);
                            }}
                            selected={isActive(link.path)}
                            sx={{
                                borderRadius: 2,
                                mb: 0.5,
                                "&.Mui-selected": {
                                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                                    "&:hover": {
                                        bgcolor: alpha(theme.palette.primary.main, 0.15),
                                    },
                                },
                            }}
                        >
                            {link.icon && (
                                <DrawerListItemIcon
                                    sx={{
                                        color: isActive(link.path) ? "primary.main" : "text.secondary",
                                        minWidth: 40,
                                    }}
                                >
                                    {link.icon}
                                </DrawerListItemIcon>
                            )}
                            <DrawerListItemText
                                primary={link.label}
                                primaryTypographyProps={{
                                    fontWeight: isActive(link.path) ? 600 : 400,
                                    color: isActive(link.path) ? "primary.main" : "text.primary",
                                }}
                            />
                            {link.badge && (
                                <Badge badgeContent={link.badge} color="error" />
                            )}
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>

            {/* Drawer Footer */}
            <Box sx={{ borderTop: 1, borderColor: "divider", p: 1 }}>
                <ListItem disablePadding>
                    <ListItemButton
                        onClick={() => {
                            navigate("student/profile");
                            setMobileOpen(false);
                        }}
                        sx={{ borderRadius: 2 }}
                    >
                        <DrawerListItemIcon sx={{ minWidth: 40 }}>
                            <AccountCircle />
                        </DrawerListItemIcon>
                        <DrawerListItemText primary="Profile" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton
                        onClick={() => {
                            navigate("/settings");
                            setMobileOpen(false);
                        }}
                        sx={{ borderRadius: 2 }}
                    >
                        <DrawerListItemIcon sx={{ minWidth: 40 }}>
                            <Settings />
                        </DrawerListItemIcon>
                        <DrawerListItemText primary="Settings" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton
                        onClick={handleLogout}
                        sx={{ borderRadius: 2, color: "error.main" }}
                    >
                        <DrawerListItemIcon sx={{ minWidth: 40, color: "error.main" }}>
                            <Logout />
                        </DrawerListItemIcon>
                        <DrawerListItemText primary="Logout" />
                    </ListItemButton>
                </ListItem>
            </Box>
        </Box>
    );

    return (
        <>
            <Slide appear={false} direction="down" in={!trigger}>
                <AppBar
                    position={position}
                    elevation={trigger ? elevation || 2 : elevation}
                    sx={{
                        bgcolor: trigger ? "background.paper" : "background.paper",
                        color: "text.primary",
                        borderBottom: 1,
                        borderColor: "divider",
                        ...sx,
                    }}
                >
                    <Toolbar
                        sx={{
                            justifyContent: "space-between",
                            px: { xs: 2, sm: 3, md: 4 },
                            minHeight: { xs: 56, sm: 64 },
                        }}
                    >
                        {/* Left Section - App Name & Mobile Menu */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <IconButton
                                onClick={handleDrawerToggle}
                                sx={{
                                    display: { xs: "flex", md: "none" },
                                    color: "text.primary",
                                }}
                            >
                                <MenuIcon />
                            </IconButton>

                            <Box
                                component={Link}
                                to="/"
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    textDecoration: "none",
                                    cursor: "pointer",
                                }}
                            >
                                {appLogo ? (
                                    <Box component="img" src={appLogo} sx={{ height: 32 }} />
                                ) : (
                                    <School sx={{ color: "primary.main", fontSize: 28 }} />
                                )}
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 700,
                                        color: "primary.main",
                                        display: { xs: "none", sm: "block" },
                                    }}
                                >
                                    {appName}
                                </Typography>
                            </Box>
                        </Box>

                        {/* Center Section - Desktop Navigation Links */}
                        <Box
                            sx={{
                                display: { xs: "none", md: "flex" },
                                alignItems: "center",
                                gap: 1,
                            }}
                        >
                            {navLinks.map((link, index) => (
                                <Button
                                    key={index}
                                    onClick={() => {
                                        if (link.onClick) {
                                            link.onClick();
                                        } else if (link.path) {
                                            navigate(link.path);
                                        }
                                    }}
                                    startIcon={link.icon}
                                    sx={{
                                        color: isActive(link.path) ? "primary.main" : "text.primary",
                                        fontWeight: isActive(link.path) ? 600 : 400,
                                        textTransform: "none",
                                        px: 2,
                                        py: 1,
                                        borderRadius: 2,
                                        position: "relative",
                                        "&:hover": {
                                            bgcolor: alpha(theme.palette.primary.main, 0.08),
                                        },
                                        "&::after": isActive(link.path)
                                            ? {
                                                content: '""',
                                                position: "absolute",
                                                bottom: 0,
                                                left: "50%",
                                                transform: "translateX(-50%)",
                                                width: "20px",
                                                height: "3px",
                                                bgcolor: "primary.main",
                                                borderRadius: 2,
                                            }
                                            : {},
                                    }}
                                >
                                    {link.label}
                                    {link.badge && (
                                        <Badge
                                            badgeContent={link.badge}
                                            color="error"
                                            sx={{ ml: 1 }}
                                        />
                                    )}
                                </Button>
                            ))}
                        </Box>

                        {/* Right Section - Search, Notifications, Profile */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            {/* Search Component */}
                            {showSearch && searchComponent && (
                                <Box sx={{ display: { xs: "none", sm: "block" } }}>
                                    {searchComponent}
                                </Box>
                            )}

                            {/* Notifications */}
                            {showNotifications && notifications > 0 && (
                                <Tooltip title="Notifications">
                                    <IconButton
                                        onClick={handleNotificationsOpen}
                                        sx={{
                                            color: "text.primary",
                                            "&:hover": {
                                                bgcolor: alpha(theme.palette.primary.main, 0.08),
                                            },
                                        }}
                                    >
                                        <Badge badgeContent={notifications} color="error">
                                            <Notifications />
                                        </Badge>
                                    </IconButton>
                                </Tooltip>
                            )}

                            {/* Profile Avatar */}
                            {showProfile && (
                                <Tooltip title={userName}>
                                    <IconButton
                                        onClick={handleProfileMenuOpen}
                                        sx={{
                                            p: 0,
                                            ml: 1,
                                            "&:hover": {
                                                "& .MuiAvatar-root": {
                                                    boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.3)}`,
                                                },
                                            },
                                        }}
                                    >
                                        <Avatar
                                            sx={{
                                                width: 36,
                                                height: 36,
                                                bgcolor: "primary.main",
                                                transition: "all 0.2s ease",
                                            }}
                                            src={userAvatar || undefined}
                                        >
                                            {userAvatar ? null : getUserInitials()}
                                        </Avatar>
                                    </IconButton>
                                </Tooltip>
                            )}
                        </Box>
                    </Toolbar>
                </AppBar>
            </Slide>

            {/* Mobile Drawer */}
            <Drawer
                anchor="left"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                sx={{
                    display: { xs: "block", md: "none" },
                    "& .MuiDrawer-paper": {
                        width: 280,
                        boxSizing: "border-box",
                    },
                }}
            >
                {drawerContent}
            </Drawer>

            {/* Profile Dropdown Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleProfileMenuClose}
                onClick={handleProfileMenuClose}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                PaperProps={{
                    sx: {
                        mt: 1.5,
                        minWidth: 220,
                        borderRadius: 2,
                        boxShadow: theme.shadows[4],
                        "& .MuiMenuItem-root": {
                            px: 2,
                            py: 1.5,
                            borderRadius: 1,
                            mx: 0.5,
                        },
                    },
                }}
            >
                {/* User Info */}
                <Box sx={{ px: 2, py: 1.5 }}>
                    <Typography variant="subtitle1" fontWeight={600}>
                        {userName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.8rem" }}>
                        {userEmail}
                    </Typography>
                </Box>
                <Divider />

                {/* Custom Menu Items */}
                {menuItems.map((item, index) => (
                    <MenuItem
                        key={index}
                        onClick={() => {
                            if (item.onClick) {
                                item.onClick();
                            } else if (item.path) {
                                navigate(item.path);
                            }
                        }}
                        sx={{
                            "&:hover": {
                                bgcolor: alpha(theme.palette.primary.main, 0.08),
                            },
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 36, color: item.iconColor || "text.secondary" }}>
                            {item.icon}
                        </ListItemIcon>
                        <ListItemText>{item.label}</ListItemText>
                        {item.badge && (
                            <Badge badgeContent={item.badge} color="primary" />
                        )}
                    </MenuItem>
                ))}

                {menuItems.length > 0 && <Divider />}

                {/* Profile */}
                <MenuItem
                    onClick={() => handleNavigation("student/profile")}
                    sx={{
                        "&:hover": {
                            bgcolor: alpha(theme.palette.primary.main, 0.08),
                        },
                    }}
                >
                    <ListItemIcon sx={{ minWidth: 36 }}>
                        <Person />
                    </ListItemIcon>
                    <ListItemText>Profile</ListItemText>
                </MenuItem>

                {/* Settings */}
                <MenuItem
                    onClick={() => handleNavigation("/settings")}
                    sx={{
                        "&:hover": {
                            bgcolor: alpha(theme.palette.primary.main, 0.08),
                        },
                    }}
                >
                    <ListItemIcon sx={{ minWidth: 36 }}>
                        <Settings />
                    </ListItemIcon>
                    <ListItemText>Settings</ListItemText>
                </MenuItem>

                <Divider />

                {/* Logout */}
                <MenuItem
                    onClick={handleLogout}
                    sx={{
                        color: "error.main",
                        "&:hover": {
                            bgcolor: alpha(theme.palette.error.main, 0.08),
                        },
                    }}
                >
                    <ListItemIcon sx={{ minWidth: 36, color: "error.main" }}>
                        <Logout />
                    </ListItemIcon>
                    <ListItemText>Logout</ListItemText>
                </MenuItem>
            </Menu>

            {/* Notifications Menu */}
            <Menu
                anchorEl={notifAnchorEl}
                open={Boolean(notifAnchorEl)}
                onClose={handleNotificationsClose}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                PaperProps={{
                    sx: {
                        mt: 1.5,
                        minWidth: 320,
                        maxWidth: 400,
                        borderRadius: 2,
                    },
                }}
            >
                <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}>
                    <Typography variant="subtitle1" fontWeight={600}>
                        Notifications
                    </Typography>
                </Box>
                <Box sx={{ maxHeight: 300, overflowY: "auto" }}>
                    <MenuItem>
                        <Box>
                            <Typography variant="body2" fontWeight={500}>
                                Welcome to MyApp!
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Start exploring our features
                            </Typography>
                        </Box>
                    </MenuItem>
                    <MenuItem>
                        <Box>
                            <Typography variant="body2" fontWeight={500}>
                                New course available
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Check out our latest courses
                            </Typography>
                        </Box>
                    </MenuItem>
                </Box>
                <Box sx={{ p: 1, borderTop: 1, borderColor: "divider" }}>
                    <Button size="small" fullWidth>
                        View All Notifications
                    </Button>
                </Box>
            </Menu>

            {/* Spacer */}
            <Toolbar />
        </>
    );
};

export default NavLayout;