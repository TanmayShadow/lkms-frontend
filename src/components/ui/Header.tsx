import { Box, IconButton } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import React from 'react'
import "../css/Header.css"
import logo from "../../assets/logo.svg"

type HeaderProps = {
    handleToggle: any
}

export default function Header({ handleToggle }: HeaderProps) {
    return (
        <div>
            <Box className='header-div' component="div" position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, background: "white" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <IconButton
                        color="inherit"
                        edge="start"
                        onClick={handleToggle}
                        sx={{ mr: 2 }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <img src={logo} width={"38%"} />
                </div>
                {/* Right Section */}
                <IconButton color="inherit" className='bell-icon-button'>
                    <NotificationsOutlinedIcon />
                </IconButton>
            </Box>
        </div>
    )
}
