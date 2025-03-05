import React from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import logo from "../../assets/logo.svg"; // Ensure the correct path

const Logo = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    return (
        <Box 
            sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 2 
            }}
        >
            <Box 
                component="img"
                src={logo}
                alt="KnowSphere Logo"
                sx={{
                    width: isMobile ? 50 : isTablet ? 65 : 80,  // Adjust logo size
                    height: 'auto',
                }}
            />
            <Typography 
                variant="h5" 
                sx={{ 
                    color: 'white', 
                    fontWeight: 700, 
                    fontSize: isMobile ? '1.2rem' : isTablet ? '1.5rem' : '1.8rem'
                }}
            >
                KnowSphere
            </Typography>
        </Box>
    );
};

export default Logo;
