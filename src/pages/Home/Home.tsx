import { Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Divider, FormControl, IconButton, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material'
import Grid from "@mui/material/Grid";
import { useCookies } from 'react-cookie';
import TaskCard from '@/components/ui/TaskCard';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import { useState, useEffect } from 'react';
import { DecodedToken } from '@/types/auth.types';
import useAuth from '@/hooks/useAuth';
import SemesterClassroomList from '@/components/ui/ClassroomListWithAPI';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { CloudUploadIcon } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import { ApiRequestConfig } from '@/types/api.types';
import apiService from '@/utils/apiService';

export default function Home() {
  const [cookies] = useCookies();
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  const [isTeahcer, setIsTeacher] = useState<boolean>(false);
  const [subjectName, setSubjectName] = useState<string>("");
  const [subjectType, setSubjectType] = useState<string>("Theory");
  const [subjectCode, setSubjectCode] = useState<string>("");
  const [sem, setSem] = useState<number>(1);
  const [year, setYear] = useState<number>(new Date(Date.now()).getFullYear());
  const [loading, setLoading] = useState<boolean>(false);
  try {
    const token: string = cookies.token;
    // console.log("Token : ", token);

    let decodedToken: DecodedToken | null = useAuth();
    console.log("Token:", token);
    let [decodedToken2, setDecodedToken2] = useState<DecodedToken>(jwtDecode<DecodedToken>(token));
    console.log("Decoded Token: ", decodedToken2);
    const [userName] = useState<string>(decodedToken2?.name.split(" ")[0] || "");
    useEffect(() => {
      console.log("Decoded Token: ", decodedToken2);
      if (decodedToken2?.role.toUpperCase().includes("TEACHER")) {
        setIsTeacher(true);
        console.log("Teacher");
        navigate("/teacher");
      }
      else if (decodedToken2?.role.toUpperCase().includes("ADMIN")) {
        console.log("admin");
        navigate("/admin");
      }

    }, [])
  } catch (e) {
    console.log("Error: ", e);
  }
  async function handleSubmit(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): Promise<void> {
    const body = {
      "name": subjectName,
      "type": subjectType,
      "code": subjectCode,
      "sem": sem,
      "year": year
    };
    setLoading(true);
    console.log("Body: ", body);
    const apiRequestConfig: ApiRequestConfig = {
      endpoint: 'classroom/create',
      method: 'POST',
      body: body,
      headers: {
        "X-Authorization": cookies.token
      }
    }
    const response = await apiService(apiRequestConfig);
    console.log("Add Classroomm Response: ", response);
    setLoading(false);
    setOpenDialog(false);
    if(response.success) {
      console.log("Classroom created successfully!");
      toast.success("Classroom created successfully!");
    }else{
      console.log("Classroom creation failed!");
      toast.error("Classroom creation failed : "+response.message);
    }
  }

  return (
    <div>
      <Box 
      sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            alignContent: "center",
            justifyContent: "space-between",
            alignItems: "center",
      }}>
        <Typography
          align="left"
          gutterBottom={true}
          variant="h5"
          component="h2"
          sx={{
            mt: 2,
            fontWeight: 500
          }}
        >
          Welcome back,
        </Typography>
        {/* {userName}! */}

        {isTeahcer ?
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
          // sx={{
          //   marginLeft:"50%",
          // }}
          >
            Create Classroom
          </Button>
          :
          <></>
        }


        <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6">Create New Classroom</Typography>
              <IconButton onClick={() => setOpenDialog(false)} size="small">
                <CloseIcon />
              </IconButton>
            </Box>
          </DialogTitle>
          <Divider />
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={12}>
                <TextField
                  fullWidth
                  label="Name"
                  name="name"
                  value={subjectName}
                  onChange={(e) => { setSubjectName(e.target.value) }}
                  required
                />
              </Grid>

              <Grid size={12}>
                <FormControl fullWidth>
                  <InputLabel>Subject Type</InputLabel>
                  <Select
                    name="type"
                    value={subjectType}
                    label="Subject Type"
                    onChange={(e) => { setSubjectType(e.target.value) }}
                    required
                  >
                    <MenuItem value="Theory">Theory</MenuItem>
                    <MenuItem value="Practical">Practical</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={12}>
                <TextField
                  fullWidth
                  label="Subject Code"
                  name="subjectCode"
                  value={subjectCode}
                  onChange={(e) => { setSubjectCode(e.target.value) }}
                  required
                  rows={4}
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  fullWidth
                  label="Semester"
                  name="sem"
                  value={sem}
                  onChange={(e) => { setSem(Number(e.target.value)) }}
                  required
                  rows={4}
                  type="number"
                />
              </Grid>

              <Grid size={12}>
                <TextField
                  fullWidth
                  label="Year"
                  name="year"
                  value={year}
                  onChange={(e) => { setYear(Number(e.target.value)) }}
                  required
                  rows={4}
                  type="number"
                />
              </Grid>


            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2, pt: 0 }}>
            <Button onClick={() => setOpenDialog(false)} variant="outlined">
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              color="primary"
              disabled={loading || !subjectName}
            >
              {loading ? <CircularProgress size={24} /> : 'Create Classroom'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* <Typography
          align="left"
          gutterBottom={true}
          component="p"
          sx={{
            fontWeight: 'regular'
          }}
          style={{marginTop:"-5px"}}
        >
          Here are your latest work alerts, tailored for you!
        </Typography>

        <TaskCard
          taskTitle='Test Title'
          teacherImg=""
          teacherName='Teacher Name'
          subjectName='Subject Name'
          dueDate='01/01/2025'/>*/}
      </Box>
      <Box>
        {/* <ClassroomList/> */}
        {/* <ClassroomList2/> */}
        <SemesterClassroomList></SemesterClassroomList>
      </Box>
      <ToastContainer
              position="bottom-left"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
    </div>
  )
}

