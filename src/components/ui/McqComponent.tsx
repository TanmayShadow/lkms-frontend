import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Button, 
  LinearProgress, 
  Grid, 
  Avatar, 
  Card, 
  CardContent, 
  Radio, 
  RadioGroup, 
  FormControlLabel, 
  Divider, 
  Container, 
  Stack,
  Modal,
  IconButton,
  useTheme,
  useMediaQuery,
  Chip
} from '@mui/material';
import { 
  ArrowBack as ArrowBackIcon, 
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckCircleIcon,
  AccessTime as AccessTimeIcon,
  Save as SaveIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import "../css/McqComponent.css";
import { toast, ToastContainer } from 'react-toastify';

// Types
interface MCQQuestion {
  id: number;
  question: string;
  options: string[];
}

interface ExamProps {
  mcqs: MCQQuestion[];
  timeLimit: number; // in minutes
  onSave: (answers: Record<number, number>,setExamCompleted:React.Dispatch<React.SetStateAction<boolean>>) => void;
  isPopupOpen:boolean
}

// Styled components
const QuestionNavigatorButton = styled(Button)(({ theme }) => ({
  minWidth: 40,
  width: 40,
  height: 40,
  borderRadius: '50%',
  margin: theme.spacing(0.5),
  padding: 0,
}));

const OptionCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  cursor: 'pointer',
  transition: 'all 0.2s',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: theme.shadows[4],
  }
}));

