import { Card, CardActionArea, CardContent, Typography, CardActions, Button } from '@mui/material'
import "../css/TaskCard.css";
import TeacherBadge from './TeacherBadge ';

export default function TaskCard() {
    return (
        <div>
            <Card sx={{ maxWidth: 345 }} className='task-card-parent-div'>
                <CardActionArea>
                    <CardContent className="task-card-title">
                        <Typography variant="h5" component="div">
                            Task Title
                        </Typography>
                    </CardContent>
                    <CardContent>
                        <TeacherBadge positionClassName="badge-position-middle" name='Teacher Name' imgSrc={undefined}/>
                    </CardContent>
                </CardActionArea>
                <CardActions>
                    <Button size="small" color="primary">
                        Share
                    </Button>
                </CardActions>
            </Card>
        </div>
    )
}
