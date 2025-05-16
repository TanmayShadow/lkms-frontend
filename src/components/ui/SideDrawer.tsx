// Filename - App.js

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";

import {
    CollectionsBookmark,
    Edit,
    Home,
    Quiz,
    UploadFile,
} from "@mui/icons-material";
import useAuth from "@/hooks/useAuth";
import LearningPathPage from "@/pages/LearningPath/LearningPathPage";
import SchoolIcon from '@mui/icons-material/School';
import ScienceIcon from '@mui/icons-material/Science';

const drawWidth = 220;

type Props = {
    mobileViewOpen: boolean,
    handleToggle: any
}

function SideDrawer({ mobileViewOpen, handleToggle }: Props) {
    const decodedUserToken = useAuth();
    console.log("Decoded User Token: ", decodedUserToken);
    const navigate = useNavigate();
    const selectedMenuItemStyle = {
        height: "2.8rem;",
        color: "#1f4fd8;",
        alignItems: "center;",
        display: "flex;",
        flexWrap: "nowrap;",
        alignContent: "center;",
        justifyContent: "center;",
        borderRadius: "7px;",
        background: "#e3faff;",
        fontWeight: "700;",
        marginTop: "10px",
        marginBottom: "10px",
        marginLeft:"10px",
        marginRight:"10px"
    }

    const defaultItemStyle = {
        color: "rgb(31,41,55)",
        marginTop: "5px",
        marginBottom: "5px",
    }

    const [activeId, setActiveId] = useState<string | null>("1");
    const location = useLocation();
    useEffect(() => {

        switch (location.pathname) {
            case "/home":
                setActiveId("1")
                break;
            // case "/free-certification":
            //     setActiveId("2")
            //     break;
            case "/learning-path":
                setActiveId("3")
                break;
            case "/research":
                setActiveId("4")
                break;
            case "/ppt-to-mcq":
                setActiveId("5")
                break;
            default:
                setActiveId("1")
        }
    }, [])
    // Hide sidebar for login page
    const   isLoginPage = location.pathname === "/login";
    const updateActiveId = (id: string, page: string = "/home") => {
        setActiveId(id);
        console.log("Navigation : ", page);
        navigate(page);
    }

    const responsiveDrawer = (
        <div style={{
            backgroundColor: "#fff",
            height: "100%"
        }}>
            <Toolbar />
            <Divider />
            <List sx={{ backgroundColor: "#fff", marginTop: "20px" }}>
                <ListItemButton sx={activeId === "1" ? selectedMenuItemStyle : defaultItemStyle} onClick={() => updateActiveId("1", "/home")}>
                    <ListItemIcon sx={activeId == "1" ? { color: "#1f4fd8" } : { color: "rgb(31,41,55)" }}>
                        {<Home />}
                    </ListItemIcon>
                    <ListItemText primary={"Home"} />
                </ListItemButton>
                {/* <ListItemButton sx={activeId === "2" ? selectedMenuItemStyle : defaultItemStyle} onClick={() => 
                // updateActiveId("2", "/free-certificate")

                {window.location.href= "https://airstotle.streamlit.app";}

                }>
                    <ListItemIcon sx={activeId == "2" ? { color: "#1f4fd8" } : { color: "rgb(31,41,55)" }}>
                        {<CollectionsBookmark />}
                    </ListItemIcon>
                    <ListItemText primary={"Free Certification"} />
                </ListItemButton> */}
                {
                    (decodedUserToken?.plan.toUpperCase().includes("DEMO") || decodedUserToken?.plan.toUpperCase().includes("PREMIUM"))
                    &&
                    <ListItemButton sx={activeId === "3" ? selectedMenuItemStyle : defaultItemStyle} onClick={() => updateActiveId("3", "/learning-path")}>
                        <ListItemIcon sx={activeId == "3" ? { color: "#1f4fd8" } : { color: "rgb(31,41,55)" }}>
                            {<SchoolIcon/>}
                        </ListItemIcon>
                        <ListItemText primary={"Learning Path"} />
                    </ListItemButton>
            }
            {
                (decodedUserToken?.plan.toUpperCase().includes("DEMO") || decodedUserToken?.plan.toUpperCase().includes("PREMIUM"))
                    &&
                <ListItemButton sx={activeId === "4" ? selectedMenuItemStyle : defaultItemStyle} onClick={() => updateActiveId("4", "/research")}>
                    <ListItemIcon sx={activeId == "4" ? { color: "#1f4fd8" } : { color: "rgb(31,41,55)" }}>
                        {<ScienceIcon />}
                    </ListItemIcon>
                    <ListItemText primary={"Research Hub"} />
                </ListItemButton>
        }
                {
                    decodedUserToken?.role.toUpperCase().includes("TEACHER") 
                    &&
                    <ListItemButton sx={activeId === "5" ? selectedMenuItemStyle : defaultItemStyle} onClick={() => updateActiveId("5", "/ppt-to-mcq")}>
                        <ListItemIcon sx={activeId == "5" ? { color: "#1f4fd8" } : { color: "rgb(31,41,55)" }}>
                            {<Quiz />}
                        </ListItemIcon>
                        <ListItemText primary={"PPT to MCQ"} />
                    </ListItemButton>
                }
            </List><Divider />
            {/* <List>
                <ListItemButton sx={{ color: "rgb(31,41,55)" }}>
                    <ListItemIcon sx={{ color: "rgb(31,41,55)" }}>
                        {<Edit />}
                    </ListItemIcon>
                    <ListItemText primary={"Suggest"} />
                </ListItemButton>
                <ListItemButton sx={{ color: "rgb(31,41,55)" }}>
                    <ListItemIcon sx={{ color: "rgb(31,41,55)" }}>
                        {<Work />}
                    </ListItemIcon>
                    <ListItemText primary={"Work with us"} />
                </ListItemButton>
                <ListItemButton sx={{ color: "rgb(31,41,55)" }}>
                    <ListItemIcon sx={{ color: "rgb(31,41,55)" }}>
                        {<PermMedia />}
                    </ListItemIcon>
                    <ListItemText primary={"Media"} />
                </ListItemButton>
                <ListItemButton sx={{ color: "rgb(31,41,55)" }}>
                    <ListItemIcon sx={{ color: "rgb(31,41,55)" }}>
                        {<Feedback />}</ListItemIcon>
                    <ListItemText primary={"Contact us"} />
                </ListItemButton>
            </List>
            <Typography
                sx={{
                    backgroundColor: "blue",
                    color: "rgb(31,41,55)",
                    borderRadius: 10,
                    textAlign: "center",
                    padding: 1,
                    margin: 2,
                }}
            >
                Sign In
            </Typography> */}
        </div>
    );

    return (
        <div>
            <div>
                <Box component="span" sx={{ display: 'block' }}>
                    <Box sx={{ display: "block" }}>
                        <CssBaseline />

                        <Box
                            component="nav"
                            sx={{
                                width: { sm: drawWidth },
                                flexShrink: { sm: 0 }
                            }}
                        >
                            <Drawer
                                variant="temporary"
                                open={mobileViewOpen}
                                onClose={handleToggle}
                                ModalProps={{
                                    keepMounted: true,
                                }}
                                sx={{
                                    display: { xs: "block", sm: "none" },
                                    "& .MuiDrawer-paper": {
                                        boxSizing: "border-box",
                                        width: drawWidth,
                                    },
                                }}
                            >
                                {responsiveDrawer}
                            </Drawer>
                            <Drawer
                                variant="permanent"
                                sx={{
                                    display: { xs: "none", sm: "block" },
                                    "& .MuiDrawer-paper": {
                                        boxSizing: "border-box",
                                        width: drawWidth,
                                    },
                                }}
                                open
                            >
                                {responsiveDrawer}
                            </Drawer>
                        </Box>

                    </Box>
                </Box>
            </div>
        </div>
    );
}

export default SideDrawer;
