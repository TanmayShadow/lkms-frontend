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
  CircularProgress,
  StepConnector,
  stepConnectorClasses,
  styled
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import BusinessIcon from '@mui/icons-material/Business';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import PaymentIcon from '@mui/icons-material/Payment';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import { StepIconProps } from '@mui/material/StepIcon';
import BasicInfoForm from '../../components/ui/form updated/BasicInfoForm';
import ContactDetailsForm from '../../components/ui/form updated/ContactDetailsForm';
import SubscriptionForm from '../../components/ui/form updated/SubscriptionForm';
import ReviewForm from '../../components/ui/form updated/ReviewForm';
import SuccessRegistration from '../../components/ui/SuccessRegistrationUpdated';
import FailureRegistration from '../../components/ui/FailureRegistration';
import { Organization } from '../../types/organization';
import BackgroundImage from '../../assets/background-pattern.svg';

// Custom styled StepConnector
const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        'linear-gradient(to right, #667eea, #764ba2)',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        'linear-gradient(to right, #667eea, #764ba2)',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor:
      theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
    borderRadius: 1,
  },
}));

// Custom styled StepIcon
const ColorlibStepIconRoot = styled('div')<{
  ownerState: { completed?: boolean; active?: boolean };
}>(({ theme, ownerState }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 50,
  height: 50,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  ...(ownerState.active && {
    backgroundImage:
      'linear-gradient(to right, #667eea, #764ba2)',
    boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
  }),
  ...(ownerState.completed && {
    backgroundImage:
      'linear-gradient(to right, #667eea, #764ba2)',
  }),
}));

// Custom StepIcon component
function ColorlibStepIcon(props: StepIconProps) {
  const { active, completed, className } = props;

  const icons: { [index: string]: React.ReactElement } = {
    1: <BusinessIcon />,
    2: <ContactMailIcon />,
    3: <PaymentIcon />,
    4: <FactCheckIcon />,
  };

  return (
    <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
      {completed ? <CheckIcon /> : icons[String(props.icon)]}
    </ColorlibStepIconRoot>
  );
}

const steps = ['Basic Information', 'Contact Details', 'Subscription Details', 'Review'];

const initialOrgState: Organization = {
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

const RegistrationFormUpdated: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [orgData, setOrgData] = useState<Organization>(initialOrgState);
  const [loading, setLoading] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [registrationSuccess, setRegistrationSuccess] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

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
      
      // Simulate success or failure (80% success rate for demo)
      const isSuccess = Math.random() < 0.8;
      
      if (!isSuccess) {
        throw new Error("Unable to register organization. Please try again later.");
      }
      
      setRegistrationSuccess(true);
      // Move to success step
      handleNext();
    } catch (error) {
      console.error('Error submitting form:', error);
      setRegistrationSuccess(false);
      setErrorMessage(error instanceof Error ? error.message : 'An unknown error occurred');
      handleNext(); // Also advance to show the error screen
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof Organization, value: any) => {
    setOrgData(prev => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setActiveStep(0);
    setOrgData(initialOrgState);
    setLogoFile(null);
    setRegistrationSuccess(null);
    setErrorMessage('');
  };

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <BasicInfoForm 
            orgData={orgData} 
            onChange={(field,value)=>{handleChange(field as keyof Organization, value)}}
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
        return registrationSuccess ? 
          <SuccessRegistration orgData={orgData} /> : 
          <FailureRegistration errorMessage={errorMessage} onRetry={handleReset} />;
      default:
        return 'Unknown step';
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `url(${BackgroundImage})`,
        backgroundSize: 'cover',
        backgroundAttachment: 'fixed',
        pt: 5,
        pb: 8,
      }}
    >
      <Container maxWidth="md">
        <Paper 
          elevation={6} 
          sx={{ 
            p: { xs: 3, md: 5 }, 
            mt: 2, 
            mb: 5,
            borderRadius: 3,
            boxShadow: '0 12px 24px rgba(0,0,0,0.1)',
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Typography 
              variant="h4" 
              align="center" 
              sx={{ 
                fontWeight: 700, 
                color: 'primary.main',
                background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Organization Registration
            </Typography>
          </Box>
          
          {activeStep < steps.length && (
            <Stepper 
              activeStep={activeStep} 
              alternativeLabel
              connector={<ColorlibConnector />}
              sx={{ mb: 5, mt: 4 }}
            >
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel StepIconComponent={ColorlibStepIcon}>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          )}
          
          {getStepContent(activeStep)}
          
          {activeStep !== steps.length && activeStep < steps.length - 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                disabled={activeStep === 0 || loading}
                onClick={handleBack}
                variant="outlined"
                size="large"
                sx={{
                  borderRadius: 2,
                  px: 4
                }}
              >
                Back
              </Button>
              
              <Button
                variant="contained"
                color="primary"
                onClick={handleNext}
                size="large"
                sx={{
                  borderRadius: 2,
                  px: 4,
                  background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                  boxShadow: '0 3px 5px 2px rgba(102, 126, 234, .3)',
                }}
              >
                Next
              </Button>
            </Box>
          )}
          
          {activeStep === steps.length - 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                disabled={loading}
                onClick={handleBack}
                variant="outlined"
                size="large"
                sx={{
                  borderRadius: 2,
                  px: 4
                }}
              >
                Back
              </Button>
              
              <Button 
                variant="contained" 
                color="primary"
                onClick={handleSubmit}
                disabled={loading}
                size="large"
                sx={{
                  borderRadius: 2,
                  px: 4,
                  background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                  boxShadow: '0 3px 5px 2px rgba(102, 126, 234, .3)',
                }}
              >
                {loading ? <CircularProgress size={24} /> : 'Submit'}
              </Button>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default RegistrationFormUpdated;