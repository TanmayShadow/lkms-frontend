import React, { useState } from 'react';
import {
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Box,
  Card,
  CardContent,
  Alert
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';

const Settings: React.FC = () => {
  const [settings, setSettings] = useState({
    organizationName: 'ABC School',
    adminEmail: 'admin@school.edu',
    contactNumber: '555-123-4567',
    enableNotifications: true,
    emailNotifications: true,
    autoCreateAccounts: true,
    requireApproval: false,
    defaultPassword: 'School@2023',
    maxFileSize: 5,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSaveSettings = () => {
    // Here you would normally save the settings to your backend
    console.log('Settings saved:', settings);
    // Show a success message or notification
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>
        System Settings
      </Typography>
      
      <Grid container spacing={3}>
        <Grid size={{xs:12, md:8}}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Organization Details
            </Typography>
            <Grid container spacing={3}>
              <Grid size={{ xs:12}}>
                <TextField
                  fullWidth
                  label="Organization Name"
                  name="organizationName"
                  value={settings.organizationName}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  label="Admin Email"
                  name="adminEmail"
                  value={settings.adminEmail}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  label="Contact Number"
                  name="contactNumber"
                  value={settings.contactNumber}
                  onChange={handleInputChange}
                />
              </Grid>
            </Grid>
          </Paper>
          
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Account Settings
            </Typography>
            <Grid container spacing={3}>
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  label="Default Password"
                  name="defaultPassword"
                  value={settings.defaultPassword}
                  onChange={handleInputChange}
                  type="password"
                />
              </Grid>
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  label="Max File Size (MB)"
                  name="maxFileSize"
                  value={settings.maxFileSize}
                  onChange={handleInputChange}
                  type="number"
                />
              </Grid>
              <Grid size={{ xs:12}}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.autoCreateAccounts}
                      onChange={handleInputChange}
                      name="autoCreateAccounts"
                      color="primary"
                    />
                  }
                  label="Automatically create accounts from uploaded files"
                />
              </Grid>
              <Grid size={{ xs:12}}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.requireApproval}
                      onChange={handleInputChange}
                      name="requireApproval"
                      color="primary"
                    />
                  }
                  label="Require admin approval before account activation"
                />
              </Grid>
            </Grid>
          </Paper>
          
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Notification Settings
            </Typography>
            <Grid container spacing={3}>
              <Grid size={{ xs:12}}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.enableNotifications}
                      onChange={handleInputChange}
                      name="enableNotifications"
                      color="primary"
                    />
                  }
                  label="Enable system notifications"
                />
              </Grid>
              <Grid size={{ xs:12}}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.emailNotifications}
                      onChange={handleInputChange}
                      name="emailNotifications"
                      color="primary"
                    />
                  }
                  label="Send email notifications to new users"
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
        
        <Grid size={{xs:12, md:4}}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                API Configuration
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Configure API endpoints for user management.
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2">
                  Student API Endpoint
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  /api/students
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2">
                  Teacher API Endpoint
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  /api/teachers
                </Typography>
              </Box>
              <Alert severity="info" sx={{ mt: 2 }}>
                API endpoints require authentication.
              </Alert>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                System Information
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2">
                  Version
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  1.0.0
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2">
                  Last Updated
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  April 17, 2025
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2">
                  Storage Usage
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  45 MB / 1 GB
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<SaveIcon />}
          onClick={handleSaveSettings}
          size="large"
        >
          Save Settings
        </Button>
      </Box>
    </>
  );
};

export default Settings;