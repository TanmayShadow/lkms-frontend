// src/pages/ContactUsPage.tsx

import React from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  Stack,
  Avatar,
  Paper,
  InputAdornment,
} from '@mui/material';

// --- Import Icons ---
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import SendIcon from '@mui/icons-material/Send';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import Footer from './Footer';

// --- Main Page Component ---
const ContactUsPage = () => {
  return (
    <><Box sx={{ backgroundColor: '#ffffff', overflowX: 'hidden' }}>
          {/* 1. Dynamic Header Section */}
          <Box
              sx={{
                  background: 'linear-gradient(135deg, #4CAF50 0%, #8BC34A 100%)',
                  py: { xs: 10, md: 15 },
                  textAlign: 'center',
                  color: 'white',
              }}
          >
              <Container maxWidth="md">
                  <Typography
                      variant="h2"
                      component="h1"
                      sx={{ fontWeight: 800, mb: 2, textShadow: '0 4px 10px rgba(0,0,0,0.2)' }}
                  >
                      Reach Out, Let's Connect!
                  </Typography>
                  <Typography variant="h6" sx={{ maxWidth: '700px', mx: 'auto', opacity: 0.9 }}>
                      Whether you have a question, need support, or want to collaborate, our team is ready to listen.
                  </Typography>
              </Container>
          </Box>

          {/* 2. Main Contact Block - "Floating" Card */}
          <Container maxWidth="lg" sx={{ mt: { xs: -8, md: -12 }, mb: { xs: 8, md: 12 }, position: 'relative', zIndex: 2 }}>
              <Paper
                  elevation={12}
                  sx={{
                      borderRadius: '24px',
                      overflow: 'hidden',
                      backgroundColor: 'white',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
                      display: 'flex',
                      flexDirection: { xs: 'column', md: 'row' },
                  }}
              >
                  {/* Left Column: Info & Visual */}
                  <Box
                      sx={{
                          flex: 1,
                          background: 'linear-gradient(180deg, #e0f2f1 0%, #b2dfdb 100%)',
                          p: { xs: 4, md: 6 },
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center', // Center content vertically
                          alignItems: 'center',
                          textAlign: 'center',
                      }}
                  >
                      {/* Large Icon as Visual Element */}
                      <Avatar sx={{ bgcolor: 'white', width: 80, height: 80, mb: 3 }}>
                          <ChatBubbleOutlineIcon sx={{ color: '#4caf50', fontSize: 40 }} />
                      </Avatar>

                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b', mb: 2 }}>
                          Get in Touch
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#475569', mb: 4, maxWidth: '400px' }}>
                          Our dedicated team is always eager to assist. Use the details below or drop us a line with the form.
                      </Typography>

                      {/* Contact Details */}
                      <Stack spacing={2} sx={{ mb: 4, alignItems: 'center' }}>
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                              <PhoneOutlinedIcon sx={{ color: '#388E3C' }} />
                              <Typography variant="body1" sx={{ color: '#1e293b', fontWeight: 500 }}>+91 98765 43210</Typography>
                          </Stack>
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                              <EmailOutlinedIcon sx={{ color: '#388E3C' }} />
                              <Typography variant="body1" sx={{ color: '#1e293b', fontWeight: 500 }}>support@kshitijedu.com</Typography>
                          </Stack>
                      </Stack>
                  </Box>

                  {/* Right Column: Contact Form */}
                  <Box
                      sx={{
                          flex: 1.2, // Give slightly more space to the form
                          p: { xs: 4, md: 6 },
                          backgroundColor: '#fdfdfd',
                      }}
                  >
                      <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b', mb: 3 }}>
                          Send Us a Message
                      </Typography>
                      <Box component="form" noValidate autoComplete="off">
                          <Grid container spacing={3}>
                              <Grid size={{xs:12,sm:6}}>
                                  <TextField fullWidth label="Your Name" variant="outlined" required />
                              </Grid>
                              <Grid size={{xs:12,sm:6}}>
                                  <TextField fullWidth label="Your Email" variant="outlined" type="email" required />
                              </Grid>
                              <Grid size={{xs:12}}>
                                  <TextField fullWidth label="Subject" variant="outlined" />
                              </Grid>
                              <Grid size={{xs:12}}>
                                  <TextField fullWidth label="How can we assist you today?" variant="outlined" multiline rows={6} required />
                              </Grid>
                              <Grid size={{xs:12}}>
                                  <Button
                                      type="submit"
                                      variant="contained"
                                      size="large"
                                      endIcon={<SendIcon />}
                                      sx={{
                                          width: '100%',
                                          backgroundColor: '#4CAF50',
                                          py: 1.5,
                                          px: 5,
                                          fontWeight: 'bold',
                                          borderRadius: '12px',
                                          '&:hover': {
                                              backgroundColor: '#388E3C',
                                          },
                                      }}
                                  >
                                      Submit Inquiry
                                  </Button>
                              </Grid>
                          </Grid>
                      </Box>
                  </Box>
              </Paper>
          </Container>

          {/* 3. Catchy Newsletter CTA */}
          <Box sx={{ backgroundColor: '#1e293b', py: { xs: 6, md: 8 } }}>
              <Container maxWidth="md" sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', mb: 1 }}>
                      Never Miss an Update!
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#cbd5e1', mb: 4, maxWidth: '600px', mx: 'auto' }}>
                      Join our mailing list to receive the latest news, exclusive content, and insights directly in your inbox.
                  </Typography>
                  <Box
                      component="form"
                      sx={{
                          display: 'flex',
                          maxWidth: '500px',
                          mx: 'auto',
                          borderRadius: '12px',
                          overflow: 'hidden',
                          boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                      }}
                  >
                      <TextField
                          fullWidth
                          variant="outlined"
                          placeholder="Enter your email address"
                          type="email"
                          sx={{
                              backgroundColor: 'white',
                              '& .MuiOutlinedInput-root': {
                                  borderRadius: '12px 0 0 12px',
                                  '& fieldset': { borderColor: 'transparent !important' },
                              },
                              '& .MuiOutlinedInput-input': { py: 1.75 },
                          }}
                          InputProps={{
                              startAdornment: (
                                  <InputAdornment position="start">
                                      <EmailOutlinedIcon sx={{ color: '#9e9e9e', mr: 1 }} />
                                  </InputAdornment>
                              ),
                          }} />
                      <Button
                          type="submit"
                          variant="contained"
                          endIcon={<ArrowRightAltIcon />}
                          sx={{
                              backgroundColor: '#4CAF50',
                              borderRadius: '0 12px 12px 0',
                              py: 1.5,
                              px: 3,
                              minWidth: '120px',
                              fontWeight: 'bold',
                              boxShadow: 'none',
                              '&:hover': {
                                  backgroundColor: '#388E3C',
                              },
                          }}
                      >
                          Subscribe
                      </Button>
                  </Box>
              </Container>
          </Box>
      </Box><Footer /></>
  );
};

export default ContactUsPage;