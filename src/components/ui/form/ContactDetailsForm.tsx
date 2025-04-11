// components/ContactDetailsForm.tsx
import React from 'react';
import {
  Grid,
  TextField,
  Typography,
  Box,
  Divider,
  InputAdornment,
  Tooltip,
  IconButton,
  FormControlLabel,
  Switch,
  Paper,
} from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import { Organization } from '../../../types/organization';

interface ContactDetailsFormProps {
  orgData: Organization;
  onChange: (field: keyof Organization, value: any) => void;
}

const ContactDetailsForm: React.FC<ContactDetailsFormProps> = ({ orgData, onChange }) => {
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
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Contact Information</Typography>
        </Box>
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          required
          fullWidth
          label="Contact Number"
          value={orgData.contact_number}
          onChange={(e) => onChange('contact_number', e.target.value)}
          placeholder="e.g., +1 (123) 456-7890"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PhoneIcon color="action" fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Grid>
      
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="email"
          label="Contact Email (if different from admin email)"
          value={orgData.created_by_user_email}
          onChange={(e) => onChange('created_by_user_email', e.target.value)}
          placeholder="e.g., contact@company.com"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon color="action" fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Grid>

      <Grid item xs={12}>
        <TextField
          required
          fullWidth
          multiline
          rows={3}
          label="Organization Address"
          value={orgData.address}
          onChange={(e) => onChange('address', e.target.value)}
          placeholder="e.g., 123 Business Ave, Suite 456, City, State/Province, Postal Code, Country"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start" sx={{ alignSelf: 'flex-start', pt: 1.5 }}>
                <LocationOnIcon color="action" fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Grid>
      
      <Grid item xs={12}>
        <Divider sx={{ my: 2 }} />
      </Grid>
      
      <Grid item xs={12}>
        <Paper 
          elevation={0} 
          sx={{ 
            p: 3, 
            backgroundColor: '#f9f9f9', 
            borderRadius: 2,
            border: '1px solid #eaeaea'
          }}
        >
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 500 }}>
            Email Configuration
          </Typography>
          
          <FormControlLabel
            control={
              <Switch
                checked={orgData.allow_external_emails}
                onChange={(e) => onChange('allow_external_emails', e.target.checked)}
                color="primary"
              />
            }
            label="Allow external emails to join your organization"
          />
          
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="textSecondary">
              By default, only users with your domain email suffix (@{orgData.domain_email_suffix}) can join your organization. 
              Enable this option to allow external email addresses to be invited.
            </Typography>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default ContactDetailsForm;