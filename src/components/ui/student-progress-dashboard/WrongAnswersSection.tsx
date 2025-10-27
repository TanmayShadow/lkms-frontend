// src/components/WrongAnswersSection.tsx
import React from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
  Paper,
  Chip,
  Grid,
  Card,
  CardContent,
  Alert
} from '@mui/material';
import { Check as CheckIcon, Close as CloseIcon } from '@mui/icons-material';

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

interface Props {
  testResult: TestResult;
}

const WrongAnswersSection: React.FC<Props> = ({ testResult }) => {
  // Filter wrong answers
  const wrongAnswers = testResult.testResponses.filter(
    response => response.options !== response.correctAnswer
  );

  // Group questions by correctness
  const correctAnswers = testResult.testResponses.filter(
    response => response.options === response.correctAnswer
  );

  if (wrongAnswers.length === 0) {
    return (
      <Alert severity="success" sx={{ mb: 2 }}>
        Perfect score! All questions answered correctly.
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', color: 'error.main' }}>
        Questions Answered Incorrectly ({wrongAnswers.length})
      </Typography>
      <List>
        {wrongAnswers.map((answer, index) => (
          <ListItem 
            key={index} 
            alignItems="flex-start"
            component={Paper}
            elevation={1}
            sx={{ mb: 2, p: 2 }}
          >
            <Grid container spacing={1}>
              <Grid size={{ xs:12}}>
                <Typography variant="body1" fontWeight="medium">
                  Question: {answer.question}
                </Typography>
              </Grid>
              <Grid size={{xs:12,sm:6}}>
                <Box display="flex" alignItems="center" sx={{ mt: 1 }}>
                  <CloseIcon color="error" sx={{ mr: 1 }} />
                  <Typography variant="body2">
                    Student's Answer: {answer.options || <em>Not attempted</em>}
                  </Typography>
                </Box>
              </Grid>
              <Grid size={{xs:12,sm:6}}>
                <Box display="flex" alignItems="center" sx={{ mt: 1 }}>
                  <CheckIcon color="success" sx={{ mr: 1 }} />
                  <Typography variant="body2">
                    Correct Answer: {answer.correctAnswer}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </ListItem>
        ))}
      </List>

      <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', color: 'success.main', mt: 3 }}>
        Questions Answered Correctly ({correctAnswers.length})
      </Typography>
      <Grid container spacing={2}>
        {correctAnswers.map((answer, index) => (
          <Grid size={{xs:12,sm:6,md:4}} key={index}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="body2" noWrap>
                  {answer.question}
                </Typography>
                <Box display="flex" alignItems="center" mt={1}>
                  <CheckIcon color="success" fontSize="small" sx={{ mr: 0.5 }} />
                  <Typography variant="caption" color="text.secondary">
                    Answered correctly
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default WrongAnswersSection;