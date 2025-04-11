// components/ReviewForm.tsx
import React from 'react';
import {
  Grid,
  Typography,
  Paper,
  Divider,
  Box,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { format } from 'date-fns';
import { Organization, orgTypeOptions } from '../../../types/organization.types';

interface ReviewFormProps {
  orgData: Organization;
  logoFile: File | null;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ orgData, logoFile }) => {
  const formatDate = (date: Date) => {
    return format(date, 'MMM dd, yyyy');
  };

  const getOrgTypeName = (value: string) => {
    const option = orgTypeOptions.find(opt => opt.value === value);
    return option ? option.label : value;
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Review Organization Information
        </Typography>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          Please review all details before submitting
        </Typography>
      </Grid>

      <Grid item xs={12}>
        <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            {orgData.logo_url && (
              <Avatar
                src={orgData.logo_url}
                alt={orgData.org_name}
                sx={{ width: 64, height: 64, mr: 2 }}
              />
            )}
            <Box>
              <Typography variant="h5">{orgData.org_name}</Typography>
              <Typography variant="body2" color="textSecondary">
                ID: {orgData.org_id} • Code: {orgData.org_code}
              </Typography>
              <Box sx={{ mt: 1 }}>
                <Chip 
                  size="small" 
                  label={getOrgTypeName(orgData.org_type)}
                  sx={{ mr: 1 }}
                />
                <Chip 
                  size="small"
                  color={orgData.org_subscription === 'premium' ? 'primary' : 'default'}
                  label={orgData.org_subscription === 'premium' ? 'Premium Plan' : 'Free Plan'}
                />
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" gutterBottom>Contact Information</Typography>
              
              <List dense disablePadding>
                <ListItem disableGutters>
                  <ListItemText 
                    primary="Domain Email Suffix" 
                    secondary={orgData.domain_email_suffix || 'Not provided'} 
                  />
                </ListItem>
                <ListItem disableGutters>
                  <ListItemText 
                    primary="Admin Email" 
                    secondary={orgData.admin_email} 
                  />
                </ListItem>
                <ListItem disableGutters>
                  <ListItemText 
                    primary="Contact Number" 
                    secondary={orgData.contact_number || 'Not provided'} 
                  />
                </ListItem>
                <ListItem disableGutters>
                  <ListItemText 
                    primary="Created By" 
                    secondary={orgData.created_by_user_email} 
                  />
                </ListItem>
              </List>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" gutterBottom>Additional Details</Typography>
              
              <List dense disablePadding>
                <ListItem disableGutters>
                  <ListItemText 
                    primary="Organization Status" 
                    secondary={
                      <Chip 
                        size="small" 
                        label={orgData.org_status.toUpperCase()}
                        color={orgData.org_status === 'active' ? 'success' : 'warning'}
                      />
                    } 
                  />
                </ListItem>
                <ListItem disableGutters>
                  <ListItemText 
                    primary="External Emails" 
                    secondary={orgData.allow_external_emails ? 'Allowed' : 'Not allowed'} 
                  />
                </ListItem>
                <ListItem disableGutters>
                  <ListItemText 
                    primary="Plan Expires On" 
                    secondary={formatDate(orgData.org_plan_expiry)} 
                  />
                </ListItem>
                <ListItem disableGutters>
                  <ListItemText 
                    primary="Logo" 
                    secondary={logoFile ? logoFile.name : 'No logo uploaded'} 
                  />
                </ListItem>
              </List>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>Address</Typography>
              <Typography variant="body2">
                {orgData.address || 'No address provided'}
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default ReviewForm;