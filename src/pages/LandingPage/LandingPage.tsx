// src/components/LandingPage.tsx
import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Grid, 
  Container, 
  Paper, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  Divider, 
  Card, 
  CardContent, 
  CardActionArea, 
  CardMedia, 
  AppBar, 
  Toolbar, 
  IconButton, 
  Drawer, 
  useMediaQuery, 
  Theme,
  Avatar,
  Stack,
  Chip,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  ListItemButton
} from '@mui/material';
import { 
  Menu, 
  Close, 
  CheckCircle, 
  School, 
  Person, 
  Group, 
  AutoAwesome, 
  Chat, 
  Assessment, 
  Search, 
  Workspaces,
  Dashboard,
  Lock,
  Cloud,
  BarChart,
  Psychology,
  Check
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

const LandingPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const features = [
    {
      icon: <Group fontSize="large" />,
      title: 'User Management',
      description: 'Add/remove teachers and students individually or via bulk Excel uploads',
      role: 'Admin'
    },
    {
      icon: <AutoAwesome fontSize="large" />,
      title: 'Auto MCQ Generator',
      description: 'Automatically generate multiple-choice questions from PPT and PDF files',
      role: 'Teacher'
    },
    {
      icon: <Assessment fontSize="large" />,
      title: 'Test Management',
      description: 'Create, manage, and grade online tests with real-time analytics',
      role: 'Teacher'
    },
    {
      icon: <BarChart fontSize="large" />,
      title: 'Progress Tracking',
      description: 'Monitor student performance with detailed reports and analytics',
      role: 'Teacher'
    },
    {
      icon: <Dashboard fontSize="large" />,
      title: 'Classroom Management',
      description: 'Create multiple classrooms with all Google Classroom features',
      role: 'Teacher & Student'
    },
    {
      icon: <Chat fontSize="large" />,
      title: 'Real-time Chat',
      description: 'Communicate instantly with students and teachers',
      role: 'Teacher & Student'
    },
    {
      icon: <Lock fontSize="large" />,
      title: 'Secure Testing',
      description: 'Prevent cheating with secure testing environment features',
      role: 'Student'
    },
    {
      icon: <Workspaces fontSize="large" />,
      title: 'Learning Path Generator',
      description: 'AI-powered personalized learning paths with free and paid course recommendations',
      role: 'AI Feature'
    },
    {
      icon: <Psychology fontSize="large" />,
      title: 'Research Hub',
      description: 'AI assistant for discovering open-source research papers',
      role: 'AI Feature'
    }
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        { name: 'Basic Classroom Features', included: true },
        { name: 'Auto MCQ Generator', included: false },
        { name: 'Online Test Management', included: false },
        { name: 'Research Hub', included: false },
        { name: 'Learning Path Generator', included: false },
        { name: 'User Management', included: true },
        { name: 'Real-time Chat', included: true },
        { name: 'Secure Testing', included: true }
      ],
      cta: 'Get Started'
    },
    {
      name: 'Standard',
      price: '$25',
      period: 'per month',
      features: [
        { name: 'Basic Classroom Features', included: true },
        { name: 'Auto MCQ Generator', included: true },
        { name: 'Online Test Management', included: true },
        { name: 'Research Hub', included: false },
        { name: 'Learning Path Generator', included: false },
        { name: 'User Management', included: true },
        { name: 'Real-time Chat', included: true },
        { name: 'Secure Testing', included: true }
      ],
      highlight: true,
      cta: 'Start Free Trial'
    },
    {
      name: 'Premium',
      price: '$49',
      period: 'per month',
      features: [
        { name: 'Basic Classroom Features', included: true },
        { name: 'Auto MCQ Generator', included: true },
        { name: 'Online Test Management', included: true },
        { name: 'Research Hub', included: true },
        { name: 'Learning Path Generator', included: true },
        { name: 'User Management', included: true },
        { name: 'Real-time Chat', included: true },
        { name: 'Secure Testing', included: true }
      ],
      cta: 'Start Free Trial'
    }
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'University Professor',
      content: 'The MCQ generator has saved me hours every week. Now I can focus more on teaching rather than creating assessments.'
    },
    {
      name: 'Raj Patel',
      role: 'High School Teacher',
      content: 'The progress tracking features give me incredible insights into my students\' learning journeys. Highly recommended!'
    },
    {
      name: 'Emma Wilson',
      role: 'Student',
      content: 'The personalized learning paths helped me discover courses I never would have found on my own. Amazing AI features!'
    }
  ];

  const navigation = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' }
  ];

  const drawer = (
    <Box sx={{ width: 250 }} role="presentation">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Kshitij Edu
        </Typography>
        <IconButton onClick={handleDrawerToggle}>
          <Close />
        </IconButton>
      </Toolbar>
      <Divider />
      <List>
        {navigation.map((item) => (
          <ListItem key={item.name} disablePadding>
                <ListItemButton component="a" href={item.href} onClick={handleDrawerToggle}>
                    <ListItemText primary={item.name} />
                </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ p: 2 }}>
        <Button variant="contained" fullWidth>
          Get Started
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* App Bar */}
      <AppBar position="sticky" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, color: theme.palette.primary.main }}>
              Kshitij Edu
            </Typography>
            {!isMobile ? (
              <>
                <Box sx={{ display: 'flex', gap: 4, mr: 4 }}>
                  {navigation.map((item) => (
                    <Button key={item.name} href={item.href} color="inherit">
                      {item.name}
                    </Button>
                  ))}
                </Box>
                <Button variant="contained" color="primary">
                  Get Started
                </Button>
              </>
            ) : (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
              >
                <Menu />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250 },
        }}
      >
        {drawer}
      </Drawer>

      {/* Hero Section */}
      <Box sx={{ bgcolor: theme.palette.primary.main, color: 'white', py: 12 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h1" component="h1" gutterBottom>
                Transform Education with AI-Powered LMS
              </Typography>
              <Typography variant="h5" component="p" gutterBottom sx={{ mb: 4, opacity: 0.9 }}>
                All-in-one learning management system for institutions, teachers, and students
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                <Button variant="contained" color="secondary" size="large">
                  Start Free Trial
                </Button>
                <Button variant="outlined" sx={{ color: 'white', borderColor: 'white' }} size="large">
                  Watch Demo
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                position: 'relative', 
                borderRadius: 4, 
                overflow: 'hidden', 
                boxShadow: 6,
                bgcolor: 'white',
                height: 350,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: theme.palette.primary.main
              }}>
                <Box sx={{ textAlign: 'center', p: 4 }}>
                  <School sx={{ fontSize: 80, mb: 2 }} />
                  <Typography variant="h4" component="div" fontWeight={700}>
                    Kshitij Edu Platform
                  </Typography>
                  <Typography variant="h6" sx={{ mt: 1, color: 'text.secondary' }}>
                    Modern Learning Management System
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box id="features" sx={{ py: 10, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" component="h2" align="center" gutterBottom>
            Powerful Features for Every Role
          </Typography>
          <Typography variant="h5" component="p" align="center" color="text.secondary" sx={{ mb: 8, maxWidth: 700, mx: 'auto' }}>
            Designed to empower educators, administrators, and students with cutting-edge tools
          </Typography>

          <Tabs 
            value={activeTab} 
            onChange={handleTabChange} 
            variant="scrollable"
            scrollButtons="auto"
            sx={{ mb: 4 }}
          >
            <Tab label="All Features" />
            <Tab label="Admin" icon={<Person />} />
            <Tab label="Teachers" icon={<School />} />
            <Tab label="Students" icon={<Group />} />
            <Tab label="AI Features" icon={<Psychology />} />
          </Tabs>

          <Grid container spacing={4}>
            {features
              .filter(feature => 
                activeTab === 0 || 
                (activeTab === 1 && feature.role === 'Admin') ||
                (activeTab === 2 && feature.role === 'Teacher') ||
                (activeTab === 3 && feature.role === 'Student') ||
                (activeTab === 4 && feature.role === 'AI Feature')
              )
              .map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ 
                      width: 60, 
                      height: 60, 
                      borderRadius: 2, 
                      bgcolor: theme.palette.primary.light, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      mb: 3
                    }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" component="h3" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {feature.description}
                    </Typography>
                    <Chip 
                      label={feature.role} 
                      size="small" 
                      sx={{ 
                        mt: 2, 
                        bgcolor: feature.role === 'Admin' ? '#e0f7fa' : 
                                 feature.role === 'Teacher' ? '#fff8e1' : 
                                 feature.role === 'Student' ? '#e8f5e9' : '#f3e5f5',
                        color: 'text.primary'
                      }} 
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Pricing Section */}
      <Box id="pricing" sx={{ py: 10, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" component="h2" align="center" gutterBottom>
            Simple, Transparent Pricing
          </Typography>
          <Typography variant="h5" component="p" align="center" color="text.secondary" sx={{ mb: 8, maxWidth: 700, mx: 'auto' }}>
            Choose the plan that works best for your institution
          </Typography>

          <Grid container spacing={4} alignItems="flex-end">
            {pricingPlans.map((plan, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    overflow: 'hidden',
                    border: plan.highlight ? `2px solid ${theme.palette.primary.main}` : 'none',
                    boxShadow: plan.highlight ? 6 : 3,
                    transform: plan.highlight ? 'scale(1.03)' : 'none',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: plan.highlight ? 'scale(1.05)' : 'scale(1.03)',
                    }
                  }}
                >
                  {plan.highlight && (
                    <Box sx={{ 
                      bgcolor: theme.palette.primary.main, 
                      color: 'white', 
                      textAlign: 'center', 
                      py: 1 
                    }}>
                      <Typography variant="body1" fontWeight={600}>MOST POPULAR</Typography>
                    </Box>
                  )}
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" component="h3" align="center" gutterBottom>
                      {plan.name}
                    </Typography>
                    <Typography variant="h3" component="div" align="center" fontWeight={700} sx={{ my: 2 }}>
                      {plan.price}
                      <Typography variant="body1" component="span" color="text.secondary">
                        /{plan.period}
                      </Typography>
                    </Typography>
                    
                    <List sx={{ mb: 3 }}>
                      {plan.features.map((feature, idx) => (
                        <ListItem key={idx} disableGutters>
                          <ListItemIcon sx={{ minWidth: 36 }}>
                            {feature.included ? 
                              <CheckCircle sx={{ color: theme.palette.primary.main }} /> : 
                              <Close sx={{ color: 'text.disabled' }} />
                            }
                          </ListItemIcon>
                          <ListItemText 
                            primary={feature.name} 
                            sx={{ 
                              color: feature.included ? 'text.primary' : 'text.disabled',
                              textDecoration: feature.included ? 'none' : 'line-through'
                            }} 
                          />
                        </ListItem>
                      ))}
                    </List>
                    
                    <Button 
                      variant={plan.highlight ? 'contained' : 'outlined'} 
                      color="primary" 
                      fullWidth 
                      size="large"
                    >
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonials */}
      <Box id="testimonials" sx={{ py: 10, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" component="h2" align="center" gutterBottom>
            What Our Users Say
          </Typography>
          <Typography variant="h5" component="p" align="center" color="text.secondary" sx={{ mb: 8, maxWidth: 700, mx: 'auto' }}>
            Trusted by educators and students worldwide
          </Typography>

          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3 }}>
                  <CardContent sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <Avatar sx={{ bgcolor: theme.palette.primary.main, mr: 2 }}>
                        {testimonial.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" component="div" fontWeight={600}>
                          {testimonial.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {testimonial.role}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body1" sx={{ flexGrow: 1 }}>
                      "{testimonial.content}"
                    </Typography>
                    <Box sx={{ display: 'flex', mt: 3 }}>
                      {[...Array(5)].map((_, i) => (
                        <Box key={i} sx={{ color: i < 4 ? theme.palette.warning.main : 'action.disabled' }}>
                          ★
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FAQ Section */}
      <Box id="faq" sx={{ py: 10, bgcolor: 'white' }}>
        <Container maxWidth="md">
          <Typography variant="h2" component="h2" align="center" gutterBottom>
            Frequently Asked Questions
          </Typography>
          
          <Box sx={{ mt: 6 }}>
            <Typography variant="h5" component="h3" gutterBottom>
              General Questions
            </Typography>
            <Divider sx={{ mb: 3 }} />
            
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" component="h4" gutterBottom>
                What is Kshitij Edu?
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Kshitij Edu is an AI-powered Learning Management System designed to streamline educational processes for institutions, teachers, and students. Our platform combines traditional LMS features with cutting-edge AI capabilities.
              </Typography>
            </Box>
            
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" component="h4" gutterBottom>
                How does the MCQ generator work?
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Our AI analyzes PPT and PDF files to extract key concepts and automatically generates relevant multiple-choice questions. Teachers can review and edit these questions before adding them to assessments.
              </Typography>
            </Box>
            
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" component="h4" gutterBottom>
                Is my data secure?
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Absolutely. We use industry-standard encryption for data at rest and in transit. Regular security audits and compliance with educational data protection standards ensure your information remains safe.
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ mt: 6 }}>
            <Typography variant="h5" component="h3" gutterBottom>
              Account & Billing
            </Typography>
            <Divider sx={{ mb: 3 }} />
            
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" component="h4" gutterBottom>
                Can I switch plans later?
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Yes, you can upgrade or downgrade your plan at any time. Your billing will be prorated based on the remaining time in your billing cycle.
              </Typography>
            </Box>
            
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" component="h4" gutterBottom>
                Do you offer discounts for educational institutions?
              </Typography>
              <Typography variant="body1" color="text.secondary">
                We offer significant discounts for schools, colleges, and universities. Contact our sales team with your institution details for a custom quote.
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 10, bgcolor: theme.palette.primary.dark, color: 'white' }}>
        <Container maxWidth="md">
          <Typography variant="h2" component="h2" align="center" gutterBottom>
            Ready to Transform Education?
          </Typography>
          <Typography variant="h5" component="p" align="center" sx={{ mb: 6, opacity: 0.9 }}>
            Join thousands of educators enhancing their teaching experience
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3 }}>
            <Button 
              variant="contained" 
              color="secondary" 
              size="large" 
              sx={{ px: 6, py: 1.5, fontSize: '1.1rem' }}
            >
              Start Free Trial
            </Button>
            <Button 
              variant="outlined" 
              size="large" 
              sx={{ 
                px: 6, 
                py: 1.5, 
                fontSize: '1.1rem',
                color: 'white',
                borderColor: 'white',
                '&:hover': {
                  borderColor: 'white',
                  bgcolor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              Schedule Demo
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: 'background.paper', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            <Grid item xs={12} md={4}>
              <Typography variant="h5" component="div" sx={{ mb: 2, fontWeight: 700, color: theme.palette.primary.main }}>
                Kshitij Edu
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                Revolutionizing education through AI-powered learning management solutions.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                © {new Date().getFullYear()} Kshitij Edu. All rights reserved.
              </Typography>
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography variant="h6" component="h3" gutterBottom>
                Product
              </Typography>
              <List disablePadding>
                <ListItem disableGutters dense>
                  <Button href="#features" color="inherit">Features</Button>
                </ListItem>
                <ListItem disableGutters dense>
                  <Button href="#pricing" color="inherit">Pricing</Button>
                </ListItem>
                <ListItem disableGutters dense>
                  <Button href="#" color="inherit">Integrations</Button>
                </ListItem>
              </List>
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography variant="h6" component="h3" gutterBottom>
                Resources
              </Typography>
              <List disablePadding>
                <ListItem disableGutters dense>
                  <Button href="#" color="inherit">Documentation</Button>
                </ListItem>
                <ListItem disableGutters dense>
                  <Button href="#" color="inherit">Blog</Button>
                </ListItem>
                <ListItem disableGutters dense>
                  <Button href="#" color="inherit">Support</Button>
                </ListItem>
              </List>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" component="h3" gutterBottom>
                Contact Us
              </Typography>
              <List disablePadding>
                <ListItem disableGutters dense>
                  <Button href="mailto:info@kshitijedu.com" color="inherit">info@kshitijedu.com</Button>
                </ListItem>
                <ListItem disableGutters dense>
                  <Button href="tel:+11234567890" color="inherit">+1 (123) 456-7890</Button>
                </ListItem>
              </List>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;