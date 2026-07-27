// components/Layout/SidebarLayout.jsx
import { useState, useEffect, useContext } from "react";
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    ListItemButton,
    Divider,
    Avatar,
    Menu,
    MenuItem,
    useMediaQuery,
    useTheme,
    Tooltip,
    Collapse,
    Chip,
    alpha,
    Stack,
    Typography,
    IconButton,
    AppBar,
    Toolbar,
    Paper,
} from "@mui/material";
import {
    Dashboard,
    School,
    People,
    Assignment,
    VideoLibrary,
    Quiz,
    Settings,
    Logout,
    Person,
    ChevronLeft,
    ChevronRight,
    ExpandLess,
    ExpandMore,
    Assessment,
    CalendarToday,
    Message,
    Close,
    Menu as MenuIcon,
    LightMode,
    DarkMode,
} from "@mui/icons-material";
import { useThemeContext } from "../theme/ThemeProvider";
import { useNavigate, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const SidebarLayout = ({
    // Basic Props
    children,
    role = "student",
    appName = "MyApp",
    appLogo = null,

    // User Props
    userName = "User",
    userEmail = "user@example.com",
    userAvatar = null,
    userRole = null,
    userBatch = null,

    // Navigation Props
    navItems = [],
    footerActions = null,

    // Event Handlers
    onLogout = null,

    // Styling Props
    sidebarWidth = 260,
    collapsedWidth = 72,
    backgroundColor = null,
    sidebarColor = null,

    // Additional Props
    sx = {},
    profileUrl =null
}) => {
    const theme = useTheme();
    const colorMode = useThemeContext();
    const navigate = useNavigate();
    const location = useLocation();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    // State
    const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const [openSubMenus, setOpenSubMenus] = useState({});

    // Close sidebar on mobile
    useEffect(() => {
        if (isMobile) {
            setSidebarOpen(false);
        } else {
            setSidebarOpen(true);
        }
    }, [isMobile]);

    const handleDrawerToggle = () => {
        if (isMobile) {
            setMobileDrawerOpen(!mobileDrawerOpen);
        } else {
            setSidebarOpen(!sidebarOpen);
        }
    };

    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleProfileMenuClose = () => {
        setAnchorEl(null);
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

    const handleSubMenuToggle = (menu) => {
        setOpenSubMenus((prev) => ({
            ...prev,
            [menu]: !prev[menu],
        }));
    };

    // Check if path is active
    // exact=true → only match when pathname equals path exactly (or known index aliases)
    const isActive = (path, exact = false) => {
        if (!path) return false;
        const current = location.pathname;

        // Exact alias mappings for layout root → dashboard nav item
        if (path === "/admin/dashboard" && (current === "/admin" || current === "/admin/dashboard")) return true;
        if (path === "/trainer/dashboard" && (current === "/trainer/dashboard" || current === "/trainer")) return true;
        if (path === "/student/dashboard" && (current === "/student" || current === "/student/dashboard")) return true;

        // Exact match
        if (path === current) return true;
        if (path === "/") return current === "/";

        // Prefix match only when not exact
        if (!exact) {
            return current.startsWith(path + "/");
        }

        return false;
    };

    // Check if submenu item is active
    const isSubItemActive = (subItems) => {
        return subItems?.some((item) => isActive(item.path));
    };

    // Get user initials
    const getUserInitials = () => {
        if (!userName) return "U";
        const names = userName.split(" ");
        if (names.length === 1) return names[0].charAt(0).toUpperCase();
        return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
    };

    // Get avatar URL (handles both relative and absolute paths)
    const getAvatarUrl = (avatar) => {
        if (!avatar) return undefined;
        if (avatar.startsWith('http')) return avatar;
        // If it's a relative path, prepend the API URL
        const baseUrl = import.meta.env?.VITE_API_URL || 'http://localhost:5000';
        return `${baseUrl}${avatar}`;
    };

    // Render navigation items
    const renderNavItems = (isMobileView = false) => {
        if (navItems.length === 0) {
            return (
                <ListItem>
                    <ListItemText primary="No navigation items" />
                </ListItem>
            );
        }

        return navItems.map((item, index) => {
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isItemActive = isActive(item.path, item.exact);
            const isSubActive = isSubItemActive(item.subItems);
            const isOpen = openSubMenus[item.text] || isSubActive;

            // If item has a render function
            if (item.render) {
                return item.render({
                    isActive: isItemActive,
                    isOpen,
                    sidebarOpen: sidebarOpen || isMobileView,
                    handleSubMenuToggle: () => handleSubMenuToggle(item.text),
                });
            }

            // If item has custom component
            if (item.component) {
                return <Box key={item.text}>{item.component}</Box>;
            }

            // Divider item
            if (item.type === "divider") {
                return <Divider key={index} sx={{ my: 1 }} />;
            }

            // Header item
            if (item.type === "header") {
                return (sidebarOpen || isMobileView) ? (
                    <Typography
                        key={item.text}
                        variant="caption"
                        sx={{
                            px: 2,
                            py: 1,
                            display: "block",
                            color: "text.secondary",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                        }}
                    >
                        {item.text}
                    </Typography>
                ) : null;
            }

            if (hasSubItems) {
                return (
                    <Box key={item.text}>
                        <Tooltip
                            title={!sidebarOpen && !isMobileView ? item.text : ""}
                            placement="right"
                            arrow
                        >
                            <ListItemButton
                                onClick={() => {
                                    if (sidebarOpen || isMobileView) {
                                        handleSubMenuToggle(item.text);
                                    } else {
                                        setSidebarOpen(true);
                                        setTimeout(() => {
                                            handleSubMenuToggle(item.text);
                                        }, 300);
                                    }
                                }}
                                selected={isItemActive || isSubActive}
                                sx={{
                                    borderRadius: 2,
                                    mb: 0.5,
                                    justifyContent: (sidebarOpen || isMobileView) ? "flex-start" : "center",
                                    "&.Mui-selected": {
                                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                                        "&:hover": {
                                            bgcolor: alpha(theme.palette.primary.main, 0.15),
                                        },
                                    },
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        color: isItemActive || isSubActive ? "primary.main" : "text.secondary",
                                        minWidth: 40,
                                        justifyContent: "center",
                                    }}
                                >
                                    {item.icon}
                                </ListItemIcon>
                                {(sidebarOpen || isMobileView) && (
                                    <>
                                        <ListItemText
                                            primary={item.text}
                                            primaryTypographyProps={{
                                                fontWeight: isItemActive || isSubActive ? 600 : 400,
                                                color: isItemActive || isSubActive ? "primary.main" : "text.primary",
                                            }}
                                        />
                                        {isOpen ? <ExpandLess /> : <ExpandMore />}
                                    </>
                                )}
                            </ListItemButton>
                        </Tooltip>
                        {(sidebarOpen || isMobileView) && (
                            <Collapse in={isOpen} timeout="auto">
                                <List component="div" disablePadding>
                                    {item.subItems.map((subItem) => (
                                        <ListItemButton
                                            key={subItem.text}
                                            onClick={() => {
                                                if (subItem.onClick) {
                                                    subItem.onClick();
                                                } else if (subItem.path) {
                                                    navigate(subItem.path);
                                                }
                                                if (isMobile) setMobileDrawerOpen(false);
                                            }}
                                            selected={isActive(subItem.path)}
                                            sx={{
                                                pl: 6,
                                                borderRadius: 2,
                                                mb: 0.5,
                                                "&.Mui-selected": {
                                                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                                                },
                                            }}
                                        >
                                            <ListItemText
                                                primary={subItem.text}
                                                primaryTypographyProps={{
                                                    fontSize: "0.9rem",
                                                    fontWeight: isActive(subItem.path) ? 600 : 400,
                                                    color: isActive(subItem.path) ? "primary.main" : "text.primary",
                                                }}
                                            />
                                            {subItem.badge && (
                                                <Chip
                                                    label={subItem.badge}
                                                    size="small"
                                                    color="primary"
                                                    sx={{ height: 20, fontSize: "0.65rem" }}
                                                />
                                            )}
                                            {subItem.icon && (
                                                <ListItemIcon sx={{ minWidth: 20, ml: 1 }}>
                                                    {subItem.icon}
                                                </ListItemIcon>
                                            )}
                                        </ListItemButton>
                                    ))}
                                </List>
                            </Collapse>
                        )}
                    </Box>
                );
            }

            return (
                <Tooltip
                    title={!sidebarOpen && !isMobileView ? item.text : ""}
                    placement="right"
                    arrow
                >
                    <ListItemButton
                        key={item.text}
                        onClick={() => {
                            if (item.onClick) {
                                item.onClick();
                            } else if (item.path) {
                                navigate(item.path);
                            }
                            if (isMobile) setMobileDrawerOpen(false);
                        }}
                        selected={isItemActive}
                        sx={{
                            borderRadius: 2,
                            mb: 0.5,
                            justifyContent: (sidebarOpen || isMobileView) ? "flex-start" : "center",
                            position: "relative",
                            transition: "all 0.2s ease",
                            "&.Mui-selected": {
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                "&::before": {
                                    content: '""',
                                    position: "absolute",
                                    left: 0,
                                    top: "20%",
                                    height: "60%",
                                    width: 3,
                                    borderRadius: "0 4px 4px 0",
                                    bgcolor: "primary.main",
                                },
                                "&:hover": {
                                    bgcolor: alpha(theme.palette.primary.main, 0.15),
                                },
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                color: isItemActive ? "primary.main" : "text.secondary",
                                minWidth: 40,
                                justifyContent: "center",
                            }}
                        >
                            {item.icon}
                        </ListItemIcon>
                        {(sidebarOpen || isMobileView) && (
                            <>
                                <ListItemText
                                    primary={item.text}
                                    primaryTypographyProps={{
                                        fontWeight: isItemActive ? 600 : 400,
                                        color: isItemActive ? "primary.main" : "text.primary",
                                    }}
                                />
                                {item.badge && (
                                    <Chip
                                        label={item.badge}
                                        size="small"
                                        color="primary"
                                        sx={{ height: 20, fontSize: "0.65rem" }}
                                    />
                                )}
                            </>
                        )}
                    </ListItemButton>
                </Tooltip>
            );
        });
    };

    // Sidebar content
    const sidebarContent = (
        <Box
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: sidebarColor || "background.paper",
                position: "relative",
            }}
        >
            {/* Logo Section */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    p: 2,
                    borderBottom: 1,
                    borderColor: "divider",
                    minHeight: 64,
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        cursor: "pointer",
                        flex: 1,
                    }}
                    onClick={() => navigate("/")}
                >
                    <Box
                        component="img"
                        src={appLogo || "/logo.jpg"}
                        alt="App Logo"
                        sx={{
                            width: 32,
                            height: 32,
                            borderRadius: "8px",
                            objectFit: "cover",
                            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                            flexShrink: 0
                        }}
                    />
                    {sidebarOpen && (
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                color: "primary.main",
                                whiteSpace: "nowrap",
                            }}
                        >
                            {appName}
                        </Typography>
                    )}
                </Box>
                {sidebarOpen && (
                    <IconButton onClick={colorMode.toggleColorMode} color="inherit" size="small" sx={{ mr: 0.5 }}>
                        {theme.palette.mode === "dark" ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
                    </IconButton>
                )}
                {!isMobile && (
                    <IconButton onClick={handleDrawerToggle} size="small">
                        {sidebarOpen ? <ChevronLeft /> : <ChevronRight />}
                    </IconButton>
                )}
                {isMobile && (
                    <IconButton onClick={() => setMobileDrawerOpen(false)} size="small">
                        <Close />
                    </IconButton>
                )}
            </Box>

            {/* Navigation */}
            <Box sx={{ flex: 1, overflowY: "auto", p: 1 }}>
                <List>{renderNavItems(isMobile)}</List>
            </Box>

            {/* Bottom Section - Profile Only */}
            <Box sx={{ borderTop: 1, borderColor: "divider", p: 1 }}>
                {/* User Profile Section */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.primary.main, 0.04),
                        border: 1,
                        borderColor: alpha(theme.palette.primary.main, 0.08),
                        cursor: "pointer",
                        "&:hover": {
                            bgcolor: alpha(theme.palette.primary.main, 0.08),
                        },
                    }}
                    onClick={handleProfileMenuOpen}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                        }}
                    >
                        <Avatar
                            sx={{
                                bgcolor: "primary.main",
                                width: sidebarOpen ? 40 : 32,
                                height: sidebarOpen ? 40 : 32,
                                transition: "all 0.3s ease",
                                flexShrink: 0,
                            }}
                            src={getAvatarUrl(userAvatar)}
                        >
                            {!userAvatar && getUserInitials()}
                        </Avatar>
                        {sidebarOpen && (
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Typography variant="subtitle2" fontWeight="600" noWrap>
                                    {userName}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" noWrap>
                                    {userEmail}
                                </Typography>
                                {userRole && (
                                    <Chip
                                        label={userRole}
                                        size="small"
                                        sx={{
                                            mt: 0.5,
                                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                                            color: "primary.main",
                                            fontSize: "0.6rem",
                                            height: 18,
                                        }}
                                    />
                                )}
                                {userBatch && (
                                    <Typography variant="caption" color="primary.main" fontWeight={700} display="block" sx={{ mt: 0.5, fontSize: "0.68rem" }}>
                                        {userBatch}
                                    </Typography>
                                )}
                            </Box>
                        )}
                        {!sidebarOpen && (
                            <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
                                <Chip
                                    label={userRole || "User"}
                                    size="small"
                                    sx={{
                                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                                        color: "primary.main",
                                        fontSize: "0.5rem",
                                        height: 16,
                                    }}
                                />
                            </Box>
                        )}
                    </Box>
                </Paper>

                {/* Custom Footer Actions */}
                {footerActions && footerActions({ sidebarOpen: sidebarOpen || isMobile })}
            </Box>
        </Box>
    );

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", ...sx }}>
            {/* Navbar - Only visible on mobile */}
            {isMobile && (
                <AppBar
                    position="fixed"
                    elevation={0}
                    sx={{
                        zIndex: theme.zIndex.drawer + 1,
                        bgcolor: "background.paper",
                        borderBottom: 1,
                        borderColor: "divider",
                    }}
                >
                    <Toolbar>
                        <IconButton
                            color="inherit"
                            onClick={handleDrawerToggle}
                            edge="start"
                            sx={{ color: "text.primary", mr: 2 }}
                        >
                            <MenuIcon />
                        </IconButton>

                        <Typography
                            variant="h6"
                            sx={{
                                flexGrow: 1,
                                color: "text.primary",
                                fontWeight: 600,
                            }}
                        >
                            {appName}
                        </Typography>

                        {/* Theme Toggle */}
                        <IconButton
                            onClick={colorMode.toggleColorMode}
                            sx={{ color: "text.primary", mr: 1 }}
                            size="small"
                        >
                            {theme.palette.mode === "dark" ? <LightMode /> : <DarkMode />}
                        </IconButton>

                        {/* Profile */}
                        <Tooltip title={userName}>
                            <IconButton
                                onClick={handleProfileMenuOpen}
                                sx={{ color: "text.primary", ml: 1 }}
                            >
                                <Avatar
                                    sx={{
                                        width: 32,
                                        height: 32,
                                        bgcolor: "primary.main",
                                    }}
                                    src={getAvatarUrl(userAvatar)}
                                >
                                    {!userAvatar && getUserInitials()}
                                </Avatar>
                            </IconButton>
                        </Tooltip>
                    </Toolbar>
                </AppBar>
            )}

            {/* Sidebar */}
            {isMobile ? (
                <Drawer
                    anchor="left"
                    open={mobileDrawerOpen}
                    onClose={() => setMobileDrawerOpen(false)}
                    sx={{
                        "& .MuiDrawer-paper": {
                            width: sidebarWidth,
                            boxSizing: "border-box",
                        },
                    }}
                >
                    {sidebarContent}
                </Drawer>
            ) : (
                <Drawer
                    variant="permanent"
                    open={sidebarOpen}
                    sx={{
                        width: sidebarOpen ? sidebarWidth : collapsedWidth,
                        flexShrink: 0,
                        "& .MuiDrawer-paper": {
                            width: sidebarOpen ? sidebarWidth : collapsedWidth,
                            boxSizing: "border-box",
                            borderRight: 1,
                            borderColor: "divider",
                            transition: theme.transitions.create("width", {
                                easing: theme.transitions.easing.sharp,
                                duration: theme.transitions.duration.enteringScreen,
                            }),
                            overflowX: "hidden",
                            height: "100vh",
                            bgcolor: backgroundColor || "background.paper",
                        },
                    }}
                >
                    {sidebarContent}
                </Drawer>
            )}

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: { xs: 2, sm: 3 },
                    mt: isMobile ? "64px" : 0,
                    width: isMobile ? "100%" : {
                        sm: `calc(100% - ${sidebarOpen ? sidebarWidth : collapsedWidth}px)`,
                    },
                    minHeight: "100vh",
                    bgcolor: "background.default",
                    transition: theme.transitions.create(["margin", "width"], {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.enteringScreen,
                    }),
                }}
            >
                {children}
            </Box>

            {/* Profile Dropdown Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleProfileMenuClose}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                PaperProps={{
                    sx: {
                        mt: 1.5,
                        minWidth: 220,
                        borderRadius: 2,
                        boxShadow: theme.shadows[4],
                    },
                }}
            >
                <Box sx={{ px: 2, py: 1.5 }}>
                    <Typography variant="subtitle1" fontWeight={600}>
                        {userName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.8rem" }}>
                        {userEmail}
                    </Typography>
                    {userRole && (
                        <Chip
                            label={userRole}
                            size="small"
                            sx={{ mt: 1 }}
                        />
                    )}
                    {userBatch && (
                        <Chip
                            label={userBatch}
                            size="small"
                            color="secondary"
                            variant="outlined"
                            sx={{ mt: 1, ml: 0.5, fontWeight: 600 }}
                        />
                    )}
                </Box>
                <Divider />
                <MenuItem
                    onClick={() => {
                        colorMode.toggleColorMode();
                        handleProfileMenuClose();
                    }}
                >
                    <ListItemIcon>
                        {theme.palette.mode === "dark" ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
                    </ListItemIcon>
                    {theme.palette.mode === "dark" ? "Light Mode" : "Dark Mode"}
                </MenuItem>
                <MenuItem
                    onClick={() => {
                        navigate(profileUrl);
                        handleProfileMenuClose();
                    }}
                >
                    <ListItemIcon>
                        <Person fontSize="small" />
                    </ListItemIcon>
                    Profile
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout} sx={{ color: "error.main" }}>
                    <ListItemIcon sx={{ color: "error.main" }}>
                        <Logout fontSize="small" />
                    </ListItemIcon>
                    Logout
                </MenuItem>
            </Menu>
        </Box>
    );
};

export default SidebarLayout;