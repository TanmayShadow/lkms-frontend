import React, { useState, useEffect } from 'react';
import useAuth from '@/hooks/useAuth';
import url from '@/utils/url.constants.json';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Skeleton,
  Grid,
  useTheme,
  useMediaQuery,
  Divider,
  CardHeader,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress
} from '@mui/material';
import {
  Description as NotesIcon,
  Assignment as TaskIcon,
  Quiz as TestIcon,
  Download as DownloadIcon,
  Preview as PreviewIcon,
  FilterList as FilterIcon,
  Search as SearchIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useCookies } from 'react-cookie';
import apiService from '@/utils/apiService';
import { ApiRequestConfig } from "@/types/api.types";
import ChatComponent from '@/components/ui/ChatComponent';
import { DecodedToken } from '@/types/auth.types';

// Type definitions
interface ClassroomActivity {
  id: number;
  subject_id: number;
  teacher_id: number;
  filePath: string | null;
  title: string;
  description: string;
  type: 'notes' | 'test' | 'task';
  // Additional fields that might come from the API
  teacherName?: string;
  teacherAvatar?: string;
  createdAt?: string;
}

interface ActivityApiResponse {
  success: boolean;
  activities: ClassroomActivity[];
}

// File preview supported types
const supportedPreviewTypes = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/gif',
  'text/plain',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation'
];

