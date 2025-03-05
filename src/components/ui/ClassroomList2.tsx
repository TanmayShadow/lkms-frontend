import React, { useState, useMemo } from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Chip,
  IconButton,
  Tooltip,
  useMediaQuery, 
  useTheme 
} from '@mui/material';
import { 
  Class as ClassIcon, 
  Person as TeacherIcon, 
  BookmarkBorder as BookmarkIcon,
  BookmarkAddedOutlined as BookmarkedIcon
} from '@mui/icons-material';

// Define the type for ClassroomModel
interface ClassroomModel {
  subject_id: number;
  subject_name: string;
  subject_type: string;
  teacher_id: number;
  teacher_name: string;
  teacher_img: string;
  semester?: string;
  description?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
}

// Color palette for dynamic backgrounds
const COLOR_PALETTES = [
  { background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)', accent: '#FFD93D' },
  { background: 'linear-gradient(135deg, #6A11CB 0%, #2575FC 100%)', accent: '#FFFFFF' },
  { background: 'linear-gradient(135deg, #FF8008 0%, #FFC837 100%)', accent: '#1E90FF' },
  { background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', accent: '#FF6347' },
  { background: 'linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%)', accent: '#00FF7F' }
];

// Mock data - replace with actual API call
const mockClassrooms: ClassroomModel[] = [
  {
    subject_id: 1,
    subject_name: 'Advanced Mathematics',
    subject_type: 'Core',
    teacher_id: 101,
    teacher_name: 'Dr. Elena Rodriguez',
    teacher_img: 'https://randomuser.me/api/portraits/women/42.jpg',
    semester: 'Sem 1 2025',
    description: 'In-depth exploration of advanced mathematical concepts and their real-world applications.',
    difficulty: 'Advanced'
  },
  {
    subject_id: 2,
    subject_name: 'Web Development Bootcamp',
    subject_type: 'Elective',
    teacher_id: 102,
    teacher_name: 'Alex Chen',
    teacher_img: 'https://randomuser.me/api/portraits/men/32.jpg',
    semester: 'Sem 1 2025',
    // description: 'Comprehensive course covering modern web development technologies and best practices.',
    // difficulty: 'Intermediate'
  },
  {
    subject_id: 3,
    subject_name: 'Quantum Physics Fundamentals',
    subject_type: 'Core',
    teacher_id: 103,
    teacher_name: 'Dr. Liam Nakamura',
    teacher_img: 'https://randomuser.me/api/portraits/men/51.jpg',
    semester: 'Spring 2025',
    // description: 'Introductory course to the fascinating world of quantum mechanics and modern physics.',
    // difficulty: 'Advanced'
  }
];

const ClassroomList2: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState('Sem 1 2025');
  const [bookmarkedCourses, setBookmarkedCourses] = useState<number[]>([]);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  // Memoized color palettes to ensure consistent colors per classroom
  const colorPalettes = useMemo(() => {
    return mockClassrooms.reduce((acc, classroom) => {
      acc[classroom.subject_id] = COLOR_PALETTES[classroom.subject_id % COLOR_PALETTES.length];
      return acc;
    }, {} as Record<number, { background: string, accent: string }>);
  }, []);

  // Group classrooms by semester
  const semesterGroups = mockClassrooms.reduce((acc, classroom) => {
    if (classroom.semester) {
      if (!acc[classroom.semester]) {
        acc[classroom.semester] = [];
      }
      acc[classroom.semester].push(classroom);
    }
    return acc;
  }, {} as Record<string, ClassroomModel[]>);

  const semesters = Object.keys(semesterGroups);

  const toggleBookmark = (subjectId: number) => {
    setBookmarkedCourses(prev => 
      prev.includes(subjectId) 
        ? prev.filter(id => id !== subjectId)
        : [...prev, subjectId]
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          mb: 4,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 2,
          p: 3,
          color: 'white',
          textAlign: 'center'
        }}
      >
        <Typography variant="h4" component="h1">
          My Classrooms
        </Typography>
      </Box>

      <Box 
        sx={{ 
          display: 'flex', 
          overflowX: 'auto', 
          mb: 3, 
          gap: 2, 
          pb: 1 
        }}
      >
        {semesters.map((semester) => (
          <Chip
            key={semester}
            label={semester}
            color={selectedSemester === semester ? 'primary' : 'default'}
            onClick={() => setSelectedSemester(semester)}
            sx={{ 
              fontSize: '0.9rem',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)'
              }
            }}
          />
        ))}
      </Box>

      <Grid container spacing={3}>
        {semesterGroups[selectedSemester]?.map((classroom) => {
          const palette = colorPalettes[classroom.subject_id];
          return (
            <Grid item xs={12} sm={6} md={4} key={classroom.subject_id}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  position: 'relative',
                  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: theme.shadows[12]
                  }
                }}
              >
                <Box
                  sx={{
                    height: 200,
                    background: palette.background,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <Tooltip title="Bookmark Course">
                    <IconButton
                      onClick={() => toggleBookmark(classroom.subject_id)}
                      sx={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        zIndex: 10,
                        color: 'white',
                        background: 'rgba(0,0,0,0.3)',
                        '&:hover': {
                          background: 'rgba(0,0,0,0.5)'
                        }
                      }}
                    >
                      {bookmarkedCourses.includes(classroom.subject_id) ? 
                        <BookmarkedIcon /> : <BookmarkIcon />}
                    </IconButton>
                  </Tooltip>

                  <Box
                    component="img"
                    src={classroom.teacher_img}
                    alt={classroom.teacher_name}
                    sx={{
                      width: 100,
                      height: 100,
                      borderRadius: '50%',
                      border: `4px solid ${palette.accent}`,
                      objectFit: 'cover',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}
                  />
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Chip 
                      icon={<ClassIcon />} 
                      label={classroom.subject_type} 
                      size="small" 
                      color="info" 
                      variant="outlined"
                    />
                    <Chip 
                      icon={<TeacherIcon />} 
                      label={classroom.teacher_name.split(' ')[1]} 
                      size="small" 
                      color="default" 
                      variant="outlined"
                    />
                  </Box>
                  <Typography gutterBottom variant="h5" component="div">
                    {classroom.subject_name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {classroom.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
};

export default ClassroomList2;