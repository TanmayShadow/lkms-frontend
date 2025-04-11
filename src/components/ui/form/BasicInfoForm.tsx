// components/BasicInfoForm.tsx
import React from 'react';
import {
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Box,
  Button,
  Avatar,
  InputAdornment,
  Tooltip,
  IconButton,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { Organization, orgTypeOptions } from '../../../types/organization';

interface BasicInfoFormProps {
  orgData: Organization;
  onChange: (field: keyof Organization, value: any) => void;
  logoFile: File | null;
  setLogoFile: (file: File | null) => void;
}

const BasicInfoForm: React.FC<BasicInfoFormProps> = ({ 
  orgData, 
  onChange,
  logoFile,
  setLogoFile
}) => {
  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setLogoFile(file);
      
      // Create a temporary URL for preview
      const reader = new FileReader();
      reader.onload = (e) => {
        onChange('logo_url', e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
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
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Basic Organization Information</Typography>
        </Box>
      </Grid>

      <Grid item xs={12}>
        <TextField
          required
          fullWidth
          label="Organization Name"
          value={orgData.org_name}
          onChange={(e) => onChange('org_name', e.target.value)}
          placeholder="e.g., Acme Corporation"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Tooltip title="Official legal name of your organization">
                  <IconButton edge="end">
                    <HelpOutlineIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </InputAdornment>
            ),
          }}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          required
          fullWidth
          label="Organization Code"
          value={orgData.org_code}
          onChange={(e) => onChange('org_code', e.target.value)}
          placeholder="e.g., ACME"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Tooltip title="Short code or abbreviation for your organization (used for URLs and references)">
                  <IconButton edge="end">
                    <HelpOutlineIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </InputAdornment>
            ),
          }}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <FormControl fullWidth required>
          <InputLabel>Organization Type</InputLabel>
          <Select
            value={orgData.org_type}
            label="Organization Type"
            onChange={(e) => onChange('org_type', e.target.value)}
          >
            {orgTypeOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Domain Email Suffix"
          value={orgData.domain_email_suffix}
          onChange={(e) => onChange('domain_email_suffix', e.target.value)}
          placeholder="e.g., company.com"
          helperText="Users with this email domain can join your organization automatically. Leave empty if you don’t have a custom email domain."
          InputProps={{
            startAdornment: <InputAdornment position="start">@</InputAdornment>,
          }}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          required
          fullWidth
          type="email"
          label="Admin Email"
          value={orgData.admin_email}
          onChange={(e) => onChange('admin_email', e.target.value)}
          placeholder="e.g., admin@company.com"
          helperText="Email for verification and admin access"
        />
      </Grid>

      <Grid item xs={12}>
        <Box sx={{ 
          mt: 2, 
          p: 3, 
          borderRadius: 2, 
          backgroundColor: '#f9f9f9',
          border: '1px dashed #ccc' 
        }}>
          <Typography variant="subtitle1" gutterBottom fontWeight={500}>
            Organization Logo
          </Typography>
          
          <Box sx={{ 
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            gap: 3
          }}>
            <Box sx={{ 
              width: { xs: '100%', sm: 150 }, 
              height: 150, 
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'white',
              border: '1px solid #e0e0e0',
            }}>
              {orgData.logo_url ? (
                <Avatar
                  src={orgData.logo_url}
                  alt="Organization Logo"
                  variant="rounded"
                  sx={{ width: '90%', height: '90%' }}
                />
              ) : (
                <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>
                  <CloudUploadIcon sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="caption" display="block">
                    No logo uploaded
                  </Typography>
                </Box>
              )}
            </Box>
            
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" color="textSecondary" paragraph>
                Upload your organization logo. This will be displayed on your organization's profile and in various places across the platform.
              </Typography>
              
              <Typography variant="caption" color="textSecondary" display="block" gutterBottom>
                Recommended size: 512x512px, Max 2MB, Formats: PNG, JPG
              </Typography>
              
              <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                <Button
                  component="label"
                  variant="contained"
                  startIcon={<CloudUploadIcon />}
                  sx={{ 
                    background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                    boxShadow: '0 3px 5px 2px rgba(102, 126, 234, .3)',
                  }}
                >
                  Upload Logo
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleLogoChange}
                  />
                </Button>
                
                {orgData.logo_url && (
                  <Button 
                    variant="outlined"
                    color="error"
                    onClick={() => {
                      setLogoFile(null);
                      onChange('logo_url', '');
                    }}
                  >
                    Remove
                  </Button>
                )}
              </Box>
              
              {logoFile && (
                <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mt: 1 }}>
                  Selected file: {logoFile.name}
                </Typography>
              )}
            </Box>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default BasicInfoForm;