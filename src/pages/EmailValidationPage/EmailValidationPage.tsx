import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { CircularProgress, Container, Typography, Box, Snackbar, Alert } from '@mui/material';
import axios from 'axios';
import { ApiRequestConfig } from '@/types/api.types';
import apiService from '@/utils/apiService';

const EmailValidationPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const location = useLocation();
  const currentEndpoint = location.pathname;
  console.log(currentEndpoint);
  let message = 'Email verified successfully! Redirecting to login...';
  let message2 = 'Your email has been verified successfully!';

  useEffect(() => {
    const token = searchParams.get('token');
    let endPoint='api/organization/validate';
    if(currentEndpoint.includes('reject')) {
      endPoint='api/user/rejectRequest';
      message = 'Invitation Declined! Redirecting to login...';
      message2 = 'Your invitation has been declined successfully!';
    }
    else if(currentEndpoint.includes('validateUser')) {
      endPoint='api/user/validate';
    }
    const validateEmail = async () => {
      try {
        const apiRequestConfig:ApiRequestConfig={
            endpoint: endPoint,
            method: 'POST',
            body: {},
            headers: {
                token: token || '',
            },
        };
        const response = await apiService(apiRequestConfig);

        if (response.status === 200) {
          setSuccess(true);
          setTimeout(() => {
            navigate('/login');
          }, 3000);
        } else {
          setError('Validation failed. Please try again.');
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Validation failed. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      validateEmail();
    } else {
      setError('Invalid or missing token.');
      setLoading(false);
    }
  }, [searchParams, navigate]);

  return (
    <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 10 }}>
      {loading ? (
        <Box display="flex" flexDirection="column" alignItems="center">
          <CircularProgress />
          <Typography variant="h6" mt={2}>
            Verifying your email...
          </Typography>
        </Box>
      ) : (
        <Typography variant="h6">
          {success ? message : error}
        </Typography>
      )}

      <Snackbar open={!!error || success} autoHideDuration={6000}>
        <Alert severity={success ? 'success' : 'error'} sx={{ width: '100%' }}>
          {success ? message2 : error}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default EmailValidationPage;