const McqComponent: React.FC<ExamProps> = ({ mcqs, timeLimit, onSave, isPopupOpen}) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [timeRemaining, setTimeRemaining] = useState<number>(timeLimit * 60);
  const [examCompleted, setExamCompleted] = useState<boolean>(false);
  const navigate = useNavigate();
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [isTabVisible, setIsTabVisible] = useState(true);
  
  const [pageChangeCount,setPageChangeCount] = useState<number>(0);

  const handleCopyAndCut = (e: ClipboardEvent<HtmlDivEvent>) => {
    e.preventDefault();
    toast.error("Copying is disabled during the exam.");
  };

    useEffect(() => {
      if(!isPopupOpen){
        toast.error("Test will be automaticcaly submitted if you switch the tab/window");
      }
        const handleVisibilityChange = () => {
          setIsTabVisible(document.visibilityState === 'visible');
          if(pageChangeCount>=2){
            onSave(answers,setExamCompleted); 
            if (document.exitFullscreen)
              document.exitFullscreen();
            else if (document.mozCancelFullScreen)
              document.mozCancelFullScreen();
            else if (document.webkitExitFullscreen)
              document.webkitExitFullscreen();
            else if (document.msExitFullscreen)
              document.msExitFullscreen();  
        }
        else{
          let count = pageChangeCount;
          count++;
          setPageChangeCount(count);
        }
      
      }
        document.addEventListener('visibilitychange', handleVisibilityChange);
    
        return () => {
          document.removeEventListener('visibilitychange', handleVisibilityChange);
        }
      }, [pageChangeCount,isTabVisible]);


  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle option selection
  const handleSelectOption = (questionId: number, optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  // Navigate to previous question
  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  // Navigate to next question
  const handleNextQuestion = () => {
    if (currentQuestion < mcqs.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  // Handle save button click
  const handleSaveExam = () => {
    // setExamCompleted(true);
    onSave(answers,setExamCompleted);   
  };

  // Timer countdown effect
  useEffect(() => {
    if (timeRemaining <= 0) {
      handleSaveExam();
      return;
    }
    const timer = setInterval(() => {
      setTimeRemaining(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);

  }, [timeRemaining,!isPopupOpen]);

  // Auto-save when time expires
  useEffect(() => {
    if (timeRemaining <= 0 && !examCompleted) {
      handleSaveExam();
    }
  }, [timeRemaining]);

  // Calculate progress percentage
  const progressPercentage = ((currentQuestion + 1) / mcqs.length) * 100;
  
  // Calculate time warning state
  const isTimeWarning = timeRemaining < 60;

  return (
    <div onCopy={handleCopyAndCut} onCut={handleCopyAndCut}>
    <Container maxWidth="lg">
      <Paper elevation={3} sx={{ py: 4, px: { xs: 2, md: 4 }, my: 2 }}  id="mcqComponent">
      <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        hideProgressBar={false} 
        newestOnTop={false} 
        closeOnClick 
        rtl={false} 
        pauseOnFocusLoss 
        draggable 
        pauseOnHover
      />
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h4" component="h1" gutterBottom>
            MCQ Examination
          </Typography>
          
          <Stack direction="row" alignItems="center" justifyContent="center" spacing={1} sx={{ mb: 3 }}>
            <AccessTimeIcon color={isTimeWarning ? "error" : "primary"} />
            <Chip 
              label={`Time Remaining: ${formatTime(timeRemaining)}`}
              color={isTimeWarning ? "error" : "primary"}
              sx={{
                fontWeight: 'bold',
                animation: isTimeWarning ? 'pulse 1s infinite' : 'none',
                '@keyframes pulse': {
                  '0%': { opacity: 1 },
                  '50%': { opacity: 0.8 },
                  '100%': { opacity: 1 },
                },
              }}
            />
          </Stack>
          
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Question {currentQuestion + 1} of {mcqs.length}
            </Typography>
            <LinearProgress 
              variant="determinate" 
              value={progressPercentage} 
              color="success"
              sx={{ height: 8, borderRadius: 4 }}
            />
          </Box>
        </Box>

        {/* Question Navigator */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', mb: 4 }}>
          { mcqs.map((_, index) => (
            <QuestionNavigatorButton
              key={index}
              variant={index === currentQuestion ? "contained" : "outlined"}
              color={answers[index] !== undefined ? "success" : "primary"}
              onClick={() => setCurrentQuestion(index)}
            >
              {index + 1}
            </QuestionNavigatorButton>
          ))}
        </Box>

        <Divider sx={{ mb: 4 }} />

        {/* Question Container */}
        {!isPopupOpen && 
        <Paper elevation={1} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" color="primary" gutterBottom>
            Question {currentQuestion + 1}
          </Typography>
          
          <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem' }}>
            {mcqs[currentQuestion].question}
          </Typography>

          <Box sx={{ mt: 4 }}>
            <RadioGroup
              value={answers[currentQuestion] !== undefined ? answers[currentQuestion].toString() : ''}
              onChange={(e) => handleSelectOption(currentQuestion, parseInt(e.target.value))}
            >
              {mcqs[currentQuestion].options.map((option, optIndex) => (
                <OptionCard 
                  key={optIndex}
                  variant="outlined"
                  onClick={() => handleSelectOption(currentQuestion, optIndex)}
                  sx={{
                    borderColor: answers[currentQuestion] === optIndex ? 'primary.main' : 'divider',
                    bgcolor: answers[currentQuestion] === optIndex ? 'action.selected' : 'background.paper',
                  }}
                >
                  <CardContent sx={{ pl: 1, '&:last-child': { pb: 2 } }}>
                    <FormControlLabel
                      value={optIndex.toString()}
                      control={
                        <Radio 
                          checked={answers[currentQuestion] === optIndex}
                          color="primary"
                        />
                      }
                      label={
                        <Typography variant="body1">
                          {option}
                        </Typography>
                      }
                      sx={{ width: '100%', ml: 0 }}
                    />
                  </CardContent>
                </OptionCard>
              ))}
            </RadioGroup>
          </Box>
        </Paper>
}

        {/* Navigation Buttons */}
        <Grid container spacing={2} justifyContent="space-between">
          <Grid item>
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={handlePrevQuestion}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
          </Grid>
          
          <Grid item>
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={handleNextQuestion}
              disabled={currentQuestion === mcqs.length - 1}
              color="primary"
            >
              Next
            </Button>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Footer */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CheckCircleIcon color="success" />
            <Typography>
              Answered: {Object.keys(answers).length} of {mcqs.length}
            </Typography>
          </Box>
          
          <Button
            variant="contained"
            color="success"
            size="large"
            startIcon={<SaveIcon />}
            onClick={handleSaveExam}
          >
            Submit Exam
          </Button>
        </Box>

        {/* Completion Modal */}
        <Modal
          open={examCompleted}
          aria-labelledby="exam-complete-modal"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Paper sx={{ p: 4, maxWidth: 500, mx: 2, textAlign: 'center' }}>
            <CheckCircleIcon color="success" sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h5" id="exam-complete-modal" gutterBottom>
              Exam Completed
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Your answers have been submitted successfully.
            </Typography>
            <Button variant="outlined" onClick={()=>{navigate("/home")}}>Close</Button>
          </Paper>
        </Modal>
      </Paper>
    </Container>
    </div>
  );
};

export default McqComponent;