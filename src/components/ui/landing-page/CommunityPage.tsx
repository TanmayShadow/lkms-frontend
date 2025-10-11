// src/pages/CommunityPage.tsx

import React, { useState, useMemo, ReactNode } from 'react';
import {
  Container, Box, Typography, Paper, Divider, Chip, Button, Stack, TextField,
  InputAdornment, Tabs, Tab, Avatar, List, ListItem, ListItemAvatar, ListItemText,
  Grid, Dialog, DialogTitle, DialogContent, DialogActions, Skeleton, Tooltip,
  IconButton
} from '@mui/material';

// --- Import Icons ---
import SearchIcon from '@mui/icons-material/Search';
import CreateIcon from '@mui/icons-material/Create';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import NewReleasesIcon from '@mui/icons-material/NewReleases';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbUpIcon from '@mui/icons-material/ThumbUp'; // Filled icon
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import EventIcon from '@mui/icons-material/Event';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'; // Trophy icon
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import Footer from './Footer';

// --- Type Definitions ---
type AuthorRole = 'user' | 'moderator' | 'admin';
interface DiscussionThread {
    id: number;
    author: string;
    authorRole: AuthorRole;
    avatar: string;
    title: string;
    tags: string[];
    upvotes: number;
    replies: number;
    time: string;
    isUpvoted: boolean; // For tracking user interaction
}
interface SidebarWidgetProps { title: string; children: ReactNode; }

// --- Mock Data (More detailed for functionality) ---
const initialThreads: DiscussionThread[] = [
    { id: 1, author: 'Anjali Mehta', authorRole: 'admin', avatar: '/assets/images/team/anjali-mehta.jpg', title: 'Best practices for using the AI Career Roadmap tool?', tags: ['AI Tools', 'Career Guidance'], upvotes: 128, replies: 15, time: '2 hours ago', isUpvoted: false },
    { id: 2, author: 'Rohan Verma', authorRole: 'admin', avatar: '/assets/images/team/rohan-verma.jpg', title: 'Feature Request: Dark mode for the virtual classroom', tags: ['Feature Request', 'Virtual Classroom'], upvotes: 92, replies: 22, time: '1 day ago', isUpvoted: true },
    { id: 3, author: 'Priya Sharma', authorRole: 'admin', avatar: '/assets/images/team/priya-sharma.jpg', title: 'How to export quiz results to a CSV file?', tags: ['Quizzes', 'Data Export'], upvotes: 45, replies: 6, time: '3 days ago', isUpvoted: false },
    { id: 4, author: 'Alex Johnson', authorRole: 'user', avatar: '/assets/images/default_user.png', title: 'Getting a "Permission Denied" error when creating a journal entry', tags: ['Bug Report', 'Journals'], upvotes: 5, replies: 0, time: '5 hours ago', isUpvoted: false },
    { id: 5, author: 'Sam Lee', authorRole: 'user', avatar: '/assets/images/default_user.png', title: 'Ideas for collaborative projects in the virtual classroom?', tags: ['Collaboration', 'Virtual Classroom'], upvotes: 77, replies: 11, time: '8 hours ago', isUpvoted: false },
];

// --- Helper Components ---
const SidebarWidget = ({ title, children }: SidebarWidgetProps) => (
    <Paper variant="outlined" sx={{ p: 2, borderRadius: '12px' }}><Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>{title}</Typography><Divider /><Box sx={{ pt: 2 }}>{children}</Box></Paper>
);

