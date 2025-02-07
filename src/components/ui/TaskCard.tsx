import { Card, CardActionArea, CardContent, Typography, CardActions, Button, Box } from '@mui/material'
import "../css/TaskCard.css";
import TeacherBadge from './TeacherBadge ';

type props = {
    taskTitle: string,
    teacherImg?: string,
    teacherName: string,
    subjectName: string,
    dueDate: string,
}

export default function TaskCard({ taskTitle, teacherImg, teacherName, subjectName, dueDate }: props) {
    // Task title should have max length of 42 character 
    // and if it has more characters then it should be trimmed to 42 chars and ... should be appended 
    // e.g testTitle = Task Name dfbsrr dsdfhbhb jhb
    // name = Teacher Na...
    if (taskTitle.length > 42) {
        taskTitle = taskTitle.substring(0, 42);
        taskTitle = taskTitle + "..."
    }
    return (

        <div>
            <Card sx={{ maxWidth: 345 }} className='task-card-parent-div'>
                {/* <CardActionArea> */}
                    <CardContent className="task-card-title">
                        <Typography variant="h5" component="div" className='task-title'>
                            Task Title
                        </Typography>
                    </CardContent>

                    <CardContent>
                        <TeacherBadge positionClassName="badge-position-middle" name={teacherName} imgSrc={teacherImg} />
                    </CardContent>

                    <CardContent>
                        <Typography component="p" className='task-subject'>
                            {subjectName}
                        </Typography>
                        <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" }}>
                            <Typography component="p" className='task-date'>
                                {dueDate}
                            </Typography>
                            {/* <CardActions> */}
                                <Button variant="contained" className='rounded-button'>Submit</Button>
                            {/* </CardActions> */}
                        </Box>
                    </CardContent>
                {/* </CardActionArea> */}
            </Card>
        </div >
    )
}
