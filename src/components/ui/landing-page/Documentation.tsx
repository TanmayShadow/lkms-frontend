// src/pages/DocumentationPage.tsx

import React, { useState, ReactNode } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Divider,
  Chip,
  IconButton,
  Button,
  Stack,
  AppBar,
  Toolbar,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  CircularProgress,
  ToggleButton,
  ToggleButtonGroup,
  BoxProps,
  Alert
} from '@mui/material';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@mui/lab';

// --- Import Icons ---
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CircleIcon from '@mui/icons-material/Circle';
import SearchIcon from '@mui/icons-material/Search';
import BookIcon from '@mui/icons-material/Book';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import Footer from './Footer';

// --- Type Definitions ---
interface CodeBlockProps {
  codes: {
    curl: string;
    javascript: string;
    python: string;
  };
}
interface SimpleCodeBlockProps {
    title: string;
    language: string;
    code: string;
}
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
interface ApiMethodChipProps {
  method: HttpMethod;
}
type View = 'guides' | 'api_reference' | 'tutorials' | 'changelog';
type Language = 'curl' | 'javascript' | 'python';
interface SectionProps extends BoxProps {
  title: string;
  children: ReactNode;
}

// --- Helper Components ---
const Section = ({ title, children, ...props }: SectionProps) => (
    <Box component="section" sx={{ mb: 6 }} {...props}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b' }}>{title}</Typography>
        <Divider sx={{ my: 2 }} />
        {children}
    </Box>
);

