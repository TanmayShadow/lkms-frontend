// src/pages/HelpAndSupportPage.tsx

import React, { useState, ReactNode } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Divider,
  Chip,
  Button,
  Stack,
  AppBar,
  Toolbar,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Alert
} from '@mui/material';

// --- Import Icons ---
import SearchIcon from '@mui/icons-material/Search';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import OndemandVideoOutlinedIcon from '@mui/icons-material/OndemandVideoOutlined';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import Footer from './Footer';

// --- Type Definitions ---
interface SectionProps {
  title: string;
  children: ReactNode;
}
interface FaqItemProps {
  question: string;
  answer: string;
}

// --- Helper Components ---
const Section = ({ title, children }: SectionProps) => (
    <Box component="section" sx={{ mb: 6 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b', textAlign: 'center', mb: 4 }}>{title}</Typography>
        {children}
    </Box>
);

const FaqItem = ({ question, answer }: FaqItemProps) => (
    <Accordion sx={{ boxShadow: 'none', border: '1px solid #e2e8f0', '&:before': { display: 'none' }, '&.Mui-expanded': { mb: 1 } }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ fontWeight: 500 }}>{question}</Typography>
        </AccordionSummary>
        <AccordionDetails>
            <Typography sx={{ color: '#475569' }}>{answer}</Typography>
        </AccordionDetails>
    </Accordion>
);

// --- Main Page Component ---
const HelpAndSupportPage = () => {
    const [activeTab, setActiveTab] = useState(0);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    return (
        <><Box sx={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
            {/* 1. Search Hero Section */}
            <Box sx={{ background: 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)', py: { xs: 8, md: 12 } }}>
                <Container maxWidth="md">
                    <Typography variant="h2" component="h1" sx={{ fontWeight: 800, color: '#1e293b', textAlign: 'center', mb: 2 }}>
                        How can we help?
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#475569', textAlign: 'center', mb: 4 }}>
                        Search our knowledge base or browse categories below.
                    </Typography>
                    <TextField
                        fullWidth
                        variant="outlined"
                        placeholder="Search for answers (e.g., 'reset password')"
                        InputProps={{
                            startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
                            sx: { backgroundColor: 'white', borderRadius: '12px' }
                        }} />
                </Container>
            </Box>

            {/* 2. Main Content Area */}
            <Container maxWidth="lg" sx={{ py: 5 }}>
                {/* Quick Links Section */}
                <Section title="Browse Help Topics">
                    <Grid container spacing={3}>
                        <Grid size={{xs:12,sm:6,md:4}}><Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}><AccountCircleOutlinedIcon color="primary" sx={{ fontSize: 40, mb: 1 }} /><Typography variant="h6">Account & Profile</Typography></Paper></Grid>
                        <Grid size={{xs:12,sm:6,md:4}}><Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}><PaymentOutlinedIcon color="primary" sx={{ fontSize: 40, mb: 1 }} /><Typography variant="h6">Billing & Subscriptions</Typography></Paper></Grid>
                        <Grid size={{xs:12,sm:6,md:4}}><Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}><BuildOutlinedIcon color="primary" sx={{ fontSize: 40, mb: 1 }} /><Typography variant="h6">Using Our Tools</Typography></Paper></Grid>
                    </Grid>
                </Section>

                {/* FAQ Section */}
                <Section title="Frequently Asked Questions">
                    <FaqItem question="How do I reset my password?" answer="You can reset your password by clicking the 'Forgot Password' link on the login page. An email will be sent to you with instructions." />
                    <FaqItem question="What payment methods are accepted?" answer="We accept all major credit cards including Visa, Mastercard, and American Express. We also support payments via PayPal." />
                    <FaqItem question="Can I get a refund for my subscription?" answer="We offer a 14-day money-back guarantee on all new subscriptions. Please contact our support team to request a refund." />
                    <FaqItem question="How does the AI Career Roadmap generator work?" answer="Our AI analyzes your skills, interests, and career goals to create a personalized step-by-step roadmap. It suggests relevant courses, skills to acquire, and potential job roles." />
                </Section>

                {/* Contact Hub Section */}
                <Section title="Can't Find an Answer?">
                    <Paper sx={{ p: { xs: 2, md: 4 }, borderRadius: '16px' }}>
                        <Typography variant="h6" sx={{ textAlign: 'center', color: '#475569', mb: 3 }}>
                            Choose an option below to get in touch with our team.
                        </Typography>
                        <Tabs value={activeTab} onChange={handleTabChange} centered variant="fullWidth">
                            <Tab icon={<ConfirmationNumberOutlinedIcon />} iconPosition="start" label="Submit a Ticket" />
                            <Tab icon={<BugReportOutlinedIcon />} iconPosition="start" label="Report a Bug" />
                        </Tabs>
                        <Divider />
                        <Box sx={{ pt: 4 }}>
                            {activeTab === 0 && (
                                <Box component="form">
                                    <Alert severity="info" sx={{ mb: 3 }}>Our support team typically responds within 24 business hours.</Alert>
                                    <Grid container spacing={2}>
                                        <Grid size={{xs:12,sm:6}}><TextField fullWidth label="Your Name" required /></Grid>
                                        <Grid size={{xs:12,sm:6}}><TextField fullWidth label="Your Email" type="email" required /></Grid>
                                        <Grid size={{xs:12}}><TextField fullWidth label="Subject" required /></Grid>
                                        <Grid size={{xs:12}}><TextField fullWidth label="Please describe your issue..." multiline rows={5} required /></Grid>
                                        <Grid size={{xs:12}}><Button variant="contained" size="large" fullWidth>Submit Ticket</Button></Grid>
                                    </Grid>
                                </Box>
                            )}
                            {activeTab === 1 && (
                                <Box component="form">
                                    <Alert severity="warning" sx={{ mb: 3 }}>Please provide as much detail as possible to help us resolve the bug faster.</Alert>
                                    <Grid container spacing={2}>
                                        <Grid size={{xs:12,sm:6}}><TextField fullWidth label="Your Email" type="email" required /></Grid>
                                        <Grid size={{xs:12,sm:6}}><TextField fullWidth label="Which tool has the bug?" required /></Grid>
                                        <Grid size={{xs:12}}><TextField fullWidth label="Please describe the steps to reproduce the issue" multiline rows={5} required /></Grid>
                                        <Grid size={{xs:12}}><TextField fullWidth label="What was the expected result?" /></Grid>
                                        <Grid size={{xs:12}}><Button variant="contained" color="error" size="large" fullWidth>Report Bug</Button></Grid>
                                    </Grid>
                                </Box>
                            )}
                        </Box>
                    </Paper>
                </Section>

                {/* Other Resources Section */}
                <Section title="Other Resources">
                    <Grid container spacing={3}>
                        <Grid size={{xs:12,sm:4}}><Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}><ForumOutlinedIcon color="primary" sx={{ fontSize: 40, mb: 1 }} /><Typography variant="h6">Community Forum</Typography><Typography>Ask questions and share solutions with other users.</Typography></Paper></Grid>
                        <Grid size={{xs:12,sm:4}}><Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}><OndemandVideoOutlinedIcon color="primary" sx={{ fontSize: 40, mb: 1 }} /><Typography variant="h6">Video Tutorials</Typography><Typography>Watch our guides on YouTube to get started.</Typography></Paper></Grid>
                        <Grid size={{xs:12,sm:4}}><Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}><DnsOutlinedIcon color="primary" sx={{ fontSize: 40, mb: 1 }} /><Typography variant="h6">Platform Status</Typography><Typography>Check if there are any active outages or issues.</Typography></Paper></Grid>
                    </Grid>
                </Section>
            </Container>
        </Box><Footer /></>
    );
};

export default HelpAndSupportPage;