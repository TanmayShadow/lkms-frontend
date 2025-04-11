// components/ReviewForm.tsx
import React from 'react';
import {
  Grid,
  Typography,
  Box,
  Paper,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Alert,
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkIcon from '@mui/icons-material/Work';
import PaymentIcon from '@mui/icons-material/Payment';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { Organization } from '../../../types/organization';

interface ReviewFormProps {
  orgData: Organization;
  logoFile: File | null;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ orgData, logoFile }) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          mb: 2, 
          pb: 2, 
          borderBottom: '1px solid #f0f0f0' 
        }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Review Your Information</Typography>
        </Box>
        
        <Alert severity="info" sx={{ mb: 3 }}>
          Please review all information before submitting. You can go back to make changes if needed.
        </Alert>
      </Grid>
      
      <Grid item xs={12}>
        <Paper 
          elevation={3} 
          sx={{ 
            p: 0, 
            mb: 3, 
            overflow: 'hidden',
            borderRadius: 2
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
                sx={{ width: 60, height: 60 }}
              />
            ) : (
              <Avatar 
                variant="rounded"
                sx={{ 
                  width: 60, 
                  height: 60,
                  bgcolor: 'rgba(255, 255, 255, 0.2)'
                }}
              >
                {orgData.org_name.charAt(0).toUpperCase()}
              </Avatar>
            )}
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                {orgData.org_name}
              </Typography>
              <Typography variant="body2">
                Code: {orgData.org_code}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ p: 3 }}>
            <Typography variant="subtitle1" gutterBottom fontWeight={500}>
              Basic Information
            </Typography>
            
            <List disablePadding dense>
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <BusinessIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Organization Type" 
                  secondary={orgData.org_type.charAt(0).toUpperCase() + orgData.org_type.slice(1)} 
                />
              </ListItem>
              
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <AlternateEmailIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Domain Email Suffix" 
                  secondary={`@${orgData.domain_email_suffix}`} 
                />
              </ListItem>
              
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <WorkIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Allow External Emails" 
                  secondary={
                    <>
                      {orgData.allow_external_emails ? (
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <CheckCircleIcon color="success" fontSize="small" sx={{ mr: 0.5 }} />
                          Enabled
                        </Box>
                      ) : (
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <CancelIcon color="error" fontSize="small" sx={{ mr: 0.5 }} />
                          Disabled
                        </Box>
                      )}
                    </>
                  } 
                />
              </ListItem>
            </List>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant="subtitle1" gutterBottom fontWeight={500}>
              Contact Information
            </Typography>
            
            <List disablePadding dense>
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <EmailIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Admin Email" 
                  secondary={orgData.admin_email} 
                />
              </ListItem>
              
              {orgData.created_by_user_email && (
                <ListItem disableGutters>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <EmailIcon color="primary" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Contact Email" 
                    secondary={orgData.created_by_user_email} 
                  />
                </ListItem>
              )}
              
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <PhoneIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Contact Number" 
                  secondary={orgData.contact_number || "Not provided"} 
                />
              </ListItem>
              
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <LocationOnIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Address" 
                  secondary={orgData.address || "Not provided"} 
                  secondaryTypographyProps={{ 
                    style: { whiteSpace: 'pre-wrap' } 
                  }}
                />
              </ListItem>
            </List>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant="subtitle1" gutterBottom fontWeight={500}>
              Subscription Details
            </Typography>
            
            <List disablePadding dense>
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <PaymentIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Subscription Plan" 
                  secondary={orgData.org_subscription.charAt(0).toUpperCase() + orgData.org_subscription.slice(1)} 
                />
              </ListItem>
              
              {/* <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <CalendarTodayIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Plan Expiry" 
                  secondary={formatDate(orgData.org_plan_expiry)} 
                />
              </ListItem>
               */}
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <VerifiedUserIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Verification Status" 
                  secondary="Pending verification" 
                />
              </ListItem>
            </List>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default ReviewForm;