// components/FailureRegistration.tsx
import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Alert,
  AlertTitle,
} from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RefreshIcon from '@mui/icons-material/Refresh';
import SupportIcon from '@mui/icons-material/Support';

interface FailureRegistrationProps {
  errorMessage: string;
  onRetry: () => void;
}

const FailureRegistration: React.FC<FailureRegistrationProps> = ({ errorMessage, onRetry }) => {
  return (
    <Box sx={{ textAlign: 'center', py: 3 }}>
      <Box sx={{ 
        width: 80,
        height: 80,
        borderRadius: '50%',
        backgroundColor: 'rgba(211, 47, 47, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto',
        mb: 3
      }}>
        <ErrorOutlineIcon sx={{ fontSize: 48, color: 'error.main' }} />
      </Box>
      
      <Typography variant="h4" gutterBottom color="error.main">
        Registration Failed
      </Typography>
      
      <Typography variant="body1" sx={{ mb: 4, maxWidth: '80%', mx: 'auto' }}>
        We couldn't complete your organization registration at this time.
      </Typography>
      
      <Alert severity="error" sx={{ mb: 4, textAlign: 'left' }}>
        <AlertTitle>Error Details</AlertTitle>
        <Typography variant="body2">
          {errorMessage || "An unexpected error occurred. Please try again later."}
        </Typography>
      </Alert>
      
      <Paper elevation={1} sx={{ p: 3, mb: 4, textAlign: 'left', backgroundColor: '#f9f9f9' }}>
        <Typography variant="subtitle1" fontWeight={500} gutterBottom>
          What to do next?
        </Typography>
        
        <Box component="ul" sx={{ pl: 2 }}>
          <Box component="li" sx={{ mb: 1 }}>
            <Typography variant="body2">
              Check your internet connection and try again.
            </Typography>
          </Box>
          <Box component="li" sx={{ mb: 1 }}>
            <Typography variant="body2">
              Ensure all required fields are filled correctly.
            </Typography>
          </Box>
          <Box component="li">
            <Typography variant="body2">
              If the problem persists, contact our support team for assistance.
            </Typography>
          </Box>
        </Box>
      </Paper>
      
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Button 
          variant="contained"

          color="primary"
          startIcon={<RefreshIcon />}
          onClick={onRetry}
          sx={{ 
            background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
            boxShadow: '0 3px 5px 2px rgba(102, 126, 234, .3)',
          }}
        >
          Try Again
        </Button>
        <Button variant="outlined" startIcon={<SupportIcon />}>
          Contact Support
        </Button>
      </Box>
    </Box>
  );
};

export default FailureRegistration;