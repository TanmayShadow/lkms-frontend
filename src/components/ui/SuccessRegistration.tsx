// components/SuccessRegistration.tsx
import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Divider,
  Alert,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import EmailIcon from '@mui/icons-material/Email';
import { Organization } from '../../types/organization.types';

interface SuccessRegistrationProps {
  orgData: Organization;
}

const SuccessRegistration: React.FC<SuccessRegistrationProps> = ({ orgData }) => {
  return (
    <Box sx={{ textAlign: 'center', py: 3 }}>
      <CheckCircleOutlineIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
      
      <Typography variant="h4" gutterBottom>
        Registration Successful!
      </Typography>
      
      <Typography variant="body1" sx={{ mb: 4 }}>
        Your organization has been registered successfully.
      </Typography>
      
      <Alert severity="info" sx={{ mb: 4, textAlign: 'left' }}>
        <Typography variant="body2">
          <strong>Next steps:</strong> We've sent a verification email to <strong>{orgData.admin_email}</strong>.
          Please check your inbox and click the verification link to complete the setup process.
        </Typography>
      </Alert>
      
      <Paper elevation={1} sx={{ p: 3, mb: 4, textAlign: 'left' }}>
        <Typography variant="subtitle1" gutterBottom>
          Organization Details
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body2" color="textSecondary">Organization ID:</Typography>
          <Typography variant="body2">{orgData.org_id}</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body2" color="textSecondary">Organization Name:</Typography>
          <Typography variant="body2">{orgData.org_name}</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body2" color="textSecondary">Plan:</Typography>
          <Typography variant="body2">{orgData.org_subscription === 'premium' ? 'Premium' : 'Free'}</Typography>
        </Box>
        
        <Divider sx={{ my: 2 }} />
        
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <EmailIcon sx={{ mr: 1, fontSize: 18, color: 'primary.main' }} />
          <Typography variant="body2" color="primary">
            Verification email sent to {orgData.admin_email}
          </Typography>
        </Box>
      </Paper>
      
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Button variant="outlined">
          Return to Home
        </Button>
        <Button variant="contained" color="primary">
          Go to Dashboard
        </Button>
      </Box>
    </Box>
  );
};

export default SuccessRegistration;