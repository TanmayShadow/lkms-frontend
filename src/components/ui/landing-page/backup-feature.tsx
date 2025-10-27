// src/components/Features.tsx

import React, { useState } from 'react';

// MUI Components
import {
    Box,
    Container,
    Grid,
    Typography,
    Card,
    CardContent,
    Button,
    Dialog,
    IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

// Font Awesome CSS
import '@fortawesome/fontawesome-free/css/all.min.css';

// Updated Feature interface
interface Feature {
    icon: string;
    title: string;
    description: string;
    longDescription: string;
    color: string;
}

// Data for the features
const features: Feature[] = [
    {
        icon: 'fas fa-users',
        title: 'Admin Management',
        description: 'Effortlessly manage your institution\'s users with robust tools.',
        longDescription: 'Our Admin Management module simplifies user administration. Add, remove, and update teacher and student profiles individually or in bulk via Excel uploads. Assign roles, manage permissions, and maintain a seamless, organized user database across your entire institution. Integrated analytics provide insights into user activity and engagement.',
        color: '#3b82f6', // Blue
    },
    {
        icon: 'fas fa-magic',
        title: 'Auto MCQ Generator',
        description: 'Generate comprehensive MCQs automatically from your PPT/PDFs using AI.',
        longDescription: 'Revolutionize your assessment creation with our AI-powered Auto MCQ Generator. Simply upload your lecture slides (PPT) or study materials (PDF), and our intelligent system will analyze the content to generate a diverse set of multiple-choice questions. Customize difficulty levels, question types, and instantly create engaging quizzes, saving hours of manual work.',
        color: '#8b5cf6', // Violet
    },
    {
        icon: 'fas fa-brain',
        title: 'AI Learning Paths',
        description: 'Personalized learning journeys curated for every student\'s success.',
        longDescription: 'Our AI Learning Paths adapt to each student\'s unique pace and style. Based on performance data, interests, and learning goals, our AI curates personalized sequences of both free and premium educational resources, including courses, articles, and videos. This ensures optimal engagement and accelerates academic growth, guiding students towards mastery efficiently.',
        color: '#ec4899', // Pink
    },
    {
        icon: 'fas fa-microscope',
        title: 'Research Hub',
        description: 'AI-powered discovery and analysis for academic research.',
        longDescription: 'Dive deep into academic literature with the KshitijEdu Research Hub. Our AI helps you discover relevant research papers, analyze key findings, and summarize complex topics efficiently. Access a vast repository of scientific and academic publications, streamline your literature reviews, and foster innovation within your institution.',
        color: '#14b8a6', // Teal
    },
    {
        icon: 'fas fa-clipboard-list',
        title: 'Online Test Management',
        description: 'Create, conduct, and monitor secure online tests with ease.',
        longDescription: 'Our comprehensive Online Test Management system provides all the tools you need for secure and effective assessments. Features include advanced question bank management, customizable test settings, real-time proctoring, and instant result generation. Ensure academic integrity with our robust monitoring features and provide a fair testing environment for all students.',
        color: '#06b6d4', // Cyan
    },
    {
        icon: 'fas fa-chart-line',
        title: 'Progress Analytics',
        description: 'Comprehensive student progress tracking and detailed report generation.',
        longDescription: 'Gain actionable insights into student performance with KshitijEdu’s Progress Analytics. Our dashboard provides real-time data on grades, attendance, assignment completion, and engagement. Generate customizable reports for individual students, classes, or entire departments to identify trends, pinpoint areas for improvement, and communicate effectively with stakeholders.',
        color: '#10b981', // Emerald
    },
];


const Features: React.FC = () => {
    const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);

    return (
        <Box component="section" id="features" sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#f1f5f9' }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
                    <Typography
                        variant="h3"
                        component="h2"
                        sx={{ fontWeight: '800', mb: 2, color: '#1e293b' }}
                    >
                        A Smarter Way to Learn
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#475569', maxWidth: 600, mx: 'auto' }}>
                        KshitijEdu is packed with innovative features designed to create a more engaging and effective educational experience.
                    </Typography>
                </Box>
                <Grid container spacing={{ xs: 4, md: 5 }}>
                    {features.map((feature) => (
                        <Grid size={{ xs:12, sm:6, md:4}} key={feature.title}>
                            <Card
                                onClick={() => setSelectedFeature(feature)}
                                sx={{
                                    p: 4,
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    backgroundColor: '#ffffff',
                                    border: '3px solid #1e293b',
                                    borderRadius: '16px',
                                    boxShadow: '8px 8px 0px #1e293b',
                                    cursor: 'pointer',
                                    transition: 'box-shadow 0.2s ease, background-color 0.2s ease', // Soft transition for color change only
                                    '&:hover': {
                                        backgroundColor: `${feature.color}1A`, // Light tint on hover
                                        boxShadow: `12px 12px 0px ${feature.color}`, // Shadow changes on hover
                                        // NO transform/movement animation
                                    },
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 56,
                                        height: 56,
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        mb: 2.5,
                                        backgroundColor: feature.color,
                                        border: '3px solid #1e293b',
                                    }}
                                >
                                    <i className={feature.icon} style={{ fontSize: '24px', color: 'white' }} />
                                </Box>
                                <Typography variant="h6" component="h3" sx={{ fontWeight: '700', mb: 1.5, color: '#1e293b' }}>
                                    {feature.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6, flexGrow: 1 }}>
                                    {feature.description}
                                </Typography>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* The Static Dialog */}
            <Dialog
                open={!!selectedFeature}
                onClose={() => setSelectedFeature(null)}
                // No animation props
                PaperProps={{
                    sx: {
                        p: { xs: 2, sm: 4 },
                        backgroundColor: '#ffffff',
                        border: '4px solid #1e293b',
                        borderRadius: '20px',
                        boxShadow: '12px 12px 0px rgba(0,0,0,0.5)',
                        maxWidth: '700px',
                    },
                }}
            >
                <IconButton
                    onClick={() => setSelectedFeature(null)}
                    sx={{ position: 'absolute', right: 16, top: 16, color: '#1e293b' }}
                >
                    <CloseIcon />
                </IconButton>

                <Typography variant="h4" sx={{ fontWeight: '800', mb: 2, color: '#1e293b' }}>
                    {selectedFeature?.title}
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, color: '#475569' }}>
                    {selectedFeature?.longDescription}
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: '#4caf50', // Your brand's green
                            color: 'white',
                            fontWeight: '700',
                            textTransform: 'none',
                            fontSize: '1rem',
                            py: 1.5,
                            px: 4,
                            border: '3px solid #1e293b',
                            borderRadius: '12px',
                            boxShadow: '5px 5px 0px #1e293b',
                            '&:hover': {
                                backgroundColor: '#388e3c', // Darker green
                                boxShadow: '5px 5px 0px #1e293b', // Shadow remains static
                            },
                            '&:active': { // Click effect
                                transform: 'translate(2px, 2px)',
                                boxShadow: '3px 3px 0px #1e293b',
                            },
                        }}
                    >
                        Try This Feature
                    </Button>
                </Box>
            </Dialog>
        </Box>
    );
};

export default Features;