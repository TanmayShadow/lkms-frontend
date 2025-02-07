import { Avatar, Badge, Typography } from "@mui/material";
import "../css/TeacherBadge.css";

type props={
    name:string,
    imgSrc?:string,
    positionClassName?:string,
}

export default function TeacherBadge({name,imgSrc,positionClassName=""}:props) {
    return (
        <div className={`${positionClassName}`}>
            <Badge className="badge-div">
                <Avatar alt="Remy Sharp" src={imgSrc?imgSrc:"/static/images/avatar/1.jpg"} />
                <Typography component="p" className="badgeText">
                    {name}
                </Typography>
            </Badge>
        </div>
    )
}
