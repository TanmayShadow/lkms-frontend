// src/components/FeedbackSection.tsx
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Button,
  Card,
  CardContent,
  CardActions,
  Collapse,
  IconButton,
  Divider,
  Grid,
  Link,
  useTheme
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  VideoLibrary as VideoIcon,
  BookOutlined as BookIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';

interface FeedbackTopic {
  topic: string;
  information: string;
  video: string;
}

interface Props {
  feedback: FeedbackTopic;
}

const FeedbackSection: React.FC<Props> = ({ feedback }) => {
  const [expanded, setExpanded] = useState(false);
  const theme = useTheme();

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Box>
      <Box display="flex" alignItems="center" mb={2}>
        <Typography variant="h5" component="h2">
          Personalized Feedback
        </Typography>
        <Chip 
          label={feedback.topic} 
          color="primary" 
          sx={{ ml: 2 }} 
        />
      </Box>
      
      <Card sx={{ mb: 3, boxShadow: 3 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={{xs:12,sm:8}}>
              <Typography variant="h6" gutterBottom>
                Area for Improvement: {feedback.topic}
              </Typography>
              <Typography variant="body2" paragraph>
                {feedback.information.substring(0, 150)}
                {feedback.information.length > 150 ? '...' : ''}
              </Typography>
            </Grid>
            <Grid size={{xs:12,sm:4}} sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
              {feedback.video && (
                <Button 
                  variant="contained" 
                  color="secondary"
                  startIcon={<VideoIcon />}
                  component={Link}
                  href={feedback.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ mt: { xs: 2, sm: 0 } }}
                >
                  Watch Tutorial
                </Button>
              )}
            </Grid>
          </Grid>

          <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
            <Button
              variant="text"
              size="small"
              onClick={handleExpandClick}
              endIcon={
                <ExpandMoreIcon
                  sx={{
                    transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: theme.transitions.create('transform', {
                      duration: theme.transitions.duration.shortest,
                    }),
                  }}
                />
              }
            >
              {expanded ? 'Show Less' : 'Read More'}
            </Button>
          </CardActions>

          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <CardContent sx={{ pt: 0 }}>
              <Divider sx={{ my: 2 }} />
              <Typography paragraph>
                {feedback.information}
              </Typography>

              {feedback.video && (
                <Box mt={2}>
                  <Typography variant="subtitle2" gutterBottom>
                    Recommended Resource:
                  </Typography>
                  <Box 
                    component={Paper} 
                    elevation={1} 
                    sx={{ 
                      p: 2, 
                      display: 'flex', 
                      alignItems: 'center',
                      bgcolor: 'action.hover'
                    }}
                  >
                    <VideoIcon color="secondary" sx={{ mr: 2 }} />
                    <Box>
                      <Typography variant="body2" gutterBottom>
                        Tutorial Video
                      </Typography>
                      <Link 
                        href={feedback.video} 
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ display: 'flex', alignItems: 'center' }}
                      >
                        Watch Video <ArrowForwardIcon sx={{ fontSize: 14, ml: 0.5 }} />
                      </Link>
                    </Box>
                  </Box>
                </Box>
              )}

              <Box mt={3}>
                <Typography variant="subtitle2" gutterBottom>
                  Teacher Notes:
                </Typography>
                <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="body2" color="text.secondary" fontStyle="italic">
                    This student may benefit from additional practice in this area. Consider providing 
                    supplementary materials and exercises focusing on {feedback.topic.toLowerCase()}.
                  </Typography>
                </Paper>
              </Box>
            </CardContent>
          </Collapse>
        </CardContent>
      </Card>
    </Box>
  );
};

export default FeedbackSection;