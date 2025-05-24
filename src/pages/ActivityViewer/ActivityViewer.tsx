// ActivityDetails.tsx
import React, { useState, useEffect } from 'react';
import url from '@/utils/url.constants.json';
import {
  Container,
  Paper,
  Typography,
  Box,
  Chip,
  Card,
  CardContent,
  LinearProgress,
  CircularProgress,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Alert,
  useTheme,
  useMediaQuery,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import QuizIcon from '@mui/icons-material/Quiz';
import AssignmentIcon from '@mui/icons-material/Assignment';
import NotesIcon from '@mui/icons-material/Notes';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import WarningIcon from '@mui/icons-material/Warning';
import { ActivityData } from '@/types/activity.types';
import { Link, useLocation } from 'react-router-dom';
import { ApiRequestConfig } from '@/types/api.types';
import { ClosedCaptionDisabledOutlined } from '@mui/icons-material';
import apiService from '@/utils/apiService';
import { useCookies } from 'react-cookie';
import axios from 'axios';
import { MuiMarkdown } from 'mui-markdown';

// Define types
// interface ActivityData {
//   id: number;
//   description: string;
//   file_path: string | null;
//   subject_id: number;
//   title: string;
//   type: 'task' | 'test' | 'notes';
// }

interface Question {
  question: string;
  options: string;
  correctAnswer: string;
}

interface FeedbackTopic {
  topic: string;
  information: string;
  video: string;
}

interface TestResult {
  id: string,
  totalCorrectAnswers: number;
  totalQuestions: number;
  testResponses?: Question[];
  mcqId: string;
  userId: number;

}
interface Feedback {
  feedback?: FeedbackTopic;
}

interface ApiResponse {
  data?: TestResult;
}

// Map subject IDs to names
const subjectMap: Record<number, string> = {
  101: "Mathematics",
  102: "Biology",
  103: "History"
};

// Sample activity data (would come from props or context in a real app)
const sampleActivity: ActivityData = {
  id: 1,
  description: "This test covers algebraic equations and function concepts from chapters 3-5",
  filePath: null,
  subject_id: 101,
  teacher_id: 1,
  title: "Algebra Mid-Term Test",
  type: "test"
};

const ActivityViewer: React.FC<{ activityId: number }> = ({ activityId }) => {
  const [activity, setActivity] = useState<ActivityData | null>(null);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState<number>(200);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const location = useLocation();
  const [cookies] = useCookies(['token']);
  const [feedback,setFeedback]=useState<FeedbackTopic[]>([]);

  // Fetch activity data
  useEffect(() => {
    // Simulating API call to get activity details
    const fetchActivity = async () => {
      try {
        // In a real app, this would be a fetch call
        // const response = await fetch(`/api/activities/${activityId}`);
        // const data = await response.json();
        // setActivity(sampleActivity);
        console.log("Location State: ", location.state);
        setActivity(location.state);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching activity:', error);
        setIsLoading(false);
      }
    };

    fetchActivity();
  }, [activityId]);

  // Fetch test results if activity type is 'test'
  useEffect(() => {
    if (activity && activity.type === 'test') {
      const fetchTestResults = async () => {
        setIsLoading(true);
        try {
          // In a real app, this would be a fetch call
          // const response = await fetch(`/api/test-results/${activityId}`);
          // const { status, data } = await response.json();

          // Simulating different API responses for demonstration
          const mockResponses: ApiResponse = {
            data: {
              id: "1234567890",
              mcqId: "1234567890",
              userId: 1,
              totalCorrectAnswers: 15,
              totalQuestions: 20,
              testResponses: [
                {
                  question: "Solve for x: 2x + 5 = 13",
                  options: "x = 4",
                  correctAnswer: "x = 4"
                },
                {
                  question: "Find the derivative of f(x) = x² + 3x",
                  options: "f'(x) = 2x + 3",
                  correctAnswer: "f'(x) = 2x + 3"
                },
                {
                  question: "Solve the inequality: 3x - 7 > 5",
                  options: "x > 3",
                  correctAnswer: "x > 4"
                }
              ]
            }

            // 2: { status: 404 }, // Test not attempted
            // 3: { status: 202 }  // Results not published
          };

          console.log("Activity : ", activity.id);
          const apiRequestConfig: ApiRequestConfig = {
            method: 'GET',
            endpoint: `api/test/result?activityId=${activity.id}`,
            headers: {
              'Content-Type': 'application/json',
              'X-Authorization': cookies.token,
            },
          };
          const response = await apiService(apiRequestConfig);
          console.log("Response: ", response);
          if (response.status === 404 || response.data.data === null)
            setApiStatus(404);
          else if (response.status === 202)
            setApiStatus(202);
          else if (response.status === 500)
            setApiStatus(500);
          else {
            setApiStatus(200);
            setTestResult(response.data.data || null);
            console.log("Test Response: ", response.data.data.testResponses);
            const feedbackRequest={
              "testResponses":response.data.data.testResponses
            }
            const feedbackResponse = await axios.post(`${url.BASE_URL}${url.AI_PATH}/result-feedback/${activity.id}`, 
              feedbackRequest, 
              {
                headers: { 'Content-Type': 'application/json', 'X-Authorization': cookies.token },
              }
            );
            console.log("Feedback API ", feedbackResponse.data);
            let parsedFeedback;
            console.log("Parse Feedback: ", JSON.parse(feedbackResponse.data));
            parsedFeedback = JSON.parse(feedbackResponse.data);
            try{
              parsedFeedback = parsedFeedback.data;
            }catch(e){
              console.log("Feedback catch error : "+e);
            }
            console.log("Parsed Feedback: ", parsedFeedback);
            if (Array.isArray(parsedFeedback)) {
              console.log("Parsed Feedback is an array");
              setFeedback(parsedFeedback);
            } else if (parsedFeedback && typeof parsedFeedback === 'object') {
              console.log("Parsed Feedback is not an array");
              setFeedback([parsedFeedback]);
            } else {
              setFeedback([]);
            }
            console.log("Feedback: ", feedback);
          }
          setIsLoading(false);
          // setApiStatus(mockResponse.status);

        } catch (error) {
          console.error('Error fetching test results:', error);
          setApiStatus(500);
          setIsLoading(false);
        }
      };

      fetchTestResults();
    }
  }, [activity, activityId]);

  useEffect(() => {
  console.log("Feedback updated: ", feedback);
}, [feedback]);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'task':
        return <AssignmentIcon fontSize="large" />;
      case 'test':
        return <QuizIcon fontSize="large" />;
      case 'notes':
        return <NotesIcon fontSize="large" />;
      default:
        return <AssignmentIcon fontSize="large" />;
    }
  };

  const renderFileViewer = (filePath: string) => {
    console.log(`File Path: ${filePath}`);
    if(filePath.endsWith('.pdf') || filePath.endsWith('.png') || filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')){
    return (
      <Box sx={{ mt: 3 }}>
        <Paper
          elevation={3}
          sx={{
            width: '100%',
            height: 500,
            overflow: 'hidden',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            bgcolor: '#f5f5f5'
          }}
        >
          {
          (filePath.endsWith('.pdf') || filePath.endsWith('.png') || filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) && (
              <iframe
                src={filePath}
                width="100%"
                height="100%"
                style={{ border: 'none' }}
                title="Activity Document"
              />
          )
          }
        </Paper>
      </Box>
    );
  }
  <></>
  };

  const renderTestResults = () => {
    if (apiStatus === 404) {
      return (
        <Box sx={{ mt: 3, textAlign: 'center', py: 4 }}>
          <Alert severity="info" sx={{ mb: 3 }}>You haven't attempted this test yet</Alert>
          <Button variant="contained" color="primary" size="large" onClick={() => window.location.href = `${activity?.description}`}>
            Attempt Test Now
          </Button>
        </Box>
      );
    }

    if (apiStatus === 202 || apiStatus === 500) {
      return (
        <Alert severity="info" sx={{ mt: 3 }}>
          {apiStatus === 202
            ? "Your test results have not been published yet. Please check back later."
            : "There was an error loading your test results. Please try again later."}
        </Alert>
      );
    }

    if (!testResult) return null;

    const percentage = (testResult.totalCorrectAnswers / testResult.totalQuestions) * 100;

    return (
      <Box sx={{ mt: 3 }}>
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Test Results</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
              <Box sx={{ width: '100%', mr: 1 }}>
                <LinearProgress
                  variant="determinate"
                  value={percentage}
                  color={percentage >= 70 ? "success" : percentage >= 50 ? "warning" : "error"}
                  sx={{ height: 10, borderRadius: 5 }}
                />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  {`${Math.round(percentage)}%`}
                </Typography>
              </Box>
            </Box>
            <Typography variant="body1" sx={{ mt: 2 }}>
              You answered {testResult.totalCorrectAnswers} out of {testResult.totalQuestions} questions correctly.
            </Typography>
          </CardContent>
        </Card>

        {testResult.testResponses && (
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography><b>Details</b></Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List>
                {testResult.testResponses.map((question) => (
                  <React.Fragment
                  // key={question.id}
                  >
                    <ListItem alignItems="flex-start">
                      <ListItemIcon>
                        {(question.correctAnswer === question.options)
                          ? <CheckCircleIcon color="success" />
                          : <CancelIcon color="error" />
                        }
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="subtitle1">
                            {question.question}
                          </Typography>
                        }
                        secondary={
                          <Box sx={{ mt: 1 }}>
                            <Typography component="span" variant="body2" color="text.primary">
                              <b>Your answer:</b> {question.options}
                            </Typography>
                            {!(question.options === question.correctAnswer) && (
                              <Typography component="div" variant="body2" color="error" sx={{ mt: 1 }}>
                                Correct answer: {question.correctAnswer}
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                    </ListItem>
                    <Divider component="li" />
                  </React.Fragment>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        )}

        {feedback && (
          <Accordion sx={{ mt: 2 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography><b>Improvement Areas</b></Typography>
            </AccordionSummary>
            <AccordionDetails
             sx={{
                 '&:before': {
                     display: 'none',
                 }
             }}>
              
                {/* <Card  sx={{ mb: 2, bgcolor: '#f9f9f9' }}>
                  <CardContent> */}
                  {feedback.map((fb, idx) => (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                      <Box>
                        <Typography variant="subtitle1" gutterBottom>
                          <b>{fb.topic}</b>
                        </Typography>
                        <Typography 
                        variant="body2"
                        sx={{
                          overflowWrap: "break-word",
                          textAlign: "justify",
                        }}>
                          <MuiMarkdown>{fb.information}</MuiMarkdown>
                        </Typography>
                        <Link to={fb.video} target="_blank" style={{ textDecoration: 'none' }}>
                          {fb.video}
                        </Link>
                      </Box>
                    </Box>
                  ))}
                  {/* </CardContent>
                </Card> */}
            </AccordionDetails>
          </Accordion>
        )}
      </Box>
    );
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!activity) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">Activity not found</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: isMobile ? 'flex-start' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {getActivityIcon(activity.type)}
            <Typography variant="h5" sx={{ ml: 2 }}>
              {activity.title}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, mt: isMobile ? 1 : 0, ml: isMobile ? 0 : 'auto' }}>
            <Chip
              label={activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
              color={
                activity.type === 'task' ? 'primary' :
                  activity.type === 'test' ? 'secondary' : 'default'
              }
            />
            {/* <Chip label={subjectMap[activity.subject_id]} variant="outlined" /> */}
          </Box>
        </Box>

        <Typography variant="body1" paragraph>
          {activity.description}
        </Typography>

        {activity.filePath && renderFileViewer(activity.filePath)}

        {activity.type === 'test' && renderTestResults()}
      </Paper>
    </Container>
  );
};

export default ActivityViewer;
