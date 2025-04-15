// App.tsx
import React, { useEffect, useState } from 'react';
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
import BasicInfoForm from '../../components/ui/form/BasicInfoForm';
import ContactDetailsForm from '../../components/ui/form/ContactDetailsForm';
import SubscriptionForm from '../../components/ui/form/SubscriptionForm';
import ReviewForm from '../../components/ui/form/ReviewForm';
import SuccessRegistration from '../../components/ui/SuccessRegistrationUpdated';
import FailureRegistration from '../../components/ui/FailureRegistration';
import { Organization } from '../../types/organization';
import BackgroundImage from '../../assets/background-pattern.svg';
import "./Regitration.module.css";
import { ToastContainer, toast } from 'react-toastify';
import { ApiRequestConfig } from '@/types/api.types';
import apiService from '@/utils/apiService';
import backgroundDesktop from "../../assets/lkms-backrgound-desktop.png";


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
  orgName: '',
  orgCode: '',
  domainEmailSuffix: '',
  adminEmail: '',
  isVerified: false,
  contactNumber: '',
  address: '',
  createdAt: new Date(),
  verifiedAt: null,
  logoUrl: '',
  orgType: '',
  createdByUserEmail: '',
  orgStatus: 'pending',
  orgSubscription: 'free',
  orgPlanExpiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
  allowExternalEmails: false
};

const RegistrationForm: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [orgData, setOrgData] = useState<Organization>(initialOrgState);
  const [loading, setLoading] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [registrationSuccess, setRegistrationSuccess] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const emailSuffixRegex = /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+?[0-9]{1,4}?[-. ]?\(?[0-9]{1,4}?\)?[-. ]?[0-9]{1,4}[-. ]?[0-9]{1,9}$/;

  useEffect(() => {
  console.log("Background image set to: ", backgroundDesktop);
    document.body.style.backgroundImage = `url(${backgroundDesktop})`; 
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundRepeat = 'no-repeat';

    return () => {
      // Clean up when leaving the page
      document.body.style.background = '';
      document.body.style.backgroundImage = '';
    };
  }, []);
  const handleNext = () => {
    console.log("Current step : "+ activeStep);
    console.log("Org Data : ",JSON.stringify(orgData, null, 2));

    if(activeStep == 0){
      if(!orgData.orgName || !orgData.orgCode || !orgData.orgType || !orgData.adminEmail){
        toast.error("Please fill all required fields.");
        return false;
      }
      else if(!emailRegex.test(orgData.adminEmail)){
        toast.error("Admin email is not valid.");
        return false;
      }
      else if(orgData.domainEmailSuffix.length>0 && !emailSuffixRegex.test(orgData.domainEmailSuffix)){
        toast.error("Domain email suffix is not valid.");
        return false;
      }
      else if(orgData.domainEmailSuffix.length>0 && orgData.adminEmail.split('@')[1]!=orgData.domainEmailSuffix){
          toast.error("Admin email must end with the domain email suffix.");
          return false;
      }
    }
    else if(activeStep == 1){
      if(!orgData.contactNumber || !orgData.address){
        toast.error("Please fill all required fields.");
        return false;
      }
      else if(!phoneRegex.test(orgData.contactNumber) || orgData.contactNumber.length<10 || (!orgData.contactNumber.includes("+") && orgData.contactNumber.length>10)){
        toast.error("Contact number is not valid.");
        return false;
      }
      else if(orgData.createdByUserEmail.length> 0 && !emailRegex.test(orgData.createdByUserEmail)){
        toast.error("Contact email is not valid.");
        return false;
      }
      else if(orgData.createdByUserEmail.length> 0 && orgData.createdByUserEmail.split('@')[1]!=orgData.domainEmailSuffix){
        toast.error(`Email must end with the domain email suffix. (${orgData.domainEmailSuffix})`);
        return false;
      }
    }
    else if(activeStep == 2){
      if(!orgData.orgSubscription){
        toast.error("Please select a subscription plan.");
        return false;
      }
    }
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    try {
      const apiRequestConfig : ApiRequestConfig = {
        method: 'POST',
        endpoint: 'api/organization/register',
        body: {
          ...orgData,
          logo_file: logoFile,
        },
        headers: {
          'Content-Type': 'application/json',
        },
      }
      const response = await apiService(apiRequestConfig);
      console.log('Response:', response);
      if (!response || response.status !== 200){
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
    // setOrgData(initialOrgState);
    // setLogoFile(null);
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
      <ToastContainer
              position="bottom-left"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
      />
    </Box>
  );
};

export default RegistrationForm;