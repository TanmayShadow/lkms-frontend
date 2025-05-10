import React from 'react';
import { 
  Typography, 
  Grid, 
  Paper, 
  Box,
  Card,
  CardContent,
  CircularProgress
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import EventNoteIcon from '@mui/icons-material/EventNote';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface dashboardProps{
  teachersCount: number;
  studentsCount: number;
}

const Dashboard: React.FC<dashboardProps> = ({teachersCount,studentsCount}) => {
  // Dummy data for dashboard stats
  const stats = {
    totalTeachers: teachersCount,
    totalStudents: studentsCount,
    // pendingAccounts: 8,
    // activeCourses: 24
  };
  console.log('Dashboard stats:', stats);

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>
      
      <Grid container spacing={3}>
        {/* Stats cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper 
            elevation={3}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              backgroundColor: '#e3f2fd',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography component="h2" variant="h6" color="primary" gutterBottom>
                Teachers
              </Typography>
              <PeopleIcon color="primary" />
            </Box>
            <Typography component="p" variant="h4">
              {stats.totalTeachers}
            </Typography>
            <Typography variant="body2" sx={{ flex: 1 }}>
              Total registered teachers
            </Typography>
          </Paper>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              backgroundColor: '#e8f5e9',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-betwee</Box>n' }}>
              <Typography component="h2" variant="h6" color="primary" gutterBottom>
                Students
              </Typography>
              <SchoolIcon color="primary" />
            </Box>
            <Typography component="p" variant="h4">
              {stats.totalStudents}
            </Typography>
            <Typography variant="body2" sx={{ flex: 1 }}>
              Total enrolled students
            </Typography>
          </Paper>
        </Grid>
        
        {/* <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              backgroundColor: '#fff8e1',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography component="h2" variant="h6" color="primary" gutterBottom>
                Pending
              </Typography>
              <EventNoteIcon color="primary" />
            </Box>
            <Typography component="p" variant="h4">
              {stats.pendingAccounts}
            </Typography>
            <Typography variant="body2" sx={{ flex: 1 }}>
              Accounts awaiting activation
            </Typography>
          </Paper>
        </Grid> */}
        
        {/* <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              backgroundColor: '#f3e5f5',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography component="h2" variant="h6" color="primary" gutterBottom>
                Courses
              </Typography>
              <CheckCircleIcon color="primary" />
            </Box>
            <Typography component="p" variant="h4">
              {stats.activeCourses}
            </Typography>
            <Typography variant="body2" sx={{ flex: 1 }}>
              Active courses
            </Typography>
          </Paper>
        </Grid> */}

        {/* Recent activity chart */}
        <Grid item xs={12} md={8}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 300,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Recent Activities
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <Typography variant="body1" color="text.secondary">
                Activity charts will appear here
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Recent notifications */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={3}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 300,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Recent Notifications
            </Typography>
            <Box sx={{ mt: 2 }}>
              {/* <Typography variant="body2" gutterBottom>
                • 5 new student accounts created
              </Typography>
              <Typography variant="body2" gutterBottom>
                • Teacher John Smith updated profile
              </Typography>
              <Typography variant="body2" gutterBottom>
                • System maintenance scheduled for tomorrow
              </Typography>
              <Typography variant="body2" gutterBottom>
                • 3 course materials updated
              </Typography>
              <Typography variant="body2" gutterBottom>
                • New semester registration opened
              </Typography> */}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

export default Dashboard;