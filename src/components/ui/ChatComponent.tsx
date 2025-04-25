import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Paper, 
  Avatar, 
  Fab, 
  Drawer, 
  IconButton,
  Badge,
  Divider
} from '@mui/material';
import { 
  Send as SendIcon, 
  Close as CloseIcon, 
  Chat as ChatIcon,
  Person as PersonIcon,
  School as SchoolIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

interface Message {
  senderId: number;
  message: string;
  senderType: string;
  timestamp: string;
  senderName : string
}

interface ChatComponentProps {
  currentUserId: number;
  currentUserType: string;
  onSendMessage: (message: string) => void;
  messages: Message[];
  unreadCount?: number;
}

const StyledMessageBox = styled(Box)<{ isCurrentUser: boolean, senderType: string }>(
  ({ theme, isCurrentUser, senderType }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: isCurrentUser ? 'flex-end' : 'flex-start',
    marginBottom: theme.spacing(1),
    width: '100%',
  })
);

const MessageBubble = styled(Paper)<{ isCurrentUser: boolean, senderType: string }>(
    ({ theme, isCurrentUser, senderType }) => ({
    padding: theme.spacing(1, 2),
    borderRadius: 16,
    maxWidth: '80%',
    wordBreak: 'break-word',
    backgroundColor: isCurrentUser 
      ? theme.palette.primary.main 
      : senderType === 'Teacher' 
        ? '#faba5ff2' 
        : theme.palette.grey[200],
    color: isCurrentUser || senderType === 'Teacher' ? theme.palette.common.white : theme.palette.text.primary,
  })
);

const ChatComponent: React.FC<ChatComponentProps> = ({ 
  currentUserId, 
  currentUserType,
  onSendMessage, 
  messages,
  unreadCount = 0
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const messageEndRef = useRef<HTMLDivElement>(null);
  const [localUnreadCount, setLocalUnreadCount] = useState(unreadCount);
  console.log("Local Unread Count: ", localUnreadCount);
  
  // Scroll to bottom when messages change or when chat is opened
  useEffect(() => {
    if (isOpen) {
      messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setLocalUnreadCount(0);
    } else if (messages.length > 0 && messages[messages.length - 1].senderId !== currentUserId) {
      setLocalUnreadCount(prev => prev + 1);
    }
  }, [messages, isOpen, currentUserId]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setLocalUnreadCount(0);
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    if(date=="Invalid Date"){
        let month = `0${timestamp[1]}`.slice(0,2);
        let day = `0${timestamp[2]}`.slice(0,2);
        let hour = timestamp[3]%12;
        let minute = timestamp[4];
        let amPm = timestamp[3]>=12?"PM":"AM";
        return `${month}/${day}, ${hour}:${minute} ${amPm}`;
    }
        return date.toLocaleTimeString([], { day:'2-digit',month:'2-digit',hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      <Box sx={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}>
        <Badge badgeContent={localUnreadCount} color="error">
          <Fab 
            color="primary" 
            onClick={toggleDrawer} 
            aria-label="chat"
          >
            <ChatIcon />
          </Fab>
        </Badge>
      </Box>

      <Drawer
        anchor="right"
        open={isOpen}
        onClose={toggleDrawer}
        PaperProps={{
          sx: {
            width: { xs: '100%', sm: 350 },
            maxWidth: '100%',
            height: { xs: '100%', sm: '80%' },
            maxHeight: '100%',
            bottom: { xs: 0, sm: 20 },
            right: { xs: 0, sm: 20 },
            borderRadius: { xs: '0', sm: 2 },
            boxShadow: 3,
          }
        }}
      >
        {/* Chat Header */}
        <Box sx={{ 
          p: 2, 
          bgcolor: 'primary.main', 
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop:"3.5rem"
        }}>
          <Typography variant="h6">Classroom Chat</Typography>
          <IconButton onClick={toggleDrawer} color="inherit">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />

        {/* Messages Container */}
        <Box sx={{ 
          flexGrow: 1, 
          overflowY: 'auto', 
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          height: 'calc(100% - 130px)'
        }}>
          {messages.length === 0 ? (
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              height: '100%',
              color: 'text.secondary'
            }}>
              <Typography variant="body2">No messages yet. Start the conversation!</Typography>
            </Box>
          ) : (
            messages.map((msg, index) => {
              const isCurrentUser = msg.senderId == currentUserId;
              return (
                <StyledMessageBox 
                  key={index} 
                  isCurrentUser={isCurrentUser}
                  senderType={msg.senderType}
                >
                  <Box sx={{ 
                    display: 'flex', 
                    flexDirection: isCurrentUser ? 'row-reverse' : 'row',
                    alignItems: 'flex-end',
                    mb: 0.5,
                    gap: 1
                  }}>
                    <Avatar 
                      sx={{ 
                        width: 28, 
                        height: 28,
                        bgcolor: msg.senderType === 'teacher' ? 'warning.main' : 'primary.main'
                      }}
                    >
                      {msg.senderType === 'teacher' ? <SchoolIcon fontSize="small" /> : <PersonIcon fontSize="small" />}
                    </Avatar>
                    <MessageBubble 
                      isCurrentUser={isCurrentUser} 
                      senderType={msg.senderType}
                      elevation={1}
                    >
                      <Typography variant="body2">{msg.message}</Typography>
                    </MessageBubble>
                  </Box>
                  <Box sx={{ 
                    display: 'flex', 
                  }}>
                  <Typography 
                    variant="caption" 
                    color="text.secondary"
                    sx={{ 
                      ml: isCurrentUser ? 0 : 4,
                      mr: isCurrentUser ? 4 : 0,
                      mb: 1
                    }}
                  >
                    {msg?.senderName}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    color="text.secondary"
                    sx={{ 
                      ml: isCurrentUser ? 0 : 4,
                      mr: isCurrentUser ? 4 : 0,
                      mb: 1
                    }}
                  >
                    {formatTime(msg.timestamp)}
                  </Typography>
                  </Box>
                </StyledMessageBox>
              );
            })
          )}
          <div ref={messageEndRef} />
        </Box>

        {/* Message Input */}
        <Box sx={{ 
          p: 2, 
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          position: 'sticky',
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}>
          <TextField
            fullWidth
            size="small"
            variant="outlined"
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            multiline
            maxRows={3}
            InputProps={{
              sx: {
                borderRadius: 3
              }
            }}
          />
          <Button 
            variant="contained" 
            color="primary"
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            sx={{ borderRadius: 3, minWidth: 'auto', p: 1 }}
          >
            <SendIcon />
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default ChatComponent;