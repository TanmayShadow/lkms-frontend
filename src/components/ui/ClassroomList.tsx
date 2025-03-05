// import React, { useState } from 'react';
// import { 
//   Box, 
//   Container, 
//   Grid, 
//   Card, 
//   CardMedia, 
//   CardContent, 
//   Typography, 
//   Tabs, 
//   Tab, 
//   useMediaQuery, 
//   useTheme 
// } from '@mui/material';

// // Define the type for ClassroomModel to match your backend
// interface ClassroomModel {
//   subject_id: number;
//   subject_name: string;
//   subject_type: string;
//   teacher_id: number;
//   teacher_name: string;
//   img_blob: string;
//   semester?: string; // Add semester to group classrooms
// }

// // Mock data - replace with actual API call
// const mockClassrooms: ClassroomModel[] = [
//   {
//     subject_id: 1,
//     subject_name: 'Mathematics',
//     subject_type: 'Core',
//     teacher_id: 101,
//     teacher_name: 'Dr. Smith',
//     img_blob: 'https://example.com/math.jpg',
//     semester: 'Fall 2024'
//   },
//   {
//     subject_id: 2,
//     subject_name: 'Computer Science',
//     subject_type: 'Elective',
//     teacher_id: 102,
//     teacher_name: 'Prof. Johnson',
//     img_blob: 'https://example.com/cs.jpg',
//     semester: 'Fall 2024'
//   },
//   {
//     subject_id: 3,
//     subject_name: 'Physics',
//     subject_type: 'Core',
//     teacher_id: 103,
//     teacher_name: 'Dr. Williams',
//     img_blob: 'https://example.com/physics.jpg',
//     semester: 'Spring 2025'
//   }
// ];

// const ClassroomList: React.FC = () => {
//   const [selectedSemester, setSelectedSemester] = useState('Fall 2024');
//   const theme = useTheme();
//   const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

//   // Group classrooms by semester
//   const semesterGroups = mockClassrooms.reduce((acc, classroom) => {
//     if (classroom.semester) {
//       if (!acc[classroom.semester]) {
//         acc[classroom.semester] = [];
//       }
//       acc[classroom.semester].push(classroom);
//     }
//     return acc;
//   }, {} as Record<string, ClassroomModel[]>);

//   const semesters = Object.keys(semesterGroups);

//   const handleSemesterChange = (_event: React.SyntheticEvent, newValue: string) => {
//     setSelectedSemester(newValue);
//   };

//   return (
//     <Container maxWidth="lg" sx={{ py: 4 }}>
//       <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
//         <Tabs 
//           value={selectedSemester} 
//           onChange={handleSemesterChange}
//           variant={isSmallScreen ? 'scrollable' : 'standard'}
//           scrollButtons={isSmallScreen}
//           allowScrollButtonsMobile
//         >
//           {semesters.map((semester) => (
//             <Tab 
//               key={semester} 
//               label={semester} 
//               value={semester} 
//             />
//           ))}
//         </Tabs>
//       </Box>

//       <Grid container spacing={3}>
//         {semesterGroups[selectedSemester]?.map((classroom) => (
//           <Grid item xs={12} sm={6} md={4} key={classroom.subject_id}>
//             <Card 
//               sx={{ 
//                 height: '100%', 
//                 display: 'flex', 
//                 flexDirection: 'column',
//                 transition: 'transform 0.3s ease-in-out',
//                 '&:hover': {
//                   transform: 'scale(1.05)'
//                 }
//               }}
//             >
//               <CardMedia
//                 component="img"
//                 height="200"
//                 image={classroom.img_blob || 'https://via.placeholder.com/400x200'}
//                 alt={classroom.subject_name}
//               />
//               <CardContent sx={{ flexGrow: 1 }}>
//                 <Typography gutterBottom variant="h5" component="div">
//                   {classroom.subject_name}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   Type: {classroom.subject_type}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   Instructor: {classroom.teacher_name}
//                 </Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Container>
//   );
// };

// export default ClassroomList;


import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Card, 
  CardMedia, 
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
  img_blob: string;
  semester?: string;
  description?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
}

// Mock data - replace with actual API call
const mockClassrooms: ClassroomModel[] = [
  {
    subject_id: 1,
    subject_name: 'Advanced Mathematics',
    subject_type: 'Core',
    teacher_id: 101,
    teacher_name: 'Dr. Elena Rodriguez',
    img_blob: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    semester: 'Fall 2024',
    description: 'In-depth exploration of advanced mathematical concepts and their real-world applications.',
    difficulty: 'Advanced'
  },
  {
    subject_id: 2,
    subject_name: 'Web Development Bootcamp',
    subject_type: 'Elective',
    teacher_id: 102,
    teacher_name: 'Alex Chen',
    img_blob: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    semester: 'Fall 2024',
    description: 'Comprehensive course covering modern web development technologies and best practices.',
    difficulty: 'Intermediate'
  },
  {
    subject_id: 3,
    subject_name: 'Quantum Physics Fundamentals',
    subject_type: 'Core',
    teacher_id: 103,
    teacher_name: 'Dr. Liam Nakamura',
    img_blob: 'https://images.unsplash.com/photo-1576788901965-4896c5f0c26d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    semester: 'Spring 2025',
    description: 'Introductory course to the fascinating world of quantum mechanics and modern physics.',
    difficulty: 'Advanced'
  }
];

const ClassroomList: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState('Fall 2024');
  const [bookmarkedCourses, setBookmarkedCourses] = useState<number[]>([]);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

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

  const getDifficultyColor = (difficulty?: string) => {
    switch(difficulty) {
      case 'Beginner': return 'success';
      case 'Intermediate': return 'warning';
      case 'Advanced': return 'error';
      default: return 'default';
    }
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
        {semesterGroups[selectedSemester]?.map((classroom) => (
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
              <Tooltip title="Bookmark Course">
                <IconButton
                  onClick={() => toggleBookmark(classroom.subject_id)}
                  sx={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    zIndex: 10,
                    color: 'white',
                    background: 'rgba(0,0,0,0.5)',
                    '&:hover': {
                      background: 'rgba(0,0,0,0.7)'
                    }
                  }}
                >
                  {bookmarkedCourses.includes(classroom.subject_id) ? 
                    <BookmarkedIcon /> : <BookmarkIcon />}
                </IconButton>
              </Tooltip>
              
              <CardMedia
                component="img"
                height="200"
                image={classroom.img_blob || 'https://via.placeholder.com/400x200'}
                alt={classroom.subject_name}
                sx={{
                  filter: 'brightness(0.8)',
                  transition: 'filter 0.3s ease'
                }}
              />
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
                    color={getDifficultyColor(classroom.difficulty)} 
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
        ))}
      </Grid>
    </Container>
  );
};

export default ClassroomList;