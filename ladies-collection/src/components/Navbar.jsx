import { useState } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";
import { keyframes } from "@mui/system";

/* ---------------- ANIMATIONS ---------------- */

// Gradient text animation
const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

// Floating logo animation
const floatAnimation = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
  100% { transform: translateY(0px); }
`;

/* ---------------- NAV ITEMS ---------------- */

const navItems = [
    { title: "Home", path: "/" },
    { title: "Collection", path: "/collection" },
    { title: "Festive Wear", path: "/festive" },
    { title: "Kurti", path: "/kurti" },
    { title: "Designer", path: "/designer" },
    { title: "Saree & Lehenga", path: "/sarees" },
    { title: "Contact", path: "/contact" }
];

/* ---------------- COMPONENT ---------------- */

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ textAlign: "center", pt: 2 }}>
            <Typography
                sx={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    fontSize: "1.6rem",
                    mb: 2,
                    color: "#7A0C0C"
                }}
            >
                Ladies Collection
            </Typography>

            <List>
                {navItems.map((item) => (
                    <ListItem key={item.title} disablePadding>
                        <ListItemButton
                            component={Link}
                            to={item.path}
                            sx={{ textAlign: "center" }}
                        >
                            <ListItemText primary={item.title} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <>
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: "#fff",
                    color: "#7A0C0C",
                    borderBottom: "1px solid #f0e6d8"
                }}
            >
                <Toolbar
                    sx={{
                        minHeight: 72,
                        display: "flex",
                        justifyContent: "space-between"
                    }}
                >
                    {/* -------- LOGO + BRAND -------- */}
                    <Box
                        component={Link}
                        to="/"
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            textDecoration: "none"
                        }}
                    >
                        {/* LOGO */}
                        <Box
                            component="img"
                            src="/assets/Logo/logo copy.png"
                            alt="Ladies Collection Logo"
                            sx={{
                                width: 50,
                                height: 44,
                                mr: 1.5,
                                borderRadius: "15%",
                                animation: `${floatAnimation} 4s ease-in-out infinite`,
                                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                                "&:hover": {
                                    transform: "scale(1.1)",
                                    boxShadow: "0 0 18px rgba(218,165,32,0.6)"
                                }
                            }}
                        />

                        {/* BRAND TEXT */}
                        <Box sx={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                            {/* LADIES */}
                            <Typography
                                sx={{
                                    fontFamily: "'Playfair Display', serif",
                                    fontWeight: 700,
                                    fontSize: { xs: "1.2rem", sm: "1.6rem", md: "1.8rem" },
                                    letterSpacing: 2,
                                    background:
                                        "linear-gradient(45deg, #FFD700, #FF8C00, #8B0000)",
                                    backgroundSize: "300% 300%",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    animation: `${gradientAnimation} 6s ease infinite`,
                                    textTransform: "uppercase",
                                    textShadow: "0 2px 12px rgba(218,165,32,0.35)"
                                }}
                            >
                                Ladies
                            </Typography>

                            {/* COLLECTION */}
                            <Typography
                                sx={{
                                    fontFamily: "'Montserrat', sans-serif",
                                    fontSize: "0.7rem",
                                    letterSpacing: 4,
                                    color: "#7A0C0C",
                                    textTransform: "uppercase",
                                    position: "relative",
                                    "&::after": {
                                        content: '""',
                                        display: "block",
                                        width: "45%",
                                        height: "2px",
                                        background:
                                            "linear-gradient(to right, #FFD700, transparent)",
                                        marginTop: "4px"
                                    }
                                }}
                            >
                                Collection
                            </Typography>
                        </Box>
                    </Box>

                    {/* -------- DESKTOP NAV -------- */}
                    <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
                        {navItems.map((item) => (
                            <Button
                                key={item.title}
                                component={Link}
                                to={item.path}
                                sx={{
                                    color: "#7A0C0C",
                                    fontWeight: 500,
                                    "&:hover": {
                                        color: "#8B0000",
                                        backgroundColor: "rgba(218,165,32,0.08)"
                                    }
                                }}
                            >
                                {item.title}
                            </Button>
                        ))}
                    </Box>

                    {/* -------- MOBILE MENU -------- */}
                    <Box sx={{ display: { xs: "block", md: "none" } }}>
                        <IconButton onClick={handleDrawerToggle}>
                            <MenuIcon sx={{ color: "#7A0C0C" }} />
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* -------- MOBILE DRAWER -------- */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                sx={{
                    "& .MuiDrawer-paper": {
                        width: 220,
                        bgcolor: "#fff"
                    }
                }}
            >
                {drawer}
            </Drawer>
        </>
    );
}
