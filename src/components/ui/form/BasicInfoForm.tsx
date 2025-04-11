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
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Organization, orgTypeOptions } from '../../../types/organization.types';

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
        <Typography variant="h6">Basic Organization Information</Typography>
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          required
          fullWidth
          label="Organization ID"
          value={orgData.org_id}
          onChange={(e) => onChange('org_id', e.target.value)}
          helperText="Unique identifier for your organization"
        />
      </Grid>

      <Grid item xs={12} md={8}>
        <TextField
          required
          fullWidth
          label="Organization Name"
          value={orgData.org_name}
          onChange={(e) => onChange('org_name', e.target.value)}
          helperText="Official name of your organization"
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          required
          fullWidth
          label="Organization Code"
          value={orgData.org_code}
          onChange={(e) => onChange('org_code', e.target.value)}
          helperText="Short code or abbreviation for your organization"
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
          required
          fullWidth
          label="Domain Email Suffix"
          value={orgData.domain_email_suffix}
          onChange={(e) => onChange('domain_email_suffix', e.target.value)}
          helperText="e.g., pccoe.ac.in, company.com"
          placeholder="yourdomain.com"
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
          helperText="Primary admin email for verification"
        />
      </Grid>

      <Grid item xs={12}>
        <Typography variant="subtitle1" gutterBottom>
          Organization Logo
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            p: 2,
            border: '1px dashed #ccc',
            borderRadius: 1,
          }}
        >
          {orgData.logo_url ? (
            <Box sx={{ mb: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar
                src={orgData.logo_url}
                alt="Organization Logo"
                sx={{ width: 100, height: 100, mb: 2 }}
              />
              <Typography variant="body2" color="textSecondary">
                {logoFile?.name}
              </Typography>
              <Button 
                size="small" 
                onClick={() => {
                  setLogoFile(null);
                  onChange('logo_url', '');
                }}
                sx={{ mt: 1 }}
              >
                Remove
              </Button>
            </Box>
          ) : (
            <Box sx={{ textAlign: 'center' }}>
              <CloudUploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Drag and drop or click to upload your organization logo
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Recommended size: 512x512px, Max 2MB
              </Typography>
            </Box>
          )}
          
          <Button
            component="label"
            variant="outlined"
            sx={{ mt: 2 }}
          >
            Upload Logo
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleLogoChange}
            />
          </Button>
        </Box>
      </Grid>
    </Grid>
  );
};

export default BasicInfoForm;