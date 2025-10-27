import React, { useState } from 'react';
import {
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Button,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
  Grid,
  Box
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { students } from '@/types/adminAllData.types';
import { ApiRequestConfig } from '@/types/api.types';
import apiService from '@/utils/apiService';
import { useCookies } from 'react-cookie';

// Dummy data for students
const dummyStudents = [
  { id: 1, name: 'Alice Smith', email: 'alice.s@school.edu', roll_no: 'S2023001', password: 'temp_pass123' },
  { id: 2, name: 'Bob Johnson', email: 'bob.j@school.edu', roll_no: 'S2023002', password: 'temp_pass456' },
  { id: 3, name: 'Charlie Brown', email: 'charlie.b@school.edu', roll_no: 'S2023003', password: 'temp_pass789' },
  { id: 4, name: 'Diana Williams', email: 'diana.w@school.edu', roll_no: 'S2023004', password: 'temp_pass012' },
  { id: 5, name: 'Edward Davis', email: 'edward.d@school.edu', roll_no: 'S2023005', password: 'temp_pass345' },
  { id: 6, name: 'Fiona Miller', email: 'fiona.m@school.edu', roll_no: 'S2023006', password: 'temp_pass678' },
  { id: 7, name: 'George Wilson', email: 'george.w@school.edu', roll_no: 'S2023007', password: 'temp_pass901' },
  { id: 8, name: 'Hannah Moore', email: 'hannah.m@school.edu', roll_no: 'S2023008', password: 'temp_pass234' },
  { id: 9, name: 'Ian Taylor', email: 'ian.t@school.edu', roll_no: 'S2023009', password: 'temp_pass567' },
  { id: 10, name: 'Julia Anderson', email: 'julia.a@school.edu', roll_no: 'S2023010', password: 'temp_pass890' },
];

interface StudentProps{
  studentData:students[];
  toast:any;
}

const StudentsList: React.FC<StudentProps> = ({studentData,toast}) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [students, setStudents] = useState(studentData);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentStudent, setCurrentStudent] = useState<any>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<number | null>(null);
  const [cookie] = useCookies();

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (student: any = null) => {
    setCurrentStudent(student || { name: '', email: '', rollNo: '', password: '' });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSaveStudent = async () => {
    if (currentStudent.userId) {
      // Update existing student
      setStudents(students.map(s => 
        s.id === currentStudent.userId ? currentStudent : s
      ));
    } else {
      // Add new student
      const newStudent = {
        ...currentStudent,
        id: Math.max(...students.map(s => s.id)) + 1
      };
      if(newStudent.name === "" || newStudent.roleNo === "" || newStudent.email === "") {
              toast.error("Please fill all the fields!");
              return;
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(newStudent.email)) {
              toast.error("Please enter a valid email address!");
              return;
            }
            if(isNaN(newStudent.rollNo)){
              toast.error("Please enter a valid roll number!");
              return;
            }
            const apiRequestConfig: ApiRequestConfig = {
              endpoint: 'api/organization/student',
              method: 'POST',
              body: newStudent,
              headers: {
                "X-Authorization": `${cookie.token}`,
              }
            };
            const response = await apiService(apiRequestConfig);
            if(response.status !== 201) {
              console.error("Error adding teacher:", response.data.message);
              toast.error("Error adding teacher:", response.data.message);
              return;
            }
            newStudent.userId = response.data.data.id;
            console.log("New Student:", newStudent);
            toast.success("Student added successfully!");
      setStudents([...students, newStudent]);
    }
    setOpenDialog(false);
  };

  const handleDeleteConfirm = (id: number) => {
    setStudentToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const handleDeleteStudent = async () => {
    if (studentToDelete) {
      const apiRequestConfig: ApiRequestConfig = {
              endpoint: `api/organization/student/${studentToDelete}`,
              method: 'DELETE',
              headers: {
                "X-Authorization": `${cookie.token}`,
              }
            };
            const response = await apiService(apiRequestConfig);
            if(response.status !== 200) {
              console.error("Error deleting teacher:", response.data.message);
              return;
            }
            console.log("Teacher deleted successfully:", response.data.message);
      setStudents(students.filter(s => s.id !== studentToDelete));
    }
    setDeleteConfirmOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentStudent({
      ...currentStudent,
      [name]: value
    });
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Students Management
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Add Student
        </Button>
      </Box>

      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell width={50}>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Roll Number</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((student) => (
                  <TableRow hover key={student.userId}>
                    <TableCell component="th" scope="row">
                      {student.userId}
                    </TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{student.rollNo}</TableCell>
                    <TableCell align="right">
                      {/* <IconButton 
                        color="primary"
                        onClick={() => handleOpenDialog(student)}
                      >
                        <EditIcon />
                      </IconButton> */}
                      <IconButton 
                        color="error"
                        onClick={() => handleDeleteConfirm(student.userId)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={students.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* Add/Edit Student Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {currentStudent?.id ? 'Edit Student' : 'Add New Student'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{xs:12}}>
              <TextField
                fullWidth
                label="Name"
                name="name"
                value={currentStudent?.name || ''}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid size={{xs:12}}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={currentStudent?.email || ''}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid size={{ xs:12, sm:6}}>
              <TextField
                fullWidth
                label="Roll Number"
                name="rollNo"
                type="number"
                value={currentStudent?.rollNo || ''}
                onChange={handleInputChange}
              />
            </Grid>
            {/* <Grid size={{ xs:12, sm:6}}>
              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                value={currentStudent?.password || ''}
                onChange={handleInputChange}
              />
            </Grid> */}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSaveStudent} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this student? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteStudent} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default StudentsList;