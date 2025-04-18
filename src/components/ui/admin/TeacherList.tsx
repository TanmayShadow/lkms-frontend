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

const TeachersList: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [teachers, setTeachers] = useState(dummyTeachers);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentTeacher, setCurrentTeacher] = useState<any>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [teacherToDelete, setTeacherToDelete] = useState<number | null>(null);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (teacher: any = null) => {
    setCurrentTeacher(teacher || { name: '', experience: '', phone: '', email: '', imgUrl: '' });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSaveTeacher = () => {
    if (currentTeacher.id) {
      // Update existing teacher
      setTeachers(teachers.map(t => 
        t.id === currentTeacher.id ? currentTeacher : t
      ));
    } else {
      // Add new teacher
      const newTeacher = {
        ...currentTeacher,
        id: Math.max(...teachers.map(t => t.id)) + 1
      };
      setTeachers([...teachers, newTeacher]);
    }
    setOpenDialog(false);
  };

  const handleDeleteConfirm = (id: number) => {
    setTeacherToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const handleDeleteTeacher = () => {
    if (teacherToDelete) {
      setTeachers(teachers.filter(t => t.id !== teacherToDelete));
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
              {teachers
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((teacher) => (
                  <TableRow hover key={teacher.id}>
                    <TableCell component="th" scope="row">
                      {teacher.id}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar 
                          src={teacher.imgUrl || undefined} 
                          alt={teacher.name}
                          sx={{ mr: 2 }}
                        />
                        {teacher.name}
                      </Box>
                    </TableCell>
                    <TableCell>{teacher.experience || 'N/A'}</TableCell>
                    <TableCell>{teacher.phone}</TableCell>
                    <TableCell>{teacher.email}</TableCell>
                    <TableCell align="right">
                      <IconButton 
                        color="primary"
                        onClick={() => handleOpenDialog(teacher)}
                      >
                        <EditIcon />
                      </IconButton>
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
          count={teachers.length}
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
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Name"
                name="name"
                value={currentTeacher?.name || ''}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Experience"
                name="experience"
                value={currentTeacher?.experience || ''}
                onChange={handleInputChange}
                placeholder="e.g. 5 years"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                value={currentTeacher?.phone || ''}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={currentTeacher?.email || ''}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Profile Image URL"
                name="imgUrl"
                value={currentTeacher?.imgUrl || ''}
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