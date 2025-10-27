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
      <Grid size={{xs:12}}>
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
      
      <Grid size={{xs:12}}>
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
            {orgData.logoUrl ? (
              <Avatar 
                src={orgData.logoUrl} 
                alt={orgData.orgName}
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
                {orgData.orgName.charAt(0).toUpperCase()}
              </Avatar>
            )}
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                {orgData.orgName}
              </Typography>
              <Typography variant="body2">
                Code: {orgData.orgCode}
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
                  secondary={orgData.orgType.charAt(0).toUpperCase() + orgData.orgType.slice(1)} 
                />
              </ListItem>
              
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <AlternateEmailIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Domain Email Suffix" 
                  secondary={`@${orgData.domainEmailSuffix}`} 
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
                      {orgData.allowExternalEmails ? (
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
                  secondary={orgData.adminEmail} 
                />
              </ListItem>
              
              {orgData.createdByUserEmail && (
                <ListItem disableGutters>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <EmailIcon color="primary" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Contact Email" 
                    secondary={orgData.createdByUserEmail} 
                  />
                </ListItem>
              )}
              
              <ListItem disableGutters>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <PhoneIcon color="primary" fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Contact Number" 
                  secondary={orgData.contactNumber || "Not provided"} 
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
                  secondary={orgData.orgSubscription.charAt(0).toUpperCase() + orgData.orgSubscription.slice(1)} 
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