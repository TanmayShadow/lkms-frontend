// Filename - App.js

import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

import {
    CollectionsBookmark,
    Edit,
    Feedback,
    Home,
    PermMedia,
    UploadFile,
    Work,
} from "@mui/icons-material";

const drawWidth = 220;

type Props={
    mobileViewOpen:boolean,
    handleToggle:any
}

function SideDrawer({mobileViewOpen,handleToggle}:Props) {

    const responsiveDrawer = (
        <div style={{
            backgroundColor: "#09212E",
            height: "100%"
        }}>
            {/* <Toolbar /> */}
            {/* <Divider /> */}
            {/* <Typography
                sx={{
                    textAlign: "center", pt: 4,
                    color: "orange", fontSize: 20
                }}
            >
                LKMS
            </Typography> */}
            <Toolbar/>
            <Divider/>
            <List sx={{ backgroundColor: "#09212E" }}>
                <ListItemButton sx={{ color: "white" }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        {<Home />}
                    </ListItemIcon>
                    <ListItemText primary={"Home"} />
                </ListItemButton>
                <ListItemButton sx={{ color: "white" }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        {<CollectionsBookmark />}
                    </ListItemIcon>
                    <ListItemText primary={"Free Certification"} />
                </ListItemButton>
                <ListItemButton sx={{ color: "white" }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        {<UploadFile />}
                    </ListItemIcon>
                    <ListItemText primary={"Quick Learn"} />
                </ListItemButton>
                <ListItemButton sx={{ color: "white" }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        {<Edit />}
                    </ListItemIcon>
                    <ListItemText primary={"Find Expert"} />
                </ListItemButton>
            </List>
            <Divider />
            <List>
                <ListItemButton sx={{ color: "white" }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        {<Edit />}
                    </ListItemIcon>
                    <ListItemText primary={"Suggest"} />
                </ListItemButton>
                <ListItemButton sx={{ color: "white" }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        {<Work />}
                    </ListItemIcon>
                    <ListItemText primary={"Work with us"} />
                </ListItemButton>
                <ListItemButton sx={{ color: "white" }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        {<PermMedia />}
                    </ListItemIcon>
                    <ListItemText primary={"Media"} />
                </ListItemButton>
                <ListItemButton sx={{ color: "white" }}>
                    <ListItemIcon sx={{ color: "white" }}>
                        {<Feedback />}</ListItemIcon>
                    <ListItemText primary={"Contact us"} />
                </ListItemButton>
            </List>
            <Typography
                sx={{
                    backgroundColor: "blue",
                    color: "white",
                    borderRadius: 10,
                    textAlign: "center",
                    padding: 1,
                    margin: 2,
                }}
            >
                Sign In
            </Typography>
        </div>
    );

    return (
        <div>
            <div>
                <Box component="span" sx={{ display: 'block' }}>
                    {/* <AppBar
                        // position="fixed"
                        sx={{
                            ml: { sm: `${drawWidth}px` },
                            backgroundColor: "green",
                        }}
                    >
                        <Toolbar>
                            <IconButton
                                color="inherit"
                                edge="start"
                                onClick={handleToggle}
                                sx={{ mr: 2 }}
                            >
                                <MenuIcon />
                            </IconButton>
                            <Typography variant="h6">
                                Welcome to GeeksforGeeks Write Portal
                            </Typography>
                        </Toolbar>

                    </AppBar> */}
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