const CodeBlock = ({ codes }: CodeBlockProps) => {
    const [language, setLanguage] = useState<Language>('curl');
    const handleLanguageChange = (event: React.MouseEvent<HTMLElement>, newLanguage: Language | null) => { if (newLanguage !== null) { setLanguage(newLanguage); } };
    return (
        <Paper variant="outlined" sx={{ mt: 2, backgroundColor: '#2d3748', borderRadius: '8px', overflow: 'hidden' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1e293b', px: 2, py: 0.5 }}>
                <ToggleButtonGroup value={language} exclusive onChange={handleLanguageChange} size="small">
                    <ToggleButton value="curl" sx={{ color: 'white', textTransform: 'none', borderColor: 'rgba(255,255,255,0.2)' }}>cURL</ToggleButton>
                    <ToggleButton value="javascript" sx={{ color: 'white', textTransform: 'none', borderColor: 'rgba(255,255,255,0.2)' }}>Node.js</ToggleButton>
                    <ToggleButton value="python" sx={{ color: 'white', textTransform: 'none', borderColor: 'rgba(255,255,255,0.2)' }}>Python</ToggleButton>
                </ToggleButtonGroup>
                <IconButton size="small" onClick={() => navigator.clipboard.writeText(codes[language])}><ContentCopyIcon sx={{ fontSize: 16, color: '#94a3b8' }} /></IconButton>
            </Box>
            <Box sx={{ p: 2, overflowX: 'auto' }}><Typography component="pre" sx={{ color: '#e2e8f0', whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '0.875rem' }}>{codes[language]}</Typography></Box>
        </Paper>
    );
};

const SimpleCodeBlock = ({ title, language, code }: SimpleCodeBlockProps) => (
    <Paper variant="outlined" sx={{ mt: 2, backgroundColor: '#2d3748', borderRadius: '8px', overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1e293b', px: 2, py: 1 }}>
            <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 'medium' }}>{title} ({language})</Typography>
            <IconButton size="small" onClick={() => navigator.clipboard.writeText(code)}><ContentCopyIcon sx={{ fontSize: 16, color: '#94a3b8' }} /></IconButton>
        </Box>
        <Box sx={{ p: 2, overflowX: 'auto' }}><Typography component="pre" sx={{ color: '#e2e8f0', whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '0.875rem' }}>{code}</Typography></Box>
    </Paper>
);

const ApiMethodChip = ({ method }: ApiMethodChipProps) => {
  const colorMap: { [key in HttpMethod]: 'success' | 'primary' | 'warning' | 'error' } = { GET: 'success', POST: 'primary', PUT: 'warning', DELETE: 'error' };
  return <Chip label={method} color={colorMap[method]} size="small" sx={{ fontWeight: 'bold' }} />;
};

// --- Main Page Component ---
const DocumentationPage = () => {
    const [activeView, setActiveView] = useState<View>('guides');
    const [apiKey, setApiKey] = useState<string>('');
    const [apiResponse, setApiResponse] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleTabChange = (event: React.SyntheticEvent, newValue: View) => { setActiveView(newValue); };

    const handleApiCall = () => {
        setIsLoading(true); setApiResponse('');
        setTimeout(() => {
            if (apiKey) {
                setApiResponse(JSON.stringify({"id": "user_123", "name": "Rohan Verma", "email": "rohan.v@example.com", "message": "Success! Fetched with your API key."}, null, 2));
            } else {
                setApiResponse(JSON.stringify({"error": {"type": "authentication_error", "message": "API key is missing."}}, null, 2));
            }
            setIsLoading(false);
        }, 1500);
    };

    return (
        <><Box sx={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
            {/* 1. Sticky Header */}
            <AppBar position="sticky" sx={{ backgroundColor: 'white', color: 'text.primary', boxShadow: 'none', borderBottom: '1px solid #e2e8f0' }}>
                <Container maxWidth="xl"><Toolbar disableGutters>
                    <RocketLaunchIcon sx={{ color: 'primary.main', mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1 }}>KshitijEdu Developer</Typography>
                    <TextField variant="outlined" size="small" placeholder="Search documentation..." InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }} sx={{ width: '300px', mr: 2 }} />
                    <Stack direction="row" alignItems="center" spacing={1}><CircleIcon sx={{ fontSize: 12, color: 'success.main' }} /><Typography variant="body2" sx={{ fontWeight: 500 }}>API Status: Operational</Typography></Stack>
                </Toolbar></Container>
            </AppBar>

            {/* 2. Main Tab Navigation */}
            <Box sx={{ backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: '64px', zIndex: 999 }}>
                <Container maxWidth="xl"><Tabs value={activeView} onChange={handleTabChange}>
                    <Tab label="Guides" value="guides" />
                    <Tab label="API Reference" value="api_reference" />
                    <Tab label="Tutorials" value="tutorials" />
                    <Tab label="Changelog" value="changelog" />
                </Tabs></Container>
            </Box>

            {/* 3. Main Content Area */}
            <Container maxWidth="lg" sx={{ py: 5 }}>
                {activeView === 'guides' && (
                    <Section title="Getting Started Guides">
                        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, mb: 4 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>Introduction</Typography>
                            <Typography sx={{ color: '#475569', mt: 1 }}>Welcome to the KshitijEdu Developer Hub. Our RESTful API provides programmatic access to our platform's resources. Whether you're building a custom integration or a new application, our guides and references are here to help you succeed.</Typography>
                        </Paper>
                        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, mb: 4 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>Authentication</Typography>
                            <Typography sx={{ color: '#475569', mt: 1, mb: 2 }}>All API requests must be authenticated. You can generate an API key from your developer dashboard. Remember to keep your key secure and never expose it in client-side code.</Typography>
                            <Alert severity="warning">Your API key carries many privileges; be sure to keep it secret!</Alert>
                        </Paper>
                        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>Core Concepts</Typography>
                            <Typography sx={{ color: '#475569', mt: 1 }}>Our API is built around three primary resources: **Users**, who can be students or instructors; **Courses**, which are structured learning programs; and **Enrollments**, which link a user to a course. Understanding these relationships is key to effective integration.</Typography>
                        </Paper>
                    </Section>
                )}
                {activeView === 'api_reference' && (
                    <Section title="API Reference">
                        <Typography sx={{ color: '#475569', mb: 4 }}>Explore our API endpoints in detail. Use the interactive explorer to make live test calls.</Typography>
                        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>Users Resource</Typography>
                            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}><ApiMethodChip method="GET" /><Typography sx={{ fontFamily: 'monospace' }}>/users/{'{id}'}</Typography></Stack>
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>Get a User by ID</Typography>
                            <CodeBlock codes={{
                                curl: `curl https://api.kshitijedu.com/v1/users/user_123 \\\n  -H "Authorization: Bearer YOUR_API_KEY"`,
                                javascript: `const user = await kshitij.users.retrieve('user_123');`,
                                python: `user = kshitij.users.retrieve('user_123')`
                            }} />
                            <Divider sx={{ my: 3 }}><Chip label="Interactive API Explorer" /></Divider>
                            <TextField fullWidth label="Your API Key" variant="outlined" size="small" value={apiKey} onChange={(e) => setApiKey(e.target.value)} sx={{ mb: 2 }} />
                            <Button variant="contained" onClick={handleApiCall} disabled={isLoading}>Send API Request</Button>
                            {isLoading && <CircularProgress size={24} sx={{ ml: 2, verticalAlign: 'middle' }} />}
                            {apiResponse && <SimpleCodeBlock title="Response" language="json" code={apiResponse} />}
                        </Paper>
                    </Section>
                )}
                {activeView === 'tutorials' && (
                    <Section title="Tutorials & Recipes">
                        <Typography sx={{ color: '#475569', mb: 4 }}>Follow our step-by-step guides to build common features and integrations. These tutorials provide practical, real-world examples.</Typography>
                        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                            <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
                                <BookIcon sx={{ fontSize: 40, color: 'primary.main', mt: 1 }} />
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 600 }}>Building a Student Enrollment Flow</Typography>
                                    <Typography sx={{ color: '#475569', mb: 2 }}>Learn how to create a new user, find a course, and enroll them using three simple API calls.</Typography>
                                </Box>
                            </Stack>
                            <Divider />
                            <Typography variant="h6" sx={{ fontWeight: 600, mt: 3, mb: 1 }}>Step 1: Create a New User</Typography>
                            <Typography sx={{ color: '#475569', mb: 2 }}>First, we need to create a user account for the student. Send a POST request to the `/users` endpoint with their name and email.</Typography>
                            <SimpleCodeBlock title="Create User Request" language="json" code={JSON.stringify({ "name": "Priya Sharma", "email": "priya.sharma@example.com" }, null, 2)} />
                            <Typography variant="h6" sx={{ fontWeight: 600, mt: 3, mb: 1 }}>Step 2: Enroll the User in a Course</Typography>
                            <Typography sx={{ color: '#475569', mb: 2 }}>Once you have the `user_id` and the `course_id`, create an enrollment by making a POST request to the `/enrollments` endpoint.</Typography>
                            <SimpleCodeBlock title="Create Enrollment Request" language="json" code={JSON.stringify({ "user_id": "user_abc", "course_id": "course_xyz" }, null, 2)} />
                        </Paper>
                    </Section>
                )}
                {activeView === 'changelog' && (
                    <Section title="API Changelog">
                        <Typography sx={{ color: '#475569', mb: 4 }}>Stay up-to-date with the latest changes, improvements, and features added to our API.</Typography>
                        <Timeline position="right">
                            <TimelineItem>
                                <TimelineSeparator><TimelineDot color="success" /><TimelineConnector /></TimelineSeparator>
                                <TimelineContent><Typography variant="h6">October 11, 2025</Typography><Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}><Chip label="NEW" color="success" size="small" sx={{ mb: 1 }} /><Typography sx={{ fontWeight: 600 }}>Added Webhooks for enrollment and course completion events.</Typography></Paper></TimelineContent>
                            </TimelineItem>
                            <TimelineItem>
                                <TimelineSeparator><TimelineDot color="primary" /><TimelineConnector /></TimelineSeparator>
                                <TimelineContent><Typography variant="h6">September 20, 2025</Typography><Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}><Chip label="IMPROVED" color="primary" size="small" sx={{ mb: 1 }} /><Typography sx={{ fontWeight: 600 }}>Courses API now supports pagination with `limit` and `offset` parameters.</Typography></Paper></TimelineContent>
                            </TimelineItem>
                            <TimelineItem>
                                <TimelineSeparator><TimelineDot color="error" /><TimelineConnector /></TimelineSeparator>
                                <TimelineContent><Typography variant="h6">September 1, 2025</Typography><Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}><Chip label="DEPRECATED" color="error" size="small" sx={{ mb: 1 }} /><Typography sx={{ fontWeight: 600 }}>The legacy `/v0/students` endpoint is now deprecated and will be removed in a future version. Please migrate to the `/v1/users` endpoint.</Typography></Paper></TimelineContent>
                            </TimelineItem>
                            <TimelineItem>
                                <TimelineSeparator><TimelineDot color="secondary" /></TimelineSeparator>
                                <TimelineContent><Typography variant="h6">August 1, 2025</Typography><Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}><Chip label="BETA" color="secondary" size="small" sx={{ mb: 1 }} /><Typography sx={{ fontWeight: 600 }}>Initial API v1 Beta Release.</Typography></Paper></TimelineContent>
                            </TimelineItem>
                        </Timeline>
                    </Section>
                )}
            </Container>
        </Box><Footer /></>
    );
};

export default DocumentationPage;