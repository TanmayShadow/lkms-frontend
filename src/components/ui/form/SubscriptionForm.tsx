// components/SubscriptionForm.tsx
import React from 'react';
import {
  Grid,
  Typography,
  Box,
  RadioGroup,
  FormControlLabel,
  Radio,
  Paper,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import StarIcon from '@mui/icons-material/Star';
import { Organization } from '../../../types/organization';

interface SubscriptionFormProps {
  orgData: Organization;
  onChange: (field: keyof Organization, value: any) => void;
}

const SubscriptionForm: React.FC<SubscriptionFormProps> = ({ orgData, onChange }) => {
  const subscriptionPlans = [
    {
      name: 'Free',
      value: 'free',
      price: '$0',
      period: 'forever',
      features: [
        { name: 'Up to 10 users', included: true },
        { name: 'Basic features', included: true },
        { name: 'Community support', included: true },
        { name: 'Email notifications', included: true },
        { name: 'Advanced analytics', included: false },
        { name: 'Automatic MCQ Generator and Test Management', included: false },
        { name: 'Learning Roadmap Agent', included: false },
        { name: 'Research Paper Agent', included: false },
      ],
    },
    {
      name: 'Demo',
      value: 'Demo',
      price: '$0',
      period: '1 Month',
      features: [
        { name: 'No limit on users', included: true },
        { name: 'Basic features', included: true },
        { name: 'Community support', included: true },
        { name: 'Email notifications', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'Automatic MCQ Generator and Test Management', included: true },
        { name: 'Learning Roadmap Agent', included: true },
        { name: 'Research Paper Agent', included: true },
      ],
    },
    {
      name: 'Basic',
      value: 'basic',
      price: '$10',
      period: 'per month',
      features: [
        { name: 'No limit on users', included: true },
        { name: 'Basic features', included: true },
        { name: 'Community support', included: true },
        { name: 'Email notifications', included: true },
        { name: 'Basic analytics', included: true },
        { name: 'Automatic MCQ Generator and Test Management', included: false },
        { name: 'Learning Roadmap Agent', included: false },
        { name: 'Research Paper Agent', included: false },
      ],
    },
    {
      name: 'Standard',
      value: 'standard',
      price: '$25',
      period: 'per month',
      features: [
        { name: 'Up to 100 users', included: true },
        { name: 'Advanced features', included: true },
        { name: 'Community support', included: true },
        { name: 'Email notifications', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'Automatic MCQ Generator and Test Management', included: true },
        { name: 'Learning Roadmap Agent', included: false },
        { name: 'Research Paper Agent', included: false },
      ],
    },
    {
      name: 'Premium',
      value: 'premium',
      recommended: true,
      price: '$49',
      period: 'per month',
      features: [
        { name: 'Unlimited users', included: true },
        { name: 'All features', included: true },
        { name: 'Direct support', included: true },
        { name: 'Email notifications', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'Automatic MCQ Generator and Test Management', included: true },
        { name: 'Learning Roadmap Agent', included: true },
        { name: 'Research Paper Agent', included: true },
      ],
    },
  ];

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
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Subscription Plan</Typography>
        </Box>
        
        <Typography variant="body1" paragraph sx={{ mb: 3 }}>
          Choose a subscription plan that best fits your organization's needs. You can upgrade or downgrade anytime.
        </Typography>
      </Grid>

      <Grid item xs={12}>
        <RadioGroup
          value={orgData.org_subscription}
          onChange={(e) => onChange('org_subscription', e.target.value)}
        >
          <Grid container spacing={3}>
            {subscriptionPlans.map((plan) => (
              <Grid item xs={12} md={6} key={plan.value}>
                <Paper 
                  elevation={orgData.org_subscription === plan.value ? 3 : 1}
                  sx={{ 
                    p: 0,
                    borderRadius: 2,
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    border: orgData.org_subscription === plan.value 
                      ? '2px solid #667eea' 
                      : '1px solid #e0e0e0',
                    height: '100%',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 12px 20px -10px rgba(0,0,0,0.1)',
                    }
                  }}
                >
                  {plan.recommended && (
                    <Box 
                      sx={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                      }}
                    >
                      <Chip 
                        icon={<StarIcon fontSize="small" />}
                        label="Recommended"
                        color="primary"
                        size="small"
                        sx={{ 
                          background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                          fontWeight: 500,
                        }}
                      />
                    </Box>
                  )}
                  
                  <Box sx={{ 
                    p: 3,
                    bgcolor: orgData.org_subscription === plan.value 
                      ? 'rgba(102, 126, 234, 0.05)' 
                      : 'transparent'
                  }}>
                    <FormControlLabel
                      value={plan.value}
                      control={<Radio />}
                      label={
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {plan.name}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'baseline', mt: 0.5 }}>
                            <Typography variant="h5" component="span" sx={{ fontWeight: 700 }}>
                              {plan.price}
                            </Typography>
                            <Typography variant="body2" component="span" color="text.secondary" sx={{ ml: 1 }}>
                              {plan.period}
                            </Typography>
                          </Box>
                        </Box>
                      }
                      sx={{ width: '100%', m: 0 }}
                    />
                    
                    <Divider sx={{ my: 2 }} />
                    
                    <List dense disablePadding>
                      {plan.features.map((feature, idx) => (
                        <ListItem key={idx} disablePadding sx={{ py: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            {feature.included ? (
                              <CheckIcon fontSize="small" color="success" />
                            ) : (
                              <CloseIcon fontSize="small" color="action" sx={{ opacity: 0.5 }} />
                            )}
                          </ListItemIcon>
                          <ListItemText 
                            primary={feature.name} 
                            sx={{ 
                              '& .MuiTypography-root': {
                                color: feature.included ? 'text.primary' : 'text.disabled'
                              }
                            }} 
                          />
                        </ListItem>
                      ))}
                    </List>
                    
                    <Box sx={{ mt: 3, textAlign: 'center' }}>
                      <Button 
                        variant={orgData.org_subscription === plan.value ? "contained" : "outlined"}
                        fullWidth
                        onClick={() => onChange('org_subscription', plan.value)}
                        sx={{ 
                          borderRadius: 2, 
                          ...(orgData.org_subscription === plan.value && {
                            background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                            boxShadow: '0 3px 5px 2px rgba(102, 126, 234, .3)',
                          })
                        }}
                      >
                        {orgData.org_subscription === plan.value ? 'Selected' : 'Select Plan'}
                      </Button>
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </RadioGroup>
      </Grid>
    </Grid>
  );
};

export default SubscriptionForm;