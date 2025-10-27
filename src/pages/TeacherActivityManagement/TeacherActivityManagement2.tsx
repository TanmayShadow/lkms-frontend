import React, { useState, useEffect, useRef } from 'react';
import useAuth from '@/hooks/useAuth';
import url from '@/utils/url.constants.json';
import { 
  Box, 
  TextField, 
  Button, 
  MenuItem, 
  Select, 
  FormControl, 
  InputLabel, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  IconButton,
  Paper,
  Snackbar,
  Alert,
  CircularProgress,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Chip
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import AssignmentIcon from '@mui/icons-material/Assignment';
import QuizIcon from '@mui/icons-material/Quiz';
import NotesIcon from '@mui/icons-material/Notes';
import {SelectChangeEvent} from '@mui/material/Select';
import { useCookies } from 'react-cookie';
import { ApiRequestConfig } from '@/types/api.types';
import apiService from '@/utils/apiService';
import StudentsBySubject from '@/components/ui/StudentsBySubject';
import ChatComponent from '@/components/ui/ChatComponent';
import { DecodedToken } from '@/types/auth.types';

// Types
interface ClassroomActivityModel {
  id?: number;
  subject_id: number;
  teacher_id?: number;
  filePath: string;
  title: string;
  description: string;
  type: string;
}

const TeacherActivityManagement2 = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const [activities, setActivities] = useState<ClassroomActivityModel[]>([]);
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState<ClassroomActivityModel>({
    subject_id: Number(subjectId),
    filePath: '',
    title: '',
    description: '',
    type: 'notes',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const fileInputRef = useRef<HTMLInputElement>(null);
   const navigate = useNavigate();
  const urlRegex = /^(https?:\/\/)?((localhost|\b[\w-]+(\.[\w-]+)+\b)(:\d{1,5})?)(\/\S*)?$/;

  console.log("Classroom ID:", subjectId); // Log the classroom ID to verify it's being passed correctly
  const [cookies] = useCookies();
      const token: string = cookies.token;


  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [messages, setMessages] = useState<{ senderId: number; message: string,senderType:string,timestamp:string,senderName:string }[]>([]);
  const [newMessage, setNewMessage] = useState("");
  let decodedToken: DecodedToken | null = useAuth();

  useEffect( () => {
      const fetchData = async () => {
          const apiRequestConfig:ApiRequestConfig={
              endpoint: 'api/chat/'+subjectId,//classroom id
              method: 'GET',
              headers: {
                  "X-Authorization": token
              }
          };

          const response = await apiService(apiRequestConfig);
          if(response.data.success){
              console.log("Response Data : ",response.data);
              setMessages(response.data.data);
          }
      }

      fetchData();

      const ws = new WebSocket(`${url.CHAT_WEBSOCKET}/chat?classroomId=${subjectId}&token=${token}`);

      ws.onopen = () => console.log("Connected to WebSocket");
      ws.onmessage = (event) => {
          const msg = JSON.parse(event.data);
          setMessages((prev) => [...prev, msg]);
      };
      ws.onclose = () => console.log("WebSocket closed");

      setSocket(ws);

      return () => {
          ws.close();
      };
  }, []);

  const  getLocalISODateTime = ()=> {
    const now = new Date();
  
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
  
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
  }
  

  const sendMessage = (message:string) => {
      if (socket && message.trim()) {
          const messageData = {
              senderId: decodedToken?.sub,  // Replace with logged-in user ID
              senderType: decodedToken?.role,
              message: message,
              classroomId: subjectId, // Replace with actual classroom ID
              timestamp: getLocalISODateTime(),
              senderName:decodedToken?.name
          };
          socket.send(JSON.stringify(messageData));
          setNewMessage("");
      }
  };



  // Fetch activities on component load
  useEffect(() => {
    fetchActivities();
  }, [subjectId]);

  const fetchActivities = async () => {
    setLoading(true);
    try {
      const token = cookies.token; // Assuming you store JWT in localStorage
      const validateTeacher:ApiRequestConfig = {
        endpoint: 'api/user/isTeacher',
        method: 'GET',
        headers: {
          'X-Authorization': token || '',
        }
      };
      const validationResponse = await apiService(validateTeacher);
      if(!validationResponse.data.success){
        navigate(`/home/classroom/${subjectId}`);
      }
      const apiRequestConfig:ApiRequestConfig = {
        endpoint: `api/classroom/activity/${subjectId}`,
        method: 'GET',
        headers: {
          'X-Authorization': token || '',
        }
      };
      const response = await apiService(apiRequestConfig);
      
      // if (!response.success) {
      //   navigate(`/not found`);
      //   throw new Error('Failed to fetch activities');
      // }
      console.log("Get Classroom Activities",response.data);
      const data = await response.data;
      setActivities(data.data || []);
    } catch (error) {
      console.error('Error fetching activities:', error);
      setSnackbar({
        open: true,
        message: 'Failed to load activities',
        severity: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name as string]: value,
    });
  };
  const handleSelectChange = (e: SelectChangeEvent<string>) => {
      const { name, value } = e.target;
      setFormData({
        ...formData,
        [name as string]: value,
      });
    };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const uploadFileToServer = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const token = cookies.token;
    const apiRequestConfig:ApiRequestConfig = {
      endpoint: 'api/upload',
        method: 'POST',
        headers: {
          'X-Authorization': token || '',
          'Content-Type': 'multipart/form-data',
        },
        body: formData
    };
    const response = await apiService(apiRequestConfig);
    
    if (!response.success) throw new Error('File upload failed');
    
    const data = response.data;
    return data.data.filePath; // Assuming the backend returns the file path
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    try {
      // First upload the file if selected
      let filePath = formData.filePath;
      
      if (selectedFile) {
        filePath = await uploadFileToServer(selectedFile);
        console.log("File Path",filePath);
      }
      
      // Then save the activity
      const activityData = {
        ...formData,
        filePath,
      };
      console.log("Activity Data",activityData);
      
      const token = cookies.token;
      const apiRequestConfig:ApiRequestConfig = {
        endpoint: 'api/classroom/activity/save',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Authorization': token || '',
        },
        body: JSON.stringify(activityData),
      };
        const response = await apiService(apiRequestConfig);

      
      if (!response.success) throw new Error('Failed to save activity');
      
      // Reset form and refresh activities
      setFormData({
        subject_id: Number(subjectId),
        filePath: '',
        title: '',
        description: '',
        type: 'notes',
      });
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      
      setSnackbar({
        open: true,
        message: 'Activity saved successfully',
        severity: 'success',
      });
      
      setOpenDialog(false);
      fetchActivities();
    } catch (error) {
      console.error('Error saving activity:', error);
      setSnackbar({
        open: true,
        message: 'Failed to save activity',
        severity: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this activity?')) return;
    
    setLoading(true);
    try {
      const token = cookies.token;
      const apiRequestConfig:ApiRequestConfig = {
        endpoint: `api/classroom/activity/${id}`,
        method: 'DELETE',
        headers: {
          'X-Authorization': token || '',
        }
        };
        const response = await apiService(apiRequestConfig);
      
      if (!response.data.success) throw new Error('Failed to delete activity');
      
      setSnackbar({
        open: true,
        message: 'Activity deleted successfully',
        severity: 'success',
      });
      
      fetchActivities();
    } catch (error) {
      console.error('Error deleting activity:', error);
      setSnackbar({
        open: true,
        message: 'Failed to delete activity',
        severity: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const getActivityTypeIcon = (type: string) => {
    switch (type) {
      case 'notes':
        return <NotesIcon />;
      case 'test':
        return <QuizIcon />;
      case 'task':
        return <AssignmentIcon />;
      default:
        return <NotesIcon />;
    }
  };

  const renderEmptyState = () => (
    <Paper sx={{ p: 4, textAlign: 'center', mt: 4 }}>
      <Typography variant="h6" color="textSecondary" gutterBottom>
        No activities found
      </Typography>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
        Create your first classroom activity by clicking the button below
      </Typography>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={() => setOpenDialog(true)}
      >
        Create Activity
      </Button>
    </Paper>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          Classroom Activities
        </Typography>
        <Fab 
          color="primary" 
          aria-label="add"
          onClick={() => setOpenDialog(true)}
        >
          <AddIcon />
        </Fab>
      </Box>
      
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      )}
      
      {!loading && activities.length === 0 && renderEmptyState()}
      
      {!loading && activities.length > 0 && (
        <Grid container spacing={3}>
          {activities.map((activity) => (
            <Grid size={{ xs: 12,sm:6,md:4}} key={activity.id}>
              <Card sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 6
                }
              }}>
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Chip 
                      icon={getActivityTypeIcon(activity.type)}
                      label={activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                      color={activity.type === 'notes' ? 'primary' : activity.type === 'test' ? 'error' : 'success'}
                      size="small"
                    />
                    <IconButton
                      color="error"
                      onClick={() => activity.id && handleDelete(activity.id)}
                      aria-label="delete"
                      size="small"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                  
                  <Typography variant="h6" component="div" gutterBottom>
                    {activity.title}
                  </Typography>
                  
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    sx={{ 
                      mt: 1, 
                      mb: 2, 
                      flex: 1,
                      overflowWrap: "break-word",
                      cursor:activity.type=="test"?"pointer":"default",
                      color: activity.type=="test"?"#0000ff":"#333333",
                      textDecorationLine: activity.type=="test"?"underline":"none",
                    }}
                    onClick={() => {
                      if (activity.type === 'test' && urlRegex.test(activity.description)) {
                        navigate(`/mcq/dashboard/${activity.description.split("/").pop()}`,{replace:true});
                      }
                    }}
                    >
                    {activity.description}
                  </Typography>
                  
                  {activity.filePath && (
                    <Button
                      href={activity.filePath}
                      target="_blank"
                      variant="outlined"
                      size="small"
                      startIcon={<CloudUploadIcon />}
                      sx={{ mt: 'auto', alignSelf: 'flex-start' }}
                    >
                      View Attachment
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      
      {/* Create Activity Dialog */}
      <Dialog 
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Create New Activity</Typography>
            <IconButton onClick={() => setOpenDialog(false)} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <Divider />
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12}}>
              <TextField
                fullWidth
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </Grid>
            
            <Grid size={{ xs: 12}}>
              <FormControl fullWidth>
                <InputLabel>Activity Type</InputLabel>
                <Select
                  name="type"
                  value={formData.type}
                  label="Activity Type"
                  onChange={handleSelectChange}
                  required
                >
                  <MenuItem value="notes">Notes</MenuItem>
                  <MenuItem value="test">Test</MenuItem>
                  <MenuItem value="task">Task</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid size={{ xs: 12}}>
              <TextField
                fullWidth
                label={formData.type=="test"?"Test Link":"Description"}
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                multiline={formData.type!="test"}
                rows={4}
                error={(formData.type==="test" && !urlRegex.test(formData.description))}
                helperText={(formData.type==="test" && !urlRegex.test(formData.description)) && "Incorrect test URL"}
              />
            </Grid>
            
            <Grid size={{ xs: 12}}>
              <Button
                component="label"
                variant="outlined"
                startIcon={<CloudUploadIcon />}
                fullWidth
              >
                Upload File (Optional)
                <input
                  type="file"
                  hidden
                  onChange={handleFileChange}
                  ref={fileInputRef}
                />
              </Button>
              {selectedFile && (
                <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body2" noWrap sx={{ maxWidth: '80%' }}>
                    {selectedFile.name}
                  </Typography>
                  <IconButton size="small" onClick={() => {
                    setSelectedFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
              )}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setOpenDialog(false)} variant="outlined">
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            color="primary"
            disabled={loading || !formData.title || !formData.description || (formData.type=="test" && !urlRegex.test(formData.description))}
          >
            {loading ? <CircularProgress size={24} /> : 'Create Activity'}
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
      <StudentsBySubject subjectId={Number(subjectId)}/>
      <ChatComponent currentUserId={Number(decodedToken?.sub)} currentUserType={decodedToken ? decodedToken?.role.toLowerCase():""} onSendMessage={sendMessage} messages={messages}/>
        
    </Box>
  );
};

export default TeacherActivityManagement2;