// src/components/StudentProgressDashboard.tsx
import React, { useState, useEffect } from 'react';
import url from '@/utils/url.constants.json';
import { 
  Box, 
  Container, 
  Typography, 
  Paper, 
  Grid, 
  Card, 
  CardContent, 
  List, 
  ListItem, 
  ListItemText, 
  Button, 
  CircularProgress, 
  Divider, 
  Chip, 
  Stack,
  useTheme,
  useMediaQuery,
  Accordion,
  AccordionSummary, 
  AccordionDetails,
  IconButton,
  Tooltip
} from '@mui/material';
import { 
  ExpandMore as ExpandMoreIcon,
  DownloadOutlined as DownloadIcon,
  VideoLibrary as VideoIcon,
  Info as InfoIcon
} from '@mui/icons-material';
import axios from 'axios';
import { Bar, Pie, Line } from 'recharts';
import { useCookies } from 'react-cookie';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import TestResultChart from '@/components/ui/student-progress-dashboard/TestResultChart';
import WrongAnswersSection from '@/components/ui/student-progress-dashboard/WrongAnswersSection';
import FeedbackSection from '@/components/ui/student-progress-dashboard/FeedbackSection';
import { ApiRequestConfig } from '@/types/api.types';
import apiService from '@/utils/apiService';
import { useLocation } from 'react-router-dom';

// Types
interface TestResponse {
  question: string;
  options: string | null;
  correctAnswer: string;
}

interface TestResult {
  id: string;
  testResponses: TestResponse[];
  mcqId: string;
  userId: number;
  totalQuestions: number;
  totalCorrectAnswers: number;
}

interface TestResultsData {
  data: TestResult[];
  success: boolean;
}

interface FeedbackTopic {
  topic: string;
  information: string;
  video: string;
}

interface Props {
  subjectId: string;
  studentId: string;
  studentName: string;
}

