import { Box, Typography } from '@mui/material'
import { useCookies } from 'react-cookie';
import TaskCard from '@/components/ui/TaskCard';
import { useState, useEffect } from 'react';
import { DecodedToken } from '@/types/auth.types';
import useAuth from '@/hooks/useAuth';
import SemesterClassroomList from '@/components/ui/ClassroomListWithAPI';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

export default function Home() {
  const [cookies] = useCookies();
  const navigate = useNavigate();
  try{
  const token: string = cookies.token;
  // console.log("Token : ", token);

  let decodedToken:DecodedToken | null = useAuth();
  console.log("Token:",token);
  let [decodedToken2,setDecodedToken2] = useState<DecodedToken>(jwtDecode<DecodedToken>(token));
  console.log("Decoded Token: ",decodedToken2);
  const [userName] = useState<string>(decodedToken2?.name.split(" ")[0] || "");
  useEffect(()=>{
    console.log("Decoded Token: ",decodedToken2);
    if(decodedToken2?.role.toUpperCase().includes("TEACHER")) {
      console.log("Teacher");
      navigate("/teacher"); 
    }

  },[])
}catch(e){
  console.log("Error: ",e);
}
  return (
    <div>
      <Box>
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
           {/* {userName}! */}
        </Typography>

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
    </div>
  )
}

