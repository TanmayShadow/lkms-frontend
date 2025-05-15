import React from 'react';
import { Avatar, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import logo from "../../assets/logo.svg";
import kshitij from "../../assets/kshitij-removebg-preview.png"; // Ensure the correct path

const Logo = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    return (
        <Box 
            sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 2,
                height: '100%', // Take full height of header
                py: 1 // Add vertical padding
            }}
        >
            <Avatar
  alt="Kshitij"
  src={kshitij}
  sx={{ width: 50, height: 50, backgroundColor:'white', padding:'1px' }}
/>
            {/* <Box 
                component="img"
                src={kshitij}   
                alt="Kshitij"
                sx={{
                    width: isMobile ? 50 : isTablet ? 65 : 80,
                    height: 'auto',
                    maxHeight: 50, // Prevent logo from growing too tall
                    objectFit: 'contain',
                    backgroundColor: 'transparent', // Force transparent background
                    p: 0, // Remove padding
                    m: 0 // Remove margin
                }}
            /> */}
            <Typography 
                variant="h5" 
                sx={{ 
                    color: 'white', 
                    fontWeight: 700, 
                    fontSize: isMobile ? '1.2rem' : isTablet ? '1.5rem' : '1.8rem'
                }}
            >
                Kshitij
            </Typography>
        </Box>
    );
};

export default Logo;
