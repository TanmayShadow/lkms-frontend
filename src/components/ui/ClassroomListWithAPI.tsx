import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
    Box,
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Chip,
    CircularProgress,
    useTheme,
    useMediaQuery,
    Stack,
    Skeleton
} from '@mui/material';
import {
    Class as ClassIcon,
    Person as TeacherIcon,
    MenuBook as SubjectIcon
} from '@mui/icons-material';
import { ApiRequestConfig } from '@/types/api.types';
import { getCookie } from '@/utils/commonService';
import apiService from '@/utils/apiService';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';
import { DecodedToken } from '@/types/auth.types';
import default_user from '../../assets/default_user.jpg';

// Interfaces (kept the same as original)
interface Semester {
    semId: number;
    sem_id: number;
    sem: number;
    year: number;
    classTeacher: number;
    teacherName: string;
    classTeacherImg: string;
}

interface Classroom {
    subject_id: number;
    subject_name: string;
    subject_type: string;
    teacher_id: number;
    teacher_name: string;
    img_blob: string;
}

interface TeacherClassroom {
    id: number;
    code: string;
    name: string;
    type: number;
    sem: string;
}

interface TeacherSemester {
    semId: number;
    sem: number;
    year: number;
}

interface SemestersResponse {
    semesters: Semester[];
    isSuccess: boolean;
}

interface ClassroomsResponse {
    success: boolean;
    classrooms: Classroom[];
}

