// components/SubscriptionForm.tsx
import React from 'react';
import {
  Grid,
  Typography,
  RadioGroup,
  Radio,
  FormControlLabel,
  Paper,
  Box,
  Divider,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { Organization } from '../../../types/organization.types';

interface SubscriptionFormProps {
  orgData: Organization;
  onChange: (field: keyof Organization, value: any) => void;
}

const SubscriptionForm: React.FC<SubscriptionFormProps> = ({ orgData, onChange }) => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6">Subscription Details</Typography>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          Choose the subscription plan that best suits your organization's needs
        </Typography>
      </Grid>

      <Grid item xs={12}>
        <RadioGroup
          value={orgData.org_subscription}
          onChange={(e) => onChange('org_subscription', e.target.value)}
          sx={{ width: '100%' }}
        >
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper 
                elevation={orgData.org_subscription === 'free' ? 3 : 1}
                sx={{ 
                  p: 3, 
                  borderRadius: 2,
                  border: orgData.org_subscription === 'free' ? '2px solid #3f51b5' : 'none'
                }}
              >
                <FormControlLabel
                  value="free"
                  control={<Radio />}
                  label={
                    <Box>
                      <Typography variant="h6">Free Plan</Typography>
                      <Typography variant="h5" sx={{ mt: 1, mb: 2 }}>$0 <Typography component="span" variant="body2" color="textSecondary">/month</Typography></Typography>

                      <Divider sx={{ my: 2 }} />

                      <List dense disablePadding>
                        <ListItem disableGutters>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            <CheckCircleOutlineIcon color="primary" />
                          </ListItemIcon>
                          <ListItemText primary="Up to 100 members" />
                        </ListItem>
                        <ListItem disableGutters>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            <CheckCircleOutlineIcon color="primary" />
                          </ListItemIcon>
                          <ListItemText primary="Basic analytics" />
                        </ListItem>
                        <ListItem disableGutters>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            <CheckCircleOutlineIcon color="primary" />
                          </ListItemIcon>
                          <ListItemText primary="Standard support" />
                        </ListItem>
                      </List>
                    </Box>
                  }
                  sx={{ alignItems: 'flex-start', margin: 0 }}
                  labelPlacement="end"
                />
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper 
                elevation={orgData.org_subscription === 'premium' ? 3 : 1} 
                sx={{ 
                  p: 3, 
                  borderRadius: 2,
                  border: orgData.org_subscription === 'premium' ? '2px solid #3f51b5' : 'none'
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <FormControlLabel
                    value="premium"
                    control={<Radio />}
                    label={
                      <Box>
                        <Typography variant="h6">Premium Plan</Typography>
                        <Typography variant="h5" sx={{ mt: 1, mb: 2 }}>$49 <Typography component="span" variant="body2" color="textSecondary">/month</Typography></Typography>
                      </Box>
                    }
                    sx={{ alignItems: 'flex-start', margin: 0 }}
                    labelPlacement="end"
                  />
                  <Chip label="RECOMMENDED" color="primary" size="small" />
                </Box>

                <Divider sx={{ my: 2 }} />

                <List dense disablePadding>
                  <ListItem disableGutters>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <CheckCircleOutlineIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Unlimited members" />
                  </ListItem>
                  <ListItem disableGutters>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <CheckCircleOutlineIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Advanced analytics" />
                  </ListItem>
                  <ListItem disableGutters>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <CheckCircleOutlineIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Priority support" />
                  </ListItem>
                  <ListItem disableGutters>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <CheckCircleOutlineIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Custom branding" />
                  </ListItem>
                  <ListItem disableGutters>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <CheckCircleOutlineIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="API access" />
                  </ListItem>
                </List>
              </Paper>
            </Grid>
          </Grid>
        </RadioGroup>
      </Grid>

      <Grid item xs={12} md={6}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label="Plan Expiry Date"
            value={orgData.org_plan_expiry}
            onChange={(date) => {
              if (date) onChange('org_plan_expiry', date);
            }}
            slotProps={{
              textField: {
                fullWidth: true,
                helperText: 'When the subscription plan expires',
              },
            }}
            disablePast
          />
        </LocalizationProvider>
      </Grid>
    </Grid>
  );
};

export default SubscriptionForm;