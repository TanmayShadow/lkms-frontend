// App.tsx
import React, { useState } from 'react';
import { 
  Container, 
  Paper, 
  Typography, 
  Box, 
  Stepper, 
  Step, 
  StepLabel,
  Button,
  CircularProgress
} from '@mui/material';
import BasicInfoForm from '../../components/ui/form/BasicInfoForm';
import ContactDetailsForm from '../../components/ui/form/ContactDetailsForm';
import SubscriptionForm from '../../components/ui/form/SubscriptionForm';
import ReviewForm from '../../components/ui/form/ReviewForm';
import SuccessRegistration from '../../components/ui/SuccessRegistration';
import { Organization } from '../../types/organization.types';

const steps = ['Basic Information', 'Contact Details', 'Subscription Details', 'Review'];

const initialOrgState: Organization = {
  org_id: '',
  org_name: '',
  org_code: '',
  domain_email_suffix: '',
  admin_email: '',
  is_verified: false,
  contact_number: '',
  address: '',
  created_at: new Date(),
  verified_at: null,
  logo_url: '',
  org_type: '',
  created_by_user_email: '',
  org_status: 'pending',
  org_subscription: 'free',
  org_plan_expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
  allow_external_emails: false
};

const RegistrationForm: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [orgData, setOrgData] = useState<Organization>(initialOrgState);
  const [loading, setLoading] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    // In a real application, you would:
    // 1. Upload the logo file to a storage service and get the URL
    // 2. Send the orgData to your backend API
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Form submitted with data:', orgData);
      console.log('Logo file:', logoFile);
      
      // Move to success step
      handleNext();
    } catch (error) {
      console.error('Error submitting form:', error);
      // Handle error (show notification, etc.)
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof Organization, value: any) => {
    setOrgData(prev => ({ ...prev, [field]: value }));
  };

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <BasicInfoForm 
            orgData={orgData} 
            onChange={handleChange}
            setLogoFile={setLogoFile}
            logoFile={logoFile}
          />
        );
      case 1:
        return (
          <ContactDetailsForm 
            orgData={orgData} 
            onChange={handleChange}
          />
        );
      case 2:
        return (
          <SubscriptionForm 
            orgData={orgData} 
            onChange={handleChange}
          />
        );
      case 3:
        return (
          <ReviewForm 
            orgData={orgData}
            logoFile={logoFile}
          />
        );
      case 4:
        return <SuccessRegistration orgData={orgData} />;
      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 5, mb: 5 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Organization Registration
        </Typography>
        
        {activeStep < steps.length && (
          <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4, mt: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        )}
        
        {getStepContent(activeStep)}
        
        {activeStep !== steps.length && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              disabled={activeStep === 0 || loading}
              onClick={handleBack}
              variant="outlined"
            >
              Back
            </Button>
            
            {activeStep === steps.length - 1 ? (
              <Button 
                variant="contained" 
                color="primary" 
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : 'Submit'}
              </Button>
            ) : (
              <Button
                variant="contained"
                color="primary"
                onClick={handleNext}
              >
                Next
              </Button>
            )}
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default RegistrationForm;