// --- Main Page Component ---
const CommunityPage = () => {
    const [threads, setThreads] = useState<DiscussionThread[]>(initialThreads);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [newPost, setNewPost] = useState({ title: '', tags: '' });

    // Simulate initial data loading
    React.useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    const filteredThreads = useMemo(() => {
        let filtered = threads.filter(thread => 
            thread.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
            thread.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        );

        switch (activeTab) {
            case 1: // Popular
                return filtered.sort((a, b) => b.upvotes - a.upvotes);
            case 2: // Unanswered
                return filtered.filter(t => t.replies === 0);
            case 0: // Latest (default)
            default:
                return filtered; // Assuming initial data is latest first
        }
    }, [threads, searchQuery, activeTab]);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => setActiveTab(newValue);
    const handleUpvote = (id: number) => {
        setThreads(threads.map(t => t.id === id ? { ...t, upvotes: t.isUpvoted ? t.upvotes - 1 : t.upvotes + 1, isUpvoted: !t.isUpvoted } : t));
    };
    const handleOpenDialog = () => setDialogOpen(true);
    const handleCloseDialog = () => setDialogOpen(false);
    const handleSubmitPost = () => {
        const newThread: DiscussionThread = {
            id: threads.length + 1,
            author: 'You',
            authorRole: 'user',
            avatar: '/assets/images/default_user.png',
            title: newPost.title,
            tags: newPost.tags.split(',').map(tag => tag.trim()),
            upvotes: 0,
            replies: 0,
            time: 'just now',
            isUpvoted: false,
        };
        setThreads([newThread, ...threads]); // Add new post to the top
        setNewPost({ title: '', tags: '' });
        handleCloseDialog();
    };

    const popularTags = useMemo(() => {
        const tagCount: { [key: string]: number } = {};
        threads.forEach(thread => {
            thread.tags.forEach(tag => {
                tagCount[tag] = (tagCount[tag] || 0) + 1;
            });
        });
        return Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    }, [threads]);

    return (
        <><Box sx={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
            {/* Hero Section */}
            <Box sx={{ background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)', py: { xs: 8, md: 10 } }}>
                <Container maxWidth="md">
                    <Typography variant="h2" component="h1" sx={{ fontWeight: 800, color: 'white', textAlign: 'center', mb: 2 }}>Community Hub</Typography>
                    <Typography variant="h6" sx={{ color: '#cbd5e1', textAlign: 'center', mb: 4 }}>Ask questions, share knowledge, and connect with fellow innovators.</Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ maxWidth: '700px', mx: 'auto' }}>
                        <TextField fullWidth variant="outlined" placeholder="Search discussions by keyword or tag..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>, sx: { backgroundColor: 'white', borderRadius: '8px' } }} />
                        <Button variant="contained" size="large" startIcon={<CreateIcon />} onClick={handleOpenDialog} sx={{ background: 'linear-gradient(45deg, #4caf50 30%, #8bc34a 90%)', py: 1.5, px: 4, whiteSpace: 'nowrap' }}>Ask Question</Button>
                    </Stack>
                </Container>
            </Box>

            {/* Main Content Area */}
            <Container maxWidth="xl" sx={{ py: 5 }}>
                <Grid container spacing={4}>
                    {/* Discussion Feed */}
                    <Grid item xs={12} md={8}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}><Tabs value={activeTab} onChange={handleTabChange}>
                            <Tab icon={<NewReleasesIcon />} iconPosition="start" label="Latest" />
                            <Tab icon={<WhatshotIcon />} iconPosition="start" label="Popular" />
                            <Tab icon={<HelpOutlineIcon />} iconPosition="start" label="Unanswered" />
                        </Tabs></Box>
                        <Stack spacing={2}>
                            {isLoading ? (
                                Array.from(new Array(3)).map((_, index) => <Paper key={index} variant="outlined" sx={{ p: 2.5, borderRadius: '12px' }}><Stack direction="row" spacing={2}><Skeleton variant="circular" width={40} height={40} /><Box sx={{ flex: 1 }}><Skeleton variant="text" height={30} width="80%" /><Skeleton variant="text" height={20} width="40%" /></Box></Stack></Paper>)
                            ) : filteredThreads.length > 0 ? (
                                filteredThreads.map((thread) => (
                                    <Paper key={thread.id} variant="outlined" sx={{ p: 2.5, borderRadius: '12px', transition: 'all 0.2s', '&:hover': { borderColor: 'primary.main', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' } }}>
                                        <Stack direction="row" spacing={2}>
                                            <Avatar src={thread.avatar} alt={thread.author} />
                                            <Box sx={{ flexGrow: 1 }}>
                                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>{thread.title}</Typography>
                                                <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap" useFlexGap>
                                                    {thread.authorRole !== 'user' && <Chip icon={<AdminPanelSettingsIcon />} label={thread.authorRole} size="small" color="primary" variant="outlined" />}
                                                    {thread.tags.map(tag => <Chip key={tag} label={tag} size="small" />)}
                                                </Stack>
                                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                                    <Typography variant="body2" color="text.secondary">by {thread.author} • {thread.time}</Typography>
                                                    <Stack direction="row" spacing={2.5} color="text.secondary">
                                                        <Tooltip title="Upvote"><IconButton size="small" onClick={() => handleUpvote(thread.id)}>{thread.isUpvoted ? <ThumbUpIcon color="primary" sx={{ fontSize: 18 }} /> : <ThumbUpOutlinedIcon sx={{ fontSize: 18 }} />}</IconButton></Tooltip>
                                                        <Typography variant="body2" sx={{ fontWeight: 500, display: 'flex', alignItems: 'center' }}>{thread.upvotes}</Typography>
                                                        <Stack direction="row" alignItems="center" spacing={0.5}><ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 18 }} /> <Typography variant="body2">{thread.replies}</Typography></Stack>
                                                    </Stack>
                                                </Stack>
                                            </Box>
                                        </Stack>
                                    </Paper>
                                ))
                            ) : (
                                <Paper variant="outlined" sx={{ p: 4, textAlign: 'center', borderRadius: '12px' }}><Typography color="text.secondary">No discussions found. Try adjusting your search or filter.</Typography></Paper>
                            )}
                        </Stack>
                    </Grid>

                    {/* Sidebar */}
                    <Grid item xs={12} md={4}><Stack spacing={3}>
                        <SidebarWidget title="Top Contributors"><List>
                            {[{ name: 'Rohan Verma', points: 1250, avatar: '/assets/images/team/rohan-verma.jpg' }, { name: 'Anjali Mehta', points: 980, avatar: '/assets/images/team/anjali-mehta.jpg' }].map((user, index) => (
                                <ListItem key={user.name} disablePadding sx={{ mb: 1 }}><ListItemAvatar><Avatar src={user.avatar} /></ListItemAvatar><ListItemText primary={user.name} secondary={`${user.points} points`} /><EmojiEventsIcon color={index === 0 ? "warning" : "disabled"} /></ListItem>
                            ))}
                        </List></SidebarWidget>
                        <SidebarWidget title="Popular Tags"><Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>{popularTags.map(([tag, count]) => <Chip key={tag} icon={<LocalOfferOutlinedIcon />} label={`${tag} (${count})`} onClick={() => setSearchQuery(tag)} variant="outlined" />)}</Stack></SidebarWidget>
                        <SidebarWidget title="Upcoming Events"><List>
                            {[{ title: 'Live Q&A: Advanced AI Features', date: `Saturday, October 25, 2025` }, { title: 'Webinar: The Future of Assessments', date: `Wednesday, November 5, 2025` }].map(event => (
                                <ListItem key={event.title} disablePadding sx={{ mb: 1 }}><ListItemAvatar><Avatar><EventIcon /></Avatar></ListItemAvatar><ListItemText primary={event.title} secondary={event.date} /></ListItem>
                            ))}
                        </List><Button variant="outlined" fullWidth sx={{ mt: 1 }}>View All Events</Button></SidebarWidget>
                    </Stack></Grid>
                </Grid>
            </Container>

            {/* New Post Dialog */}
            <Dialog open={dialogOpen} onClose={handleCloseDialog} fullWidth maxWidth="sm">
                <DialogTitle sx={{ fontWeight: 700 }}>Ask a New Question</DialogTitle>
                <DialogContent><Stack spacing={2} sx={{ pt: 1 }}>
                    <TextField label="Title" placeholder="Be specific and imagine you’re asking a question to another person" value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} />
                    <TextField label="Tags" placeholder="Add up to 5 tags to describe what your question is about (e.g., career-guidance, bug-report)" value={newPost.tags} onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })} />
                </Stack></DialogContent>
                <DialogActions sx={{ p: 3 }}><Button onClick={handleCloseDialog}>Cancel</Button><Button variant="contained" onClick={handleSubmitPost} disabled={!newPost.title}>Post Question</Button></DialogActions>
            </Dialog>
        </Box><Footer /></>
    );
};

export default CommunityPage;