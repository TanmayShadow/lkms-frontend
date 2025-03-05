import { Box, Typography } from '@mui/material'
import { useCookies } from 'react-cookie';
import TaskCard from '@/components/ui/TaskCard';
import { useState } from 'react';
import { DecodedToken } from '@/types/auth.types';
import useAuth from '@/hooks/useAuth';
import SemesterClassroomList from '@/components/ui/ClassroomListWithAPI';

export default function Home() {
  const [cookies] = useCookies();
  const token: string = cookies.token;
  // console.log("Token : ", token);

  let decodedToken:DecodedToken | null = useAuth();
  const [userName] = useState<string>(decodedToken?.name.split(" ")[0] || "");
  // useEffect(()=>{
  //   try {
  //     decodedToken = jwtDecode<DecodedToken>(token);
  //     console.log("Decoded Token : ", decodedToken);
  //     setUserName(decodedToken?.name.split(" ")[0]);
  //   } catch (error) {
  //     if (error instanceof InvalidTokenError) {
  //       console.log("Invalid Token : ", decodedToken);
  //       navigate("/login");
  //     }
  //   }

  // },[])
  return (
    <div>
      <Box style={{ marginLeft: "-180px" }}>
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
          Welcome back, {userName}!
        </Typography>

        <Typography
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
          dueDate='01/01/2025'/>
      </Box>
      <Box>
        {/* <ClassroomList/> */}
        {/* <ClassroomList2/> */}
        <SemesterClassroomList></SemesterClassroomList>
      </Box>
    </div>
  )
}

