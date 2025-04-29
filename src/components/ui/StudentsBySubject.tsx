import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  CircularProgress,
  useMediaQuery,
  useTheme
} from '@mui/material';
import axios from 'axios';
import { ApiRequestConfig } from '@/types/api.types';
import { useCookies } from 'react-cookie';
import apiService from '@/utils/apiService';
import UploadButton from './UploadButton';
import { VisibilityOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';


interface Student {
  id: number;
  fullName: string;
  email: string;
}

interface SubjectStudent {
  id: number;
  subjectId: number;
  studentId: number;
  semester: number;
  division: string;
  studentName?: string;
  studentEmail?: string;
}

interface StudentsBySubjectProps {
  subjectId?: number;
}

const StudentsBySubject: React.FC<StudentsBySubjectProps> = ({ subjectId }) => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [subjectStudents, setSubjectStudents] = useState<SubjectStudent[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | undefined>(subjectId);
  
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [selectedStudent, setSelectedStudent] = useState<number | ''>('');
  const [semester, setSemester] = useState<number | ''>('');
  const [division, setDivision] = useState<string>('');
  const [cookies] = useCookies(['token']);
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const excelFileFormats = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];

  // Fetch students enrolled in a specific subject
  const fetchSubjectStudents = async (sid: number) => {
    setLoading(true);
    setError(null);
    try {
      const apiRequestConfig:ApiRequestConfig = {
        endpoint:"api/subjects/"+sid+"/students",
        headers: {
          'X-Authorization': cookies.token
        },
        method:"GET"
      };
      const response = await apiService(apiRequestConfig);
      setSubjectStudents(response.data);
      response.data.map((student: SubjectStudent) => {
        const studentData:Student = {
          id: student.studentId,
          fullName: student.studentName || '',
          email: student.studentEmail || ''
        }
        setAllStudents((prevStudents) => [...prevStudents, studentData]);
      }
      );
    } catch (err) {
      setError('Failed to fetch students for this subject');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all students (for adding to subject)
  const fetchAllStudents = async () => {
    try {
      const apiRequestConfig:ApiRequestConfig = {
        endpoint:"api/user/students",
        headers: {
          'X-Authorization': cookies.token
        },
        method:"GET"
      };
      const response = await apiService(apiRequestConfig);
      console.log("All Students : ", response.data);
      setStudents(response.data);
    } catch (err) {
      console.error('Failed to fetch all students', err);
    }
  };

  useEffect(() => {
    if (selectedSubjectId) {
      fetchSubjectStudents(selectedSubjectId);
    }
  }, [selectedSubjectId]);

  const handleSubjectChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value);
    setSelectedSubjectId(isNaN(value) ? undefined : value);
  };

  const handleOpenDialog = () => {
    fetchAllStudents();
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedStudent('');
    setSemester('');
    setDivision('');
  };

  const handleStudentChange = (event: SelectChangeEvent<number | string>) => {
    setSelectedStudent(event.target.value as number);
  };

  const handleSemesterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value);
    setSemester(isNaN(value) ? '' : value);
  };

  const handleDivisionChange = (event: SelectChangeEvent) => {
    setDivision(event.target.value);
  };

  const handleAddStudent = async () => {
    if (!selectedSubjectId || selectedStudent === '' || division === '') {
      return;
    }

    try {
      const newMapping = {
        subjectId: selectedSubjectId,
        studentId: selectedStudent,
        semester: semester,
        division: division
      };
      const apiRequestConfig:ApiRequestConfig = {
        endpoint:"api/subject-student-mappings",
        headers: {
          'X-Authorization': cookies.token
        },
        method:"POST",
        body: newMapping
      };
      await apiService(apiRequestConfig);
      handleCloseDialog();
      if (selectedSubjectId) {
        fetchSubjectStudents(selectedSubjectId);
      }
    } catch (err) {
      console.error('Failed to add student to subject', err);
    }
  };
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const handleFileSelect = async (file: File | null) => {
    if (file && excelFileFormats.includes(file.type)) {
        console.log('Selected file:', file.name);
        setSelectedFile(file);
        setIsEnabled(true);
        console.log("File : ", file);
        const formData = new FormData();
        formData.append('file', file);
        formData.append('subjectId', selectedSubjectId?.toString() || '');
        formData.append('division', division);
        formData.append('semester', semester.toString() || '');
    
        const ApiRequestConfig:ApiRequestConfig = {
          endpoint:"api/classroom/upload-students",
          headers: {
            'X-Authorization': cookies.token,
            'Content-Type': 'multipart/form-data',
          },
          method:"POST",
          body: formData
        };
        const response = await apiService(ApiRequestConfig);
        console.log("Response : ", response);
    }
    else {
        setSelectedFile(null);
        setIsEnabled(false);
        // setLoading(false);
    }
};

  return (
    <Box sx={{ p: 2, maxWidth: '100%' }}>
      <Box sx={{ mb: 3, display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center', gap: 2 }}>
        {/* <TextField
          label="Subject ID"
          type="number"
          value={selectedSubjectId || ''}
          onChange={handleSubjectChange}
          variant="outlined"
          size="small"
          sx={{ width: isMobile ? '100%' : '200px' }}
        /> */}
        
        <Button 
          variant="contained" 
          color="primary" 
          onClick={() => selectedSubjectId && fetchSubjectStudents(selectedSubjectId)}
          disabled={!selectedSubjectId}
          sx={{ ml: isMobile ? 0 : 2 }}
        >
          Load Students
        </Button>
        
        <Button 
          variant="outlined" 
          color="primary" 
          onClick={handleOpenDialog}
          disabled={!selectedSubjectId}
          sx={{ ml: isMobile ? 0 : 2 }}
        >
          Add Student
        </Button>

        <UploadButton 
              onFileSelect={handleFileSelect} 
              acceptedTypes={excelFileFormats}/>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : selectedSubjectId && subjectStudents.length > 0 ? (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: isMobile ? 300 : 650 }}>
            <TableHead>
              <TableRow>
                {/* <TableCell>ID</TableCell> */}
                <TableCell>Student Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>
                  <Button 
                        variant="text" 
                        endIcon={<VisibilityOutlined />} 
                        onClick={()=>{
                          console.log("Students : ", allStudents);
                          console.log("Selected Subject ID : ", selectedSubjectId);
                          console.log("All Subject ID : ", allStudents);
                          navigate(`/teacher/classroom/results/${selectedSubjectId}`, { state: { students: allStudents } });
                        }}
                      >View Progress (All) 
                    </Button>
                </TableCell>
                {/* <TableCell>Semester</TableCell> */}
                {/* <TableCell>Division</TableCell> */}
              </TableRow>
            </TableHead>
            <TableBody>
              {subjectStudents.map((row) => (
                <TableRow key={row.id}>
                  {/* <TableCell>{row.id}</TableCell> */}
                  <TableCell>{row.studentName}</TableCell>
                  <TableCell>{row.studentEmail}</TableCell>
                  <TableCell>
                    <Button 
                      variant="outlined" 
                      endIcon={<VisibilityOutlined />} 
                      onClick={()=>{
                        navigate(`/teacher/student-progress/${row.studentId}`, { state: { studentId: row.studentId, studentName: row.studentName, subjectId: selectedSubjectId } });
                      }}
                    >
                    View Progress
                    </Button>
                  </TableCell>
                  {/* <TableCell>{row.semester}</TableCell> */}
                  {/* <TableCell>{row.division}</TableCell> */}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : selectedSubjectId ? (
        <Typography variant="body1">No students enrolled in this subject.</Typography>
      ) : (
        <Typography variant="body1">Please select a subject ID to view enrolled students.</Typography>
      )}

      {/* Add Student Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Add Student to Subject</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl fullWidth>
              <InputLabel id="student-select-label">Student</InputLabel>
              <Select
                labelId="student-select-label"
                value={selectedStudent}
                onChange={handleStudentChange}
                label="Student"
              >
                {students
                .filter((student) => !subjectStudents.some((subjectStudent) => subjectStudent.studentId === student.id))
                .map((student) => (
                  <MenuItem key={student.id} value={student.id}>
                    {student.fullName} ({student.email})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            {/* <TextField
              label="Semester"
              type="number"
              value={semester}
              onChange={handleSemesterChange}
              fullWidth
            /> */}
            
            <FormControl fullWidth>
              <InputLabel id="division-select-label">Division</InputLabel>
              <Select
                labelId="division-select-label"
                value={division}
                onChange={handleDivisionChange}
                label="Division"
              >
                <MenuItem value="A">A</MenuItem>
                <MenuItem value="B">B</MenuItem>
                <MenuItem value="C">C</MenuItem>
                <MenuItem value="D">D</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button 
            onClick={handleAddStudent} 
            variant="contained" 
            color="primary"
            // disabled={selectedStudent === '' || semester === '' || division === ''}
            disabled={selectedStudent === '' || division === ''}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StudentsBySubject;