// Enhanced color palette with more contrast and accessibility
const COLOR_PALETTES = [
    { background: 'linear-gradient(135deg, #3494E6 0%, #EC6EAD 100%)', accent: '#FFFFFF' },
    { background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', accent: '#FFFFFF' },
    { background: 'linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%)', accent: '#FFFFFF' },
    { background: 'linear-gradient(135deg, #FF8008 0%, #FFC837 100%)', accent: '#FFFFFF' },
    { background: 'linear-gradient(135deg, #007991 0%, #78FFD6 100%)', accent: '#000000' }
];

const SemesterClassroomList: React.FC = () => {
    const [semesters, setSemesters] = useState<Semester[]>([]);
    const [teacherSemester, setTeacherSemester] = useState<TeacherSemester[]>([]);
    const [selectedSemester, setSelectedSemester] = useState<Semester | null>(null);
    const [selectedTeacherSemester, setSelectedTeacherSemester] = useState<TeacherSemester>();
    const [classrooms, setClassrooms] = useState<Classroom[]>([]);
    const [teacherClassroom, setTeacherClassroom] = useState<TeacherClassroom[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
    const isMediumScreen = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    const [cookies] = useCookies();
    const token: string = cookies.token;
    const [isTeacher, setIsTeacher] = useState<boolean>(false);
    let decodedToken: DecodedToken | null = useAuth();
    useEffect(() => {
        if (decodedToken?.role.toUpperCase().includes("TEACHER")) {
            setIsTeacher(true);
        }
    }, [decodedToken]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSemesters = async () => {
            try {
                const apiRequestConfig: ApiRequestConfig = {
                    endpoint: 'student/semesters',
                    method: 'GET',
                    headers: {
                        "X-Authorization": token
                    }
                };
                const response = await apiService(apiRequestConfig);
                if (response.data.isSuccess) {
                    console.log("Is Teacher Before : ",isTeacher);
                    if (isTeacher) {
                        setTeacherSemester(response.data.semesters);
                        if (response.data.semesters.length > 0) {
                            setSelectedTeacherSemester(response.data.semesters[0]);
                        }
                    }
                    else {
                        setSemesters(response.data.semesters);
                        if (response.data.semesters.length > 0) {
                            setSelectedSemester(response.data.semesters[0]);
                        }
                    }
                } else {
                    setError('Classroom not allocated yet!');
                }
            } catch (error) {
                console.error('Error fetching semesters:', error);
                setError('An error occurred while fetching semesters');
            }
        };

        fetchSemesters();
    }, [isTeacher]);

    useEffect(() => {
        const fetchClassrooms = async () => {
            if (!selectedSemester && !selectedTeacherSemester) return;

            try {
                setLoading(true);
                console.log("Selected Semester: ", selectedSemester);
                console.log("Selected Teacher Semester: ", selectedTeacherSemester);
                const apiRequestConfig: ApiRequestConfig = {
                    endpoint: `classroom/semesters/${isTeacher?(selectedTeacherSemester ? selectedTeacherSemester?.semId : selectedSemester?.semId):selectedSemester?.sem_id}`,
                    method: 'GET',
                    headers: {
                        "X-Authorization": token
                    }
                };
                const response = await apiService(apiRequestConfig);
                if (response.data.success) {
                    if (isTeacher) {
                        setTeacherClassroom(response.data.classrooms);
                    }
                    else {
                        setClassrooms(response.data.classrooms);
                    }
                } else {
                    setError('Classroom not created yet!');
                }
            } catch (error) {
                console.error('Error fetching classrooms:', error);
                setClassrooms([]);
                setError('An error occurred while fetching classrooms');
            } finally {
                setLoading(false);
            }
        };

        fetchClassrooms();
    }, [selectedSemester,selectedTeacherSemester]);

    const formatSemesterDisplay = (semester: Semester) => {
        return `Semester ${semester.sem} (${semester.year})`;
    };

    const formatTeacherSemesterDisplay = (semester: TeacherSemester) => {
        return `Semester ${semester.sem} (${semester.year})`;
    };

    const colorPalettes = useMemo(() => {
        return classrooms.reduce((acc, classroom) => {
            acc[classroom.subject_id] = COLOR_PALETTES[classroom.subject_id % COLOR_PALETTES.length];
            return acc;
        }, {} as Record<number, { background: string, accent: string }>);
    }, [classrooms]);

    if (error) {
        return (
            <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
                <Typography variant="h6" color="error">
                    {error}
                </Typography>
            </Container>
        );
    }

    return (
        <Container
            maxWidth="xl"
            sx={{
                py: { xs: 2, sm: 4 },
                px: { xs: 1, sm: 2, md: 4 }
            }}
            style={{ width: "69vw", marginLeft: "-8%" }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    mb: { xs: 2, sm: 4 },
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: 3,
                    p: { xs: 2, sm: 3 },
                    color: 'white',
                }}
            >
                <Typography
                    variant={isSmallScreen ? "h5" : "h4"}
                    component="h1"
                    sx={{
                        mb: 2,
                        textAlign: 'center',
                        fontWeight: 600
                    }}
                >
                    My Classrooms
                </Typography>
                {!isTeacher && selectedSemester && (
                    <Stack
                        direction={isSmallScreen ? "column" : "row"}
                        alignItems="center"
                        spacing={2}
                        sx={{ textAlign: 'center' }}
                    >
                        {/* <Box
                            component="img"
                            src={selectedSemester.classTeacherImg}
                            alt={selectedSemester.teacherName}
                            sx={{
                                width: { xs: 40, sm: 50 },
                                height: { xs: 40, sm: 50 },
                                borderRadius: '50%',
                                objectFit: 'cover',
                                border: '2px solid white'
                            }}
                        />
                        <Typography
                            variant={isSmallScreen ? "body2" : "subtitle1"}
                        >
                            Class Teacher: {selectedSemester.teacherName}
                        </Typography> */}
                    </Stack>
                )}
                {isTeacher && selectedTeacherSemester && (
                    <Stack
                        direction={isSmallScreen ? "column" : "row"}
                        alignItems="center"
                        spacing={2}
                        sx={{ textAlign: 'center' }}
                    >
                    </Stack>
                )}
            </Box>

            <Box
                sx={{
                    display: 'flex',
                    overflowX: 'auto',
                    mb: 3,
                    gap: { xs: 1, sm: 2 },
                    pb: 1,
                    scrollbarWidth: 'thin',
                    '&::-webkit-scrollbar': {
                        height: '6px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        backgroundColor: 'rgba(0,0,0,0.2)',
                        borderRadius: '3px',
                    }
                }}
            >
                {
                !isTeacher ? semesters.map((semester) => (
                    console.log("selectedSemester.sem_id : ",selectedSemester?.sem_id),
                    console.log("semester.sem_id : ",semester.sem_id),
                    <Chip
                        key={semester.sem_id}
                        label={formatSemesterDisplay(semester)}
                        color={selectedSemester?.sem_id === semester.sem_id? 'primary' : 'default'}
                        onClick={() => setSelectedSemester(semester)}
                        sx={{
                            fontSize: { xs: '0.7rem', sm: '0.9rem' },
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                transform: 'scale(1.05)'
                            }
                        }}
                    />
                )):
                teacherSemester.map((semester) => (
                    console.log("inside teacher semester"),
                    console.log(`${selectedTeacherSemester?.semId} === ${semester.semId}`),
                    <Chip
                        key={semester.semId}
                        label={formatTeacherSemesterDisplay(semester)}
                        color={selectedTeacherSemester?.semId === semester.semId ? 'primary' : 'default'}
                        onClick={() => setSelectedTeacherSemester(semester)}
                        sx={{
                            fontSize: { xs: '0.7rem', sm: '0.9rem' },
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                transform: 'scale(1.05)'
                            }
                        }}
                    />
                ))}
            </Box>

            {loading ? (
                <Grid container spacing={3}>
                    {[...Array(6)].map((_, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                            <Skeleton
                                variant="rectangular"
                                width="100%"
                                height={300}
                                sx={{ borderRadius: 2 }}
                            />
                        </Grid>
                    ))}
                </Grid>
            ) : (
                <Grid container spacing={3}>
                    {!isTeacher && classrooms.map((classroom) => {
                        const palette = COLOR_PALETTES[classroom.subject_id % COLOR_PALETTES.length];
                        return (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={classroom.subject_id}>
                                <Card
                                    sx={{
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                                        '&:hover': {
                                            transform: 'translateY(-10px)',
                                            boxShadow: theme.shadows[12]
                                        },
                                        borderRadius: 3
                                    }}
                                >
                                    <Box
                                        sx={{
                                            height: { xs: 150, sm: 200 },
                                            background: palette.background,
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            position: 'relative',
                                            p: 2
                                        }}
                                        onClick={() => navigate(`/home/classroom/${classroom.subject_id}`)}
                                    >
                                        {/* {{console.log("Teacher Img : ",classroom.img_blob);}} */}
                                        <Box
                                            component="img"
                                            src={classroom.img_blob? classroom.img_blob:default_user}
                                            alt={classroom.teacher_name}
                                            sx={{
                                                width: { xs: 80, sm: 100 },
                                                height: { xs: 80, sm: 100 },
                                                borderRadius: '50%',
                                                border: `4px solid ${palette.accent}`,
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </Box>
                                    <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 2 } }}>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            sx={{ mb: 1 }}
                                        >
                                            <Chip
                                                icon={<ClassIcon />}
                                                label={classroom.subject_type}
                                                size={isSmallScreen ? "small" : "medium"}
                                                color="info"
                                                variant="outlined"
                                            />
                                            <Chip
                                                icon={<TeacherIcon />}
                                                label={classroom.teacher_name}
                                                size={isSmallScreen ? "small" : "medium"}
                                                color="default"
                                                variant="outlined"
                                            />
                                        </Stack>
                                        <Typography
                                            gutterBottom
                                            variant={isSmallScreen ? "h6" : "h5"}
                                            component="div"
                                        >
                                            {classroom.subject_name}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        );
                    })}
                    {
                        isTeacher && teacherClassroom.map((classroom) => {
                            const palette = COLOR_PALETTES[classroom.id % COLOR_PALETTES.length];
                            return (
                                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={classroom.id}>
                                    <Card
                                        sx={{
                                            height: '100%',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                                            '&:hover': {
                                                transform: 'translateY(-10px)',
                                                boxShadow: theme.shadows[12]
                                            },
                                            borderRadius: 3
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                height: { xs: 150, sm: 200 },
                                                background: palette.background,
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                position: 'relative',
                                                p: 2
                                            }}
                                            onClick={() => navigate(`/teacher/classroom/${classroom.id}`)}
                                        >
                                            {/* <Box
                                            component="img"
                                            src={classroom.img_blob}
                                            alt={classroom.teacher_name}
                                            sx={{
                                                width: { xs: 80, sm: 100 },
                                                height: { xs: 80, sm: 100 },
                                                borderRadius: '50%',
                                                border: `4px solid ${palette.accent}`,
                                                objectFit: 'cover'
                                            }}
                                        /> */}
                                            <Typography
                                                gutterBottom
                                                variant={isSmallScreen ? "h6" : "h5"}
                                                component="div"
                                            >
                                                {classroom.code}
                                            </Typography>
                                        </Box>
                                        <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 2 } }}>
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                                sx={{ mb: 1 }}
                                            >
                                                <Chip
                                                    icon={<ClassIcon />}
                                                    label={classroom.type}
                                                    size={isSmallScreen ? "small" : "medium"}
                                                    color="info"
                                                    variant="outlined"
                                                />
                                            </Stack>
                                            <Typography
                                                gutterBottom
                                                variant={isSmallScreen ? "h6" : "h5"}
                                                component="div"
                                            >
                                                {classroom.name}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            );
                        })}
                </Grid>
            )}
        </Container>
    );
};

export default SemesterClassroomList;