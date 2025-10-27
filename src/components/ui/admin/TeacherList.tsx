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
  Avatar,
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
import { teachers } from '@/types/adminAllData.types';
import { ApiRequestConfig } from '@/types/api.types';
import { useCookies } from 'react-cookie';
import apiService from '@/utils/apiService';
import {toast } from 'react-toastify';

// Dummy data for teachers
const dummyTeachers = [
  { id: 1, name: 'John Smith', experience: '5 years', phone: '555-123-4567', email: 'john.smith@school.edu', imgUrl: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { id: 2, name: 'Sarah Johnson', experience: '8 years', phone: '555-987-6543', email: 'sarah.j@school.edu', imgUrl: 'https://randomuser.me/api/portraits/women/2.jpg' },
  { id: 3, name: 'Robert Brown', experience: '3 years', phone: '555-456-7890', email: 'r.brown@school.edu', imgUrl: 'https://randomuser.me/api/portraits/men/3.jpg' },
  { id: 4, name: 'Jessica Williams', experience: '', phone: '555-222-3333', email: 'j.williams@school.edu', imgUrl: '' },
  { id: 5, name: 'Michael Davis', experience: '12 years', phone: '555-444-5555', email: 'm.davis@school.edu', imgUrl: 'https://randomuser.me/api/portraits/men/5.jpg' },
  { id: 6, name: 'Lisa Miller', experience: '7 years', phone: '555-666-7777', email: 'lisa.m@school.edu', imgUrl: 'https://randomuser.me/api/portraits/women/6.jpg' },
  { id: 7, name: 'David Wilson', experience: '4 years', phone: '555-888-9999', email: 'd.wilson@school.edu', imgUrl: 'https://randomuser.me/api/portraits/men/7.jpg' },
  { id: 8, name: 'Jennifer Moore', experience: '6 years', phone: '555-111-2222', email: 'j.moore@school.edu', imgUrl: 'https://randomuser.me/api/portraits/women/8.jpg' },
];

interface TeachersListProps {
  teachers: teachers[];
  toast:any;
}

const TeachersList: React.FC<TeachersListProps> = ({teachers,toast}) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [teachersData, setTeachersData] = useState(teachers);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentTeacher, setCurrentTeacher] = useState<any>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [teacherToDelete, setTeacherToDelete] = useState<number | null>(null);
  const [cookie] = useCookies();

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (teacher: any = null) => {
    setCurrentTeacher(teacher || { teacherName: '', experience: '', teacherPhone: '', teacherEmail: '', imgBlob: '' });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSaveTeacher = async () => {
    if (currentTeacher.id) {
      // Update existing teacher
      setTeachersData(teachersData.map(t => 
        t.id === currentTeacher.id ? currentTeacher : t
      ));
    } else {
      // Add new teacher
      const newTeacher = {
        ...currentTeacher,
        id: Math.max(...teachersData.map(t => t.id)) + 1
      };
      if(newTeacher.teacherName === "" || newTeacher.teacherPhone === "" || newTeacher.teacherEmail === "") {
        toast.error("Please fill all the fields!");
        return;
      }
      const phoneRegex = /^[0-9]{10,15}$/;
      if (!phoneRegex.test(newTeacher.teacherPhone)) {
        toast.error("Please enter a valid phone number!");
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(newTeacher.teacherEmail)) {
        toast.error("Please enter a valid email address!");
        return;
      }
      const apiRequestConfig: ApiRequestConfig = {
        endpoint: 'api/organization/teacher',
        method: 'POST',
        body: newTeacher,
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
      newTeacher.id = response.data.data.id;
      console.log("New Teacher:", newTeacher);
      toast.success("Teacher added successfully!");
      setTeachersData([...teachersData, newTeacher]);
    }
    setOpenDialog(false);
  };

  const handleDeleteConfirm = (id: number) => {
    setTeacherToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const handleDeleteTeacher = async () => {
    if (teacherToDelete) {
      // Delete teacher
      const apiRequestConfig: ApiRequestConfig = {
        endpoint: `api/organization/teacher/${teacherToDelete}`,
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
      setTeachersData(teachersData.filter(t => t.id !== teacherToDelete));
    }
    setDeleteConfirmOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentTeacher({
      ...currentTeacher,
      [name]: value
    });
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Teachers Management
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Add Teacher
        </Button>
      </Box>

      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell width={50}>#</TableCell>
                <TableCell>Teacher</TableCell>
                <TableCell>Experience</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Email</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {teachersData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((teacher) => (
                  <TableRow hover key={teacher.id}>
                    <TableCell component="th" scope="row">
                      {teacher.id}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar 
                          src={teacher.imgBlob || undefined} 
                          alt={teacher.teacherName}
                          sx={{ mr: 2 }}
                        />
                        {teacher.teacherName}
                      </Box>
                    </TableCell>
                    <TableCell>{teacher.experience || 'N/A'}</TableCell>
                    <TableCell>{teacher.teacherPhone}</TableCell>
                    <TableCell>{teacher.teacherEmail}</TableCell>
                    <TableCell align="right">
                      {/* <IconButton 
                        color="primary"
                        onClick={() => handleOpenDialog(teacher)}
                      >
                        <EditIcon />
                      </IconButton> */}
                      <IconButton 
                        color="error"
                        onClick={() => handleDeleteConfirm(teacher.id)}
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
          count={teachersData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* Add/Edit Teacher Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {currentTeacher?.id ? 'Edit Teacher' : 'Add New Teacher'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
             <Grid size={{xs:12}}>
              <TextField
                fullWidth
                label="Name"
                name="teacherName"
                value={currentTeacher?.teacherName || ''}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid size={{xs:12,sm:6}}>
              <TextField
                fullWidth
                label="Experience"
                name="experience"
                type="number"
                value={currentTeacher?.experience || ''}
                onChange={handleInputChange}
                placeholder="e.g. 5 years"
              />
            </Grid>
            <Grid size={{xs:12,sm:6}}>
              <TextField
                fullWidth
                label="Phone"
                name="teacherPhone"
                type="tel"
                value={currentTeacher?.teacherPhone || ''}
                onChange={handleInputChange}
              />
            </Grid>
             <Grid size={{xs:12}}>
              <TextField
                fullWidth
                label="Email"
                name="teacherEmail"
                type="email"
                value={currentTeacher?.teacherEmail || ''}
                onChange={handleInputChange}
              />
            </Grid>
             <Grid size={{xs:12}}>
              <TextField
                fullWidth
                label="Profile Image URL"
                name="imgBlob"
                type="url"
                value={currentTeacher?.imgBlob || ''}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSaveTeacher} variant="contained" color="primary">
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
            Are you sure you want to delete this teacher? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteTeacher} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default TeachersList;