const getFileType = (filePath: string): string => {
  const extension = filePath.split('.').pop()?.toLowerCase() || '';
  const extensionMap: Record<string, string> = {
    'pdf': 'application/pdf',
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'png': 'image/png',
    'gif': 'image/gif',
    'txt': 'text/plain',
    'doc': 'application/msword',
    'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'xls': 'application/vnd.ms-excel',
    'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'ppt': 'application/vnd.ms-powerpoint',
    'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  };
  
  return extensionMap[extension] || 'application/octet-stream';
};

const ClassroomActivities: React.FC = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const [activities, setActivities] = useState<ClassroomActivity[]>([]);
  const [filteredActivities, setFilteredActivities] = useState<ClassroomActivity[]>([]);
  const [selectedTab, setSelectedTab] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const [previewFile, setPreviewFile] = useState<{ url: string, type: string, name: string } | null>(null);
  const [cookies] = useCookies(['token']);
  const navigate = useNavigate();
  const urlRegex = /^(https?:\/\/)?((localhost|\b[\w-]+(\.[\w-]+)+\b)(:\d{1,5})?)(\/\S*)?$/;
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  // const { subjectId } = useParams<{ subjectId: string }>();
    console.log("Classroom ID:", subjectId); // Log the classroom ID to verify it's being passed correctly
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

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true);
        const apiRequestConfig:ApiRequestConfig = {
            method: 'GET',
            endpoint: `api/classroom/activity/${subjectId}`,
            headers: {
                'X-Authorization': cookies.token
            }
        }
        const response = await apiService(apiRequestConfig);
        console.log("Get activities : ",response.data);
        if (response.data.success) {
          setActivities(response.data.data);
          setFilteredActivities(response.data.data);
        } else {
          setError('Failed to load activities');
        }
      } catch (error) {
        console.error('Error fetching classroom activities:', error);
        setError('An error occurred while fetching activities');
      } finally {
        setLoading(false);
      }
    };

    if (subjectId) {
      fetchActivities();
    }
  }, [subjectId, cookies.token]);

  useEffect(() => {
    if (selectedTab === 'all') {
      setFilteredActivities(activities);
    } else {
      setFilteredActivities(activities.filter(activity => activity.type === selectedTab));
    }
  }, [selectedTab, activities]);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: string) => {
    setSelectedTab(newValue);
  };

  const handlePreviewClick = (activity: ClassroomActivity) => {
    if (!activity.filePath) return;
    
    const fileType = getFileType(activity.filePath);
    setPreviewFile({
      url: activity.filePath,
      type: fileType,
      name: activity.title
    });
    setPreviewOpen(true);
  };

  const handleClosePreview = () => {
    setPreviewOpen(false);
    setPreviewFile(null);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'notes':
        return <NotesIcon color="primary" />;
      case 'test':
        return <TestIcon color="error" />;
      case 'task':
        return <TaskIcon color="warning" />;
      default:
        return <NotesIcon />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'notes':
        return 'primary';
      case 'test':
        return 'error';
      case 'task':
        return 'warning';
      default:
        return 'default';
    }
  };

  const renderActivityCards = () => {
    if (loading) {
      return Array.from(new Array(6)).map((_, index) => (
        <Grid size={{ xs: 12, sm:6, md:4}} key={index}>
          <Card elevation={3} sx={{ height: '100%' }}>
            <CardHeader
              avatar={<Skeleton variant="circular" width={40} height={40} />}
              title={<Skeleton width="80%" />}
              subheader={<Skeleton width="40%" />}
            />
            <CardContent>
              <Skeleton variant="rectangular" height={60} />
              <Skeleton width="60%" sx={{ mt: 2 }} />
            </CardContent>
            <CardActions>
              <Skeleton width={80} height={30} />
              <Skeleton width={80} height={30} />
            </CardActions>
          </Card>
        </Grid>
      ));
    }

    if (filteredActivities.length === 0) {
      return (
        <Grid size={{ xs: 12}}>
          <Box sx={{ textAlign: 'center', py: 5 }}>
            <Typography variant="h6" color="text.secondary">
              No activities found
            </Typography>
          </Box>
        </Grid>
      );
    }

    return filteredActivities.map((activity) => (
      <Grid size={{ xs: 12, sm:6, md:4}} key={activity.id}>
        <Card 
          elevation={3} 
          sx={{ 
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: 6
            },
            position: 'relative',
            overflow: 'visible'
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: -10,
              right: 16,
              zIndex: 1
            }}
          >
            <Chip
              icon={getActivityIcon(activity.type)}
              label={activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
              color={getActivityColor(activity.type) as any}
              size={isMobile ? "small" : "medium"}
            />
          </Box>
          
          <CardHeader
            avatar={
              <Avatar 
                src={activity.teacherAvatar} 
                alt={activity.teacherName}
              >
                {activity.teacherName ? activity.teacherName.charAt(0) : 'T'}
              </Avatar>
            }
            title={activity.title}
            subheader={activity.teacherName || `Teacher ${activity.teacher_id}`}
            titleTypographyProps={{ variant: isMobile ? 'subtitle1' : 'h6' }}
            subheaderTypographyProps={{ variant: isMobile ? 'caption' : 'body2' }}
            sx={{ pt: 3 }}
            onClick={() => {
            navigate(`/home/classroom/activity`, {replace: true, state: activity});
          }}
          />
          
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography 
              variant="body2" 
              color="text.secondary"
              sx={{
                display: 'block',
                whiteSpace: 'normal',
                wordWrap: 'break-word', // Ensures long words break into the next line
                overflowWrap: 'break-word', // Ensures proper text wrapping
                maxWidth: '100%', // Adjust as needed
                cursor:activity.type=="test"?"pointer":"default",
                color: activity.type=="test"?"#0000ff":"#333333",
                textDecorationLine: activity.type=="test"?"underline":"none",
              }}
              onClick={() => {
                if (activity.type === 'test' && urlRegex.test(activity.description)) {
                  window.location.href = activity.description;
                }
              }}
            >
              {activity.description}
            </Typography>
            
            {activity.createdAt && (
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
                Posted: {new Date(activity.createdAt).toLocaleDateString()}
              </Typography>
            )}
          </CardContent>
          
          <Divider />
          
          <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
            {activity.filePath ? (
              <>
                <Button 
                  size="small" 
                  startIcon={<PreviewIcon />}
                  onClick={() => handlePreviewClick(activity)}
                  disabled={!supportedPreviewTypes.includes(getFileType(activity.filePath!))}
                >
                  Preview
                </Button>
                <Button 
                  size="small" 
                  startIcon={<DownloadIcon />}
                  href={activity.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download
                </Button>
              </>
            ) : (
              <Typography variant="caption" color="text.secondary">
                No file attached
              </Typography>
            )}
          </CardActions>
        </Card>
        {/* <ChatComponent currentUserId={Number(decodedToken?.sub)} currentUserType={decodedToken ? decodedToken?.role.toLowerCase() : ""} onSendMessage={sendMessage} messages={messages}/> */}
      </Grid>
    ));
  };

  const renderFilePreview = () => {
    if (!previewFile) return null;

    let previewContent;
    console.log("Preview File: ",previewFile);
    console.log("Preview File Type: ",previewFile.type);
    switch (previewFile.type) {
      case 'application/pdf':
        previewContent = (
          <iframe 
            src={`${previewFile.url}#toolbar=0`} 
            width="100%" 
            height="500px" 
            title={previewFile.name}
          />
        );
        break;
      case 'image/jpeg':
      case 'image/png':
      case 'image/gif':
        previewContent = (
          <img 
            src={previewFile.url} 
            alt={previewFile.name} 
            style={{ maxWidth: '100%', maxHeight: '500px', display: 'block', margin: '0 auto' }} 
          />
        );
        break;
      case 'text/plain':
        // For text files, we'd need to fetch the content
        previewContent = (
          <iframe 
            src={previewFile.url} 
            width="100%" 
            height="500px" 
            title={previewFile.name}
          />
        );
        break;
        case 'application/vnd.ms-powerpoint':
        case 'application/vnd.openxmlformats-officedocument.presentationml.presentation':
          previewContent= (
            <iframe
              src={`https://docs.google.com/gview?url=${encodeURIComponent(previewFile.url)}&embedded=true`}
              width="100%"
              height="500px"
              style={{ border: "none" }}
            />
          );
        break;
      default:
        previewContent = (
          <Box sx={{ textAlign: 'center', p: 4 }}>
            <Typography variant="body1">
              Preview not available for this file type. Please download the file.
            </Typography>
            <Button 
              startIcon={<DownloadIcon />}
              href={previewFile.url}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ mt: 2 }}
            >
              Download
            </Button>
          </Box>
        );
    }

    return (
      <Dialog
        open={previewOpen}
        onClose={handleClosePreview}
        maxWidth="md"
        fullWidth
        fullScreen={isMobile}
      >
        <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" component="div" sx={{ pr: 6 }}>
            {previewFile.name}
          </Typography>
          <IconButton
            aria-label="close"
            onClick={handleClosePreview}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {previewContent}
        </DialogContent>
        <DialogActions>
          <Button 
            startIcon={<DownloadIcon />}
            href={previewFile.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download
          </Button>
          <Button onClick={handleClosePreview}>Close</Button>
        </DialogActions>
      </Dialog>
    );
  };
  // const renderFilePreview = () => {
  //   if (!previewFile) return null;
  
  //   const fileExtension: string = previewFile.url.split(".").pop()?.toLowerCase() || '';
  
  //   if (["ppt", "pptx"].includes(fileExtension)) {
  //     return (
  //       <iframe
  //         src={`https://docs.google.com/gview?url=${encodeURIComponent(previewFile.url)}&embedded=true`}
  //         width="100%"
  //         height="500px"
  //         style={{ border: "none" }}
  //       />
  //     );
  //   }
  
  //   return <Typography>No preview available</Typography>;
  // };
  

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="error" gutterBottom>
          {error}
        </Typography>
        <Button 
          variant="contained" 
          onClick={() => window.location.reload()}
          sx={{ mt: 2 }}
        >
          Try Again
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 4 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant={isMobile ? "h5" : "h4"} 
          component="h1" 
          gutterBottom
          sx={{ 
            fontWeight: 'bold',
            color: theme.palette.primary.main 
          }}
        >
          Classroom Activities
        </Typography>
        <Divider sx={{ mb: 2 }} />
        
        <Tabs
          value={selectedTab}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant={isMobile ? "scrollable" : "standard"}
          scrollButtons={isMobile ? "auto" : undefined}
          sx={{ 
            mb: 3,
            '.MuiTab-root': {
              minWidth: isMobile ? 'auto' : 90,
            }
          }}
        >
          <Tab label="All" value="all" icon={<FilterIcon />} iconPosition="start" />
          <Tab label="Notes" value="notes" icon={<NotesIcon />} iconPosition="start" />
          <Tab label="Tests" value="test" icon={<TestIcon />} iconPosition="start" />
          <Tab label="Tasks" value="task" icon={<TaskIcon />} iconPosition="start" />
        </Tabs>
      </Box>
      
      <Grid container spacing={3}>
        {renderActivityCards()}
      </Grid>
      
      {renderFilePreview()}
      <ChatComponent currentUserId={Number(decodedToken?.sub)} currentUserType={decodedToken ? decodedToken?.role.toLowerCase() : ""} onSendMessage={sendMessage} messages={messages}/>
      
    </Container>
  );
};

export default ClassroomActivities;