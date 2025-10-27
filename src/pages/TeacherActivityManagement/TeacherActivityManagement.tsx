import React, { useState, useEffect, useRef } from 'react';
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
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions,
  Paper,
  Snackbar,
  Alert,
  CircularProgress
} from '@mui/material';
import { useParams } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';
import { gapi } from 'gapi-script';
import {SelectChangeEvent} from '@mui/material/Select';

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

// Google Drive API configuration
const GOOGLE_API_KEY = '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'; // Replace with your Google API key
const GOOGLE_CLIENT_ID = '1059318018581-bt9t9b0e1lhkq0c4405fupdp4ui31i5b.apps.googleusercontent.com'; // Replace with your Google Client ID
const DISCOVERY_DOCS = ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'];
const SCOPES = 'https://www.googleapis.com/auth/drive.file';

const TeacherActivityManagement = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const [activities, setActivities] = useState<ClassroomActivityModel[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ClassroomActivityModel>({
    subject_id: Number(subjectId),
    filePath: '',
    title: '',
    description: '',
    type: 'notes',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [openGDriveDialog, setOpenGDriveDialog] = useState(false);
  const [gDriveFiles, setGDriveFiles] = useState<any[]>([]);
  const [gDriveLoading, setGDriveLoading] = useState(false);
  const [driveInitialized, setDriveInitialized] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize Google Drive API
  useEffect(() => {
    const loadGoogleDriveAPI = async () => {
      const script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.onload = () => {
        gapi.load('client:auth2', initGoogleDriveAPI);
      };
      document.body.appendChild(script);
    };

    const initGoogleDriveAPI = async () => {
      try {
        await gapi.client.init({
          apiKey: GOOGLE_API_KEY,
          clientId: GOOGLE_CLIENT_ID,
          discoveryDocs: DISCOVERY_DOCS,
          scope: SCOPES,
        });
        setDriveInitialized(true);
      } catch (error) {
        console.error('Error initializing Google Drive API', error);
        setSnackbar({
          open: true,
          message: 'Failed to initialize Google Drive integration',
          severity: 'error',
        });
      }
    };

    loadGoogleDriveAPI();
  }, []);

  // Fetch activities on component load
  useEffect(() => {
    fetchActivities();
  }, [subjectId]);

  const fetchActivities = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token'); // Assuming you store JWT in localStorage
      const response = await fetch(`/api/classroom-activities/by-subject/${subjectId}`, {
        headers: {
          'X-Authorization': token || '',
        },
      });
      
      if (!response.ok) throw new Error('Failed to fetch activities');
      
      const data = await response.json();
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
    
    const token = localStorage.getItem('token');
    const response = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'X-Authorization': token || '',
      },
      body: formData,
    });
    
    if (!response.ok) throw new Error('File upload failed');
    
    const data = await response.json();
    return data.filePath; // Assuming the backend returns the file path
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // First upload the file if selected
      let filePath = formData.filePath;
      
      if (selectedFile) {
        filePath = await uploadFileToServer(selectedFile);
      }
      
      // Then save the activity
      const activityData = {
        ...formData,
        filePath,
      };
      
      const token = localStorage.getItem('token');
      const response = await fetch('/api/classroom-activities/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Authorization': token || '',
        },
        body: JSON.stringify(activityData),
      });
      
      if (!response.ok) throw new Error('Failed to save activity');
      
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
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/classroom-activities/${id}`, {
        method: 'DELETE',
        headers: {
          'X-Authorization': token || '',
        },
      });
      
      if (!response.ok) throw new Error('Failed to delete activity');
      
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

  const openGoogleDrivePicker = async () => {
    if (!driveInitialized) {
      setSnackbar({
        open: true,
        message: 'Google Drive integration is not initialized yet',
        severity: 'error',
      });
      return;
    }

    try {
      const isSignedIn = gapi.auth2.getAuthInstance().isSignedIn.get();
      if (!isSignedIn) {
        await gapi.auth2.getAuthInstance().signIn();
      }
      
      setGDriveLoading(true);
      setOpenGDriveDialog(true);
      
      // Fetch files from Google Drive
      const response = await gapi.client.drive.files.list({
        pageSize: 30,
        fields: 'files(id, name, mimeType, webViewLink, iconLink)',
      });
      
      setGDriveFiles(response.result.files || []);
    } catch (error) {
      console.error('Error accessing Google Drive:', error);
      setSnackbar({
        open: true,
        message: 'Failed to access Google Drive',
        severity: 'error',
      });
    } finally {
      setGDriveLoading(false);
    }
  };

  const selectFileFromDrive = (file: any) => {
    // Using webViewLink as filePath for Google Drive files
    setFormData({
      ...formData,
      filePath: file.webViewLink,
    });
    setOpenGDriveDialog(false);
    setSnackbar({
      open: true,
      message: `Selected file: ${file.name}`,
      severity: 'success',
    });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Teacher Activity Management - Subject ID: {subjectId}
      </Typography>
      
      {/* Activity Creation Form */}
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Create New Activity
        </Typography>
        
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid size={{xs:12,sm:6}}>
              <TextField
                fullWidth
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                margin="normal"
              />
            </Grid>
            
            <Grid size={{xs:12,sm:6}}>
              <FormControl fullWidth margin="normal">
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
            
            <Grid size={{xs:12}}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                multiline
                rows={3}
                margin="normal"
              />
            </Grid>
            
            <Grid size={{xs:12}}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                <Button
                  component="label"
                  variant="outlined"
                  startIcon={<CloudUploadIcon />}
                >
                  Upload File
                  <input
                    type="file"
                    hidden
                    onChange={handleFileChange}
                    ref={fileInputRef}
                  />
                </Button>
                
                <Button
                  variant="outlined"
                  onClick={openGoogleDrivePicker}
                  startIcon={<DriveFileRenameOutlineIcon />}
                >
                  Select from Google Drive
                </Button>
                
                {(selectedFile || formData.filePath) && (
                  <Typography variant="body2" sx={{ ml: 2 }}>
                    {selectedFile ? selectedFile.name : 'Google Drive file selected'}
                  </Typography>
                )}
              </Box>
            </Grid>
            
            <Grid size={{xs:12}}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading || (!selectedFile && !formData.filePath)}
                sx={{ mt: 2 }}
              >
                {loading ? <CircularProgress size={24} /> : 'Save Activity'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
      
      {/* Activities List */}
      <Typography variant="h6" gutterBottom>
        Existing Activities
      </Typography>
      
      {loading && <CircularProgress />}
      
      {!loading && activities.length === 0 && (
        <Typography variant="body1">No activities found for this subject.</Typography>
      )}
      
      <Grid container spacing={3}>
        {activities.map((activity) => (
          <Grid size={{xs:12,sm:6,md:4}} key={activity.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Typography variant="h6" component="div" gutterBottom>
                    {activity.title}
                  </Typography>
                  <IconButton
                    color="error"
                    onClick={() => activity.id && handleDelete(activity.id)}
                    aria-label="delete"
                    size="small"
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
                
                <Typography variant="caption" color="text.secondary">
                  Type: {activity.type}
                </Typography>
                
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {activity.description}
                </Typography>
                
                {activity.filePath && (
                  <Button
                    href={activity.filePath}
                    target="_blank"
                    variant="outlined"
                    size="small"
                    sx={{ mt: 2 }}
                  >
                    View Attachment
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      {/* Google Drive File Selection Dialog */}
      <Dialog
        open={openGDriveDialog}
        onClose={() => setOpenGDriveDialog(false)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>Select File from Google Drive</DialogTitle>
        <DialogContent>
          {gDriveLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={2}>
              {gDriveFiles.length === 0 ? (
                <Grid size={{xs:12}}>
                  <Typography>No files found in your Google Drive.</Typography>
                </Grid>
              ) : (
                gDriveFiles.map((file) => (
                  <Grid size={{xs:12,sm:6,md:4}} key={file.id}>
                    <Card 
                      sx={{ 
                        cursor: 'pointer',
                        '&:hover': { bgcolor: 'rgba(0,0,0,0.05)' }
                      }}
                      onClick={() => selectFileFromDrive(file)}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          {file.iconLink && (
                            <img src={file.iconLink} alt="File icon" style={{ marginRight: 8 }} />
                          )}
                          <Typography variant="body1">{file.name}</Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              )}
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenGDriveDialog(false)}>Cancel</Button>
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
    </Box>
  );
};

export default TeacherActivityManagement;