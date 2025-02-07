import { Box, Typography } from '@mui/material'
import { useCookies } from 'react-cookie';
import { InvalidTokenError, jwtDecode } from "jwt-decode";
import { useNavigate } from 'react-router-dom';
import TaskCard from '@/components/ui/TaskCard';

export default function Home() {
  const [cookies] = useCookies();
  const token: string = cookies.token;
  const navigate = useNavigate();
  interface DecodedToken {
    name: string;
    sub: string;
    role: string;
  }
  let decodedToken;
  try {
    decodedToken = jwtDecode<DecodedToken>(token);

  } catch (error) {
    if (error instanceof InvalidTokenError) {
      console.log("Invalid Token : ", decodedToken);
      navigate("/login");
    }
  }
  const userName = decodedToken?.name.split(" ")[0];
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
    </div>
  )
}

