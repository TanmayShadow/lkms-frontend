// import { Avatar, Box, IconButton, Typography } from '@mui/material'
// import MenuIcon from '@mui/icons-material/Menu'
// import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
// import { Menu as StyledMenu, MenuItem} from '@mui/material';
// import React from 'react'
// import "../css/Header.css"
// import logo from "../../assets/logo.svg"
// import user_profile from "../../assets/user_profile.jpg";
// import { AccountCircle, Logout } from '@mui/icons-material';

// type HeaderProps = {
//     handleToggle: any
// }

// export default function Header({ handleToggle }: HeaderProps) {
//     const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
//   const open = Boolean(anchorEl);
//   const handleClick = (event: React.MouseEvent<HTMLElement>) => {
//     setAnchorEl(event.currentTarget);
//   };
//   const handleClose = () => {
//     setAnchorEl(null);
//   };
//     return (
//         <div>
//             <Box className='header-div' component="div" position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, background: "white" }}>
//                 <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                     <IconButton
//                         color="inherit"
//                         edge="start"
//                         onClick={handleToggle}
//                         sx={{ mr: 2 }}
//                     >
//                         <MenuIcon />
//                     </IconButton>
//                     <div className="logo-div">
//                         <img src={logo} width={"43%"} />
//                         <Typography sx={{ m: -2 }} className="logo-typography">KnowSphere</Typography>
//                     </div>
//                 </div>
//                 <Box sx={{ display: 'inline-flex' }} className="profile-parent-div">
//                     {/* Right Section */}
//                     <IconButton color="inherit" className='bell-icon-button'>
//                         <NotificationsOutlinedIcon />
//                     </IconButton>
//                     <Box>
//                         {/* Profile icon */}
//                         <IconButton color="inherit" className='bell-icon-button' onClick={handleClick}>
//                             <Avatar alt="Remy Sharp" src={user_profile} />
//                         </IconButton>
//                         <StyledMenu
//                             id="demo-customized-menu"
//                             MenuListProps={{
//                                 'aria-labelledby': 'demo-customized-button',
//                             }}
//                             anchorEl={anchorEl}
//                             open={open}
//                             onClose={handleClose}
//                         >
//                             <MenuItem onClick={handleClose} disableRipple>
//                                 <AccountCircle />
//                                 Profile
//                             </MenuItem>
//                             <MenuItem onClick={handleClose} disableRipple style={{color:"red"}}>
//                                 <Logout/>
//                                 Logout
//                             </MenuItem>
//                         </StyledMenu>
//                     </Box>
//                 </Box>
//             </Box>
//         </div>
//     )
// }


import React, { useState } from 'react'
import { 
  Avatar, 
  Box, 
  IconButton, 
  Typography, 
  useTheme, 
  useMediaQuery,
  Menu,
  MenuItem,
  Button
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import { AccountCircle, Logout } from '@mui/icons-material';

// Import assets (adjust paths as needed)
import logo from "../../assets/logo.svg"
import user_profile from "../../assets/user_profile.jpg";
import Logo from "./Logo";
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';

type HeaderProps = {
    handleToggle: () => void
}

const Header: React.FC<HeaderProps> = ({ handleToggle }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const [cookie,setCookie,removeCookie] = useCookies(["token"]);
    const navigate = useNavigate();

    const handleLogout = () => {
        removeCookie("token", { path: "/" });
        navigate("/login");
    }

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <Box 
            component="header" 
            sx={{ 
                position: 'fixed', 
                top: 0, 
                left: 0, 
                right: 0, 
                zIndex: theme => theme.zIndex.drawer + 1,
                backgroundColor: 'hsl(204,92.04%,39.41%)',
                boxShadow: '0px 1px 3px 0px #b9bcbfeb',
                py: 1,
                px: { xs: 1, sm: 2, md: 3 }
            }}
        >
            <Box 
                sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    width: '100%'
                }}
            >
                {/* Left Section - Menu and Logo */}
                <Box 
                    sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: { xs: 1, sm: 2 }
                    }}
                >
                    <IconButton
                        color="inherit"
                        edge="start"
                        onClick={handleToggle}
                        sx={{ 
                            color: 'white',
                            mr: { xs: 1, sm: 2 }
                        }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Logo />

                    {/* <Box 
                        sx={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: { xs: 1, sm: 2 }
                        }}
                    >
                        <img 
                            src={logo} 
                            alt="KnowSphere Logo" 
                            style={{ 
                                width: isMobile ? '30px' : '43px', 
                                height: 'auto' 
                            }} 
                        />
                        {!isMobile && (
                            <Typography 
                                variant="h6" 
                                sx={{ 
                                    color: 'white', 
                                    fontWeight: 600,
                                    ml: { sm: -2, md: 0 }
                                }}
                            >
                                KnowSphere
                            </Typography>
                        )}
                    </Box> */}
                </Box>

                {/* Right Section - Notifications and Profile */}
                <Box 
                    sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: { xs: 1, sm: 2 }
                    }}
                >
                    <IconButton 
                        color="inherit" 
                        sx={{ color: 'white' }}
                    >
                        <NotificationsOutlinedIcon />
                    </IconButton>

                    <Button 
                        variant="outlined" 
                        color="inherit" 
                        size={isMobile ? "small" : "medium"} 
                        onClick={() => handleLogout()}
                        sx={{ 
                            textTransform: 'none', 
                            fontSize: { xs: '0.75rem', sm: '0.875rem' }, 
                            px: { xs: 1.5, sm: 3 }, 
                            color: 'white',
                            backgroundColor: '#ff5858',
                            border:"none"
                        }}
                    >
                        Logout
                    </Button>

                    {/* <IconButton 
                        color="inherit" 
                        onClick={handleClick}
                        sx={{ p: 0 }}
                    >
                        <Avatar 
                            alt="User Profile" 
                            src={user_profile} 
                            sx={{ 
                                width: { xs: 32, sm: 40 }, 
                                height: { xs: 32, sm: 40 } 
                            }} 
                        />
                    </IconButton> */}

                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        transformOrigin={{ 
                            horizontal: 'right', 
                            vertical: 'top' 
                        }}
                        anchorOrigin={{ 
                            horizontal: 'right', 
                            vertical: 'bottom' 
                        }}
                    >
                        {/* <MenuItem onClick={handleClose}>
                            <AccountCircle sx={{ mr: 1 }} />
                            Profile
                        </MenuItem>
                        <MenuItem 
                            onClick={handleClose} 
                            sx={{ color: 'error.main' }}
                        >
                            <Logout sx={{ mr: 1 }} />
                            Logout
                        </MenuItem> */}
                    </Menu>
                </Box>
            </Box>
        </Box>
    )
}

export default Header;