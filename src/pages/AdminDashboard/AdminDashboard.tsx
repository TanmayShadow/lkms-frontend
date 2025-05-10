import React, { useState, useEffect } from 'react';
import { 
  Box, 
  CssBaseline, 
  ThemeProvider, 
  createTheme,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Container,
  Paper,
  Grid,
  Card,
  CardContent,
  Divider,
  Button,
  IconButton,
  CircularProgress,
  Snackbar,
  Alert,
  ListItemButton
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import * as XLSX from 'xlsx';
import FileUploader from '@/components/ui/admin/FileUpload';
import StudentsList from '@/components/ui/admin/StudentList';
import TeachersList from '@/components/ui/admin/TeacherList';
import Dashboard from '@/components/ui/admin/Dashboard';
import Settings from '@/components/ui/admin/Settings';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';
import { DecodedToken } from '@/types/auth.types';
import { orgData } from '@/types/adminAllData.types';
import { ApiRequestConfig } from '@/types/api.types';
import apiService from '@/utils/apiService';
import { ToastContainer, toast } from 'react-toastify';

// Dashboard components


const drawerWidth = 240;

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#f50057',
    },
  },
});

const AdminDashboard: React.FC = () => {
  const [orgData, setOrgData] = useState<orgData | null>(null);
  const [open, setOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [cookie,setCookie,removeCookie] = useCookies(["token"]);
  const navigate = useNavigate();
  const decodedToken:DecodedToken|null = useAuth();
  if(decodedToken?.role?.toLowerCase() !== "admin"){
    console.log("Decoded token role:", decodedToken?.role);
    navigate("/login");
  }

  useEffect(() => {
    // Fetch organization data from the API or local storage
    const fetchOrgData = async () => {
      try {
        const apiRequestConfig: ApiRequestConfig = {
          endpoint: 'api/organization/allData',
          method: 'GET',  
          headers: {
            "X-Authorization": `${cookie.token}`,
          }
        };
        const response = await apiService(apiRequestConfig);
        if (response.status !== 200) {
          throw new Error('Failed to fetch organization data');
        }
        console.log("Organization data:", response.data);
        setOrgData(response.data.data);
      } catch (error) {
        console.error('Error fetching organization data:', error);
      }
    };

    fetchOrgData();
  }, []);

  
  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  
      const handleLogout = () => {
          removeCookie("token", { path: "/" });
          navigate("/login");
      }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <AppBar
          position="fixed"
          sx={{
            zIndex: (theme) => theme.zIndex.drawer + 1,
            transition: (theme) =>
              theme.transitions.create(['width', 'margin'], {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.leavingScreen,
              }),
            ...(open && {
              marginLeft: drawerWidth,
              width: `calc(100% - ${drawerWidth}px)`,
              transition: (theme) =>
                theme.transitions.create(['width', 'margin'], {
                  easing: theme.transitions.easing.sharp,
                  duration: theme.transitions.duration.enteringScreen,
                }),
            }),
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              onClick={handleDrawerOpen}
              edge="start"
              sx={{
                marginRight: 5,
                ...(open && { display: 'none' }),
              }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              Admin Dashboard
            </Typography>
          </Toolbar>
        </AppBar>
        <Drawer
          variant="permanent"
          open={open}
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
            },
          }}
        >
          <Toolbar
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              px: [1],
            }}
          >
            <IconButton onClick={handleDrawerClose}>
              <ChevronLeftIcon />
            </IconButton>
          </Toolbar>
          <Divider />
          <List>
            <ListItemButton onClick={() => setCurrentPage('dashboard')}>
              <ListItemIcon>
                <DashboardIcon />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
            <ListItemButton onClick={() => setCurrentPage('teachers')}>
              <ListItemIcon>
                <PeopleIcon />
              </ListItemIcon>
              <ListItemText primary="Teachers" />
            </ListItemButton>
            <ListItemButton onClick={() => setCurrentPage('students')}>
              <ListItemIcon>
                <SchoolIcon />
              </ListItemIcon>
              <ListItemText primary="Students" />
            </ListItemButton>
            <ListItemButton onClick={() => setCurrentPage('upload')}>
              <ListItemIcon>
                <UploadFileIcon />
              </ListItemIcon>
              <ListItemText primary="Upload Data" />
            </ListItemButton>
          </List>
          <Divider />
          <List>
            {/* <ListItemButton onClick={() => setCurrentPage('settings')}>
              <ListItemIcon>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton> */}
            <ListItemButton onClick={() =>handleLogout()}>
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </List>
        </Drawer>
        <Box
          component="main"
          sx={{
            backgroundColor: (theme) =>
              theme.palette.mode === 'light'
                ? theme.palette.grey[100]
                : theme.palette.grey[900],
            flexGrow: 1,
            height: '100vh',
            overflow: 'auto',
          }}
        >
          <Toolbar />
          <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            {currentPage === 'upload' && <FileUploader />}
            {currentPage === 'dashboard' && <Dashboard teachersCount={orgData?.teachers.length} studentsCount={orgData?.students.length}/>}
            {currentPage === 'teachers' && <TeachersList teachers={orgData?.teachers} toast={toast}/>}
            {currentPage === 'students' && <StudentsList studentData={orgData?.students} toast={toast}/>}
            {currentPage === 'settings' && <Settings />}
          </Container>
        </Box>
      </Box>
      <ToastContainer
              position="bottom-left"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
      />
    </ThemeProvider>
  );
};

export default AdminDashboard;