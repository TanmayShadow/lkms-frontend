import React from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  Typography, 
  Box, 
  List, 
  ListItem, 
  ListItemText, 
  IconButton,
  useMediaQuery,
  useTheme
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import CloseIcon from '@mui/icons-material/Close';

interface TestStartPopupProps {
  open: boolean;
  onClose: () => void;
  onStart: () => void;
  totalQuestions: number;
  totalTime: string;
  rules?: string[];
}

const TestPopupComponent: React.FC<TestStartPopupProps> = ({
  open,
  onClose,
  onStart,
  totalQuestions,
  totalTime,
  rules = [
    "1 mark per question",
    "Once Started, the Test Cannot Be Paused or Resumed",
    "Window Switching is Not Allowed"
  ]
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          boxShadow: 3,
          p: 1
        }
      }}
    >
      <DialogTitle sx={{ textAlign: 'center', pt: 2, pb: 1, position: 'relative' }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
          <IconButton
            disabled
            sx={{ 
              bgcolor: 'primary.main', 
              color: 'white',
              '&.Mui-disabled': {
                bgcolor: 'primary.main',
                color: 'white',
              }
            }}
            size="small"
          >
            <InfoIcon />
          </IconButton>
        </Box>
        <Typography variant="h6" component="div" fontWeight="bold">
          Do you want to start test?
        </Typography>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: 'text.secondary'
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <List dense={isMobile}>
          {rules.map((rule, index) => (
            <ListItem key={index} sx={{ py: 0.5 }}>
              <ListItemText
                primary={rule}
                primaryTypographyProps={{
                  variant: isMobile ? 'body2' : 'body1'
                }}
              />
            </ListItem>
          ))}
        </List>
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
          <Typography component="span" variant="body1" color="text.secondary">
            Total: 
          </Typography>
          <Typography component="span" variant="body1" color="primary" fontWeight="bold" sx={{ mx: 1 }}>
            {totalQuestions}
          </Typography>
          <Typography component="span" variant="body1" color="text.secondary">
            Total Time: {totalTime}
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'space-evenly', pb: 3, px: 2 }}>
        <Button 
          variant="outlined" 
          onClick={onClose}
          sx={{ 
            width: '120px',
            borderRadius: 1
          }}
        >
          Cancel
        </Button>
        <Button 
          variant="contained" 
          onClick={onStart}
          sx={{ 
            width: '120px',
            borderRadius: 1
          }}
        >
          Start
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TestPopupComponent;