const StudentProgressDashboard: React.FC = () => {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [feedback, setFeedback] = useState<FeedbackTopic | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [cookies] = useCookies(['token']);
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const location = useLocation();
  const state = location.state as Props;


  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch test results
        const apiRequestConfig:ApiRequestConfig = {
          method: 'GET',
          endpoint: `api/test/testResult?subjectId=${state?.subjectId}&studentId=${state?.studentId}`,
          headers: { 'X-Authorization': cookies.token }
        };
        const response = await apiService(apiRequestConfig);
        
        if (response.data.success && response.data.data) {
          setTestResults(response.data.data);
          
          // Get feedback for the latest test if exists
          if (response.data.data.length > 0) {
            const latestTest = response.data.data[0];
            const feedbackRequest = {
              "testResponses": latestTest.testResponses
            };
            
            const feedbackResponse = await axios.post(
              `http://${url.BASE_URL}${url.AI_PATH}/result-feedback/`,
              feedbackRequest,
              {
                headers: { 'Content-Type': 'application/json', 'X-Authorization': cookies.token }
              }
            );
            
            if (feedbackResponse.data && feedbackResponse.data.feedback) {
              setFeedback(feedbackResponse.data.feedback);
            }
          }
        }
      } catch (err) {
        setError('Failed to fetch student data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [state?.subjectId, state?.studentId, cookies.token]);

  // Calculate best N out of M performance
  const getBestPerformance = () => {
    if (testResults.length === 0) return null;
    
    // Sort tests by performance percentage
    const sortedTests = [...testResults].sort((a, b) => {
      const aPercentage = (a.totalCorrectAnswers / a.totalQuestions) * 100;
      const bPercentage = (b.totalCorrectAnswers / b.totalQuestions) * 100;
      return bPercentage - aPercentage;
    });
    
    // Return the top 3 or less if fewer tests exist
    const topN = 3;
    const bestTests = sortedTests.slice(0, Math.min(topN, sortedTests.length));
    
    return (
      <Card sx={{ mb: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Best Performance Tests ({Math.min(topN, sortedTests.length)} out of {testResults.length})
          </Typography>
          <List>
            {bestTests.map((test, index) => {
              const percentage = (test.totalCorrectAnswers / test.totalQuestions) * 100;
              return (
                <ListItem key={test.id} divider={index < bestTests.length - 1}>
                  <Grid container alignItems="center">
                    <Grid item xs={12} sm={9}>
                      <ListItemText 
                        primary={`Test #${testResults.findIndex(t => t.id === test.id) + 1}`}
                        secondary={`${test.totalCorrectAnswers} correct out of ${test.totalQuestions} questions`}
                      />
                    </Grid>
                    <Grid item xs={12} sm={3} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <Box position="relative" display="inline-flex">
                        <CircularProgress 
                          variant="determinate" 
                          value={percentage} 
                          color={percentage >= 70 ? "success" : percentage >= 50 ? "warning" : "error"}
                          size={60}
                        />
                        <Box
                          top={0}
                          left={0}
                          bottom={0}
                          right={0}
                          position="absolute"
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                        >
                          <Typography variant="caption" component="div" color="text.secondary">
                            {`${Math.round(percentage)}%`}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </ListItem>
              );
            })}
          </List>
        </CardContent>
      </Card>
    );
  };

  // Export data as Excel
  const exportToExcel = () => {
    const exportData = testResults.map((test, index) => {
      const percentage = (test.totalCorrectAnswers / test.totalQuestions) * 100;
      
      // Create base test info
      const baseTestInfo = {
        'Test Number': index + 1,
        'Total Questions': test.totalQuestions,
        'Correct Answers': test.totalCorrectAnswers,
        'Score Percentage': `${percentage.toFixed(2)}%`,
      };
      
      // Add wrong answers details
      const wrongAnswers = test.testResponses.filter(
        response => response.options !== response.correctAnswer
      );
      
      const wrongAnswersData = wrongAnswers.reduce((acc, wrong, i) => {
        acc[`Wrong Q${i+1}`] = wrong.question;
        acc[`Student Answer ${i+1}`] = wrong.options || 'Not Attempted';
        acc[`Correct Answer ${i+1}`] = wrong.correctAnswer;
        return acc;
      }, {});
      
      return { ...baseTestInfo, ...wrongAnswersData };
    });
    
    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Student Progress");
    
    // Save to file
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(data, `${state?.studentName}_Progress_Report.xlsx`);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 3, mb: 5 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1" gutterBottom>
          {state?.studentName}'s Progress Dashboard
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<DownloadIcon />}
          onClick={exportToExcel}
          disabled={testResults.length === 0}
        >
          Export Data
        </Button>
      </Box>

      {testResults.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography variant="h6">No test data available for this student</Typography>
        </Paper>
      ) : (
        <>
          {/* Performance Summary */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom>
              Performance Summary
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TestResultChart testResults={testResults} />
              </Grid>
              <Grid item xs={12} md={6}>
                {getBestPerformance()}
              </Grid>
            </Grid>
          </Paper>

          {/* Test Details Section */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom>
              Test Details
            </Typography>
            {testResults.map((test, index) => (
              <Accordion key={test.id} sx={{ mb: 2 }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Grid container alignItems="center">
                    <Grid item xs={8}>
                      <Typography variant="subtitle1">
                        Test #{index + 1} - {test.totalCorrectAnswers} correct out of {test.totalQuestions}
                      </Typography>
                    </Grid>
                    <Grid item xs={4} sx={{ textAlign: 'right' }}>
                      <Chip 
                        label={`${Math.round((test.totalCorrectAnswers / test.totalQuestions) * 100)}%`}
                        color={(test.totalCorrectAnswers / test.totalQuestions) >= 0.7 ? "success" : 
                               (test.totalCorrectAnswers / test.totalQuestions) >= 0.5 ? "warning" : "error"}
                      />
                    </Grid>
                  </Grid>
                </AccordionSummary>
                <AccordionDetails>
                  <WrongAnswersSection testResult={test} />
                </AccordionDetails>
              </Accordion>
            ))}
          </Paper>

          {/* Feedback Section */}
          {feedback && (
            <Paper sx={{ p: 3 }}>
              <FeedbackSection feedback={feedback} />
            </Paper>
          )}
        </>
      )}
    </Container>
  );
};

export default StudentProgressDashboard;