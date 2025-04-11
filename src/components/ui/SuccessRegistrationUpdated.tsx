// components/SuccessRegistration.tsx
import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Divider,
  Alert,
  Avatar,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmailIcon from '@mui/icons-material/Email';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HomeIcon from '@mui/icons-material/Home';
import { Organization } from '../../types/organization';

interface SuccessRegistrationProps {
  orgData: Organization;
}

const SuccessRegistration: React.FC<SuccessRegistrationProps> = ({ orgData }) => {
  return (
    <Box sx={{ textAlign: 'center', py: 3 }}>
      <Box sx={{ 
        width: 100,
        height: 100,
        borderRadius: '50%',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto',
        mb: 3
      }}>
        <CheckCircleIcon sx={{ fontSize: 60, color: 'success.main' }} />
      </Box>
      
      <Typography variant="h4" gutterBottom sx={{ 
        fontWeight: 700,
        background: 'linear-gradient(45deg, #43a047 30%, #2e7d32 90%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Registration Successful!
      </Typography>
      
      <Typography variant="body1" sx={{ mb: 4 }}>
        Your organization "{orgData.org_name}" has been registered successfully.
      </Typography>
      
      <Alert 
        severity="info" 
        sx={{ 
          mb: 4, 
          textAlign: 'left',
          '& .MuiAlert-icon': {
            fontSize: '2rem',
            alignItems: 'center'
          }
        }}
        icon={<EmailIcon fontSize="inherit" />}
      >
        <Typography variant="body2">
          <strong>Next steps:</strong> We've sent a verification email to <strong>{orgData.admin_email}</strong>.
          Please check your inbox and click the verification link to complete the setup process.
        </Typography>
      </Alert>
      
      <Paper 
        elevation={3} 
        sx={{ 
          p: 0,
          mb: 4, 
          textAlign: 'left',
          overflow: 'hidden',
          borderRadius: 3,
          boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
        }}
      >
        <Box sx={{ 
          p: 2, 
          bgcolor: 'primary.main',
          backgroundImage: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: 2
        }}>
          {orgData.logo_url ? (
            <Avatar 
              src={orgData.logo_url} 
              alt={orgData.org_name}
              variant="rounded"
              sx={{ width: 40, height: 40 }}
            />
          ) : (
            <Avatar
              variant="rounded" 
              sx={{ 
                width: 40, 
                height: 40,
                bgcolor: 'rgba(255, 255, 255, 0.2)'
              }}>
              {orgData.org_name.charAt(0).toUpperCase()}
            </Avatar>
          )}
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {orgData.org_name}
          </Typography>
        </Box>
        
        <Box sx={{ p: 3 }}>
          <Typography variant="subtitle1" fontWeight={500} gutterBottom>
            Organization Details
          </Typography>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="textSecondary">Organization Code:</Typography>
            <Typography variant="body2" fontWeight={500}>{orgData.org_code}</Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="textSecondary">Domain:</Typography>
            <Typography variant="body2" fontWeight={500}>@{orgData.domain_email_suffix}</Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="textSecondary">Plan:</Typography>
            <Typography variant="body2" fontWeight={500} sx={{ 
              color: orgData.org_subscription === 'premium' ? 'primary.main' : 'inherit' 
            }}>
              {orgData.org_subscription === 'premium' ? 'Premium' : 'Free'}
            </Typography>
          </Box>
          
          <Divider sx={{ my: 2 }} />
          
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmailIcon sx={{ mr: 1, fontSize: 16, color: 'primary.main' }} />
            <Typography variant="body2" color="primary">
              Verification email sent to {orgData.admin_email}
            </Typography>
          </Box>
        </Box>
      </Paper>
      
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Button 
          variant="outlined"
          startIcon={<HomeIcon />}
          sx={{ borderRadius: 2, px: 3 }}
        >
          Return to Home
        </Button>
        <Button 
          variant="contained" 
          color="primary"
          startIcon={<DashboardIcon />}
          sx={{ 
            borderRadius: 2, 
            px: 3,
            background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
            boxShadow: '0 3px 5px 2px rgba(102, 126, 234, .3)',
          }}
        >
          Go to Dashboard
        </Button>
      </Box>
    </Box>
  );
};

export default SuccessRegistration;