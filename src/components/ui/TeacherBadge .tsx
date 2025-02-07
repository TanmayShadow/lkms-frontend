import { Avatar, Badge, Typography } from "@mui/material";
import "../css/TeacherBadge.css";

type props={
    name:string,
    imgSrc?:string,
    positionClassName?:string,
}

export default function TeacherBadge({name,imgSrc,positionClassName=""}:props) {
    // Teacher name should have max length of 10 character 
    // and if it has more characters then it should be trimmed to 10 chars and ... should be appended 
    // e.g name = Teacher Name (12)
    // name = Teacher Na...
    if(name.length>10)
    {
        name = name.substring(0,10);
        name = name+"..."
    }    

    return (
        <div className={`${positionClassName}`}>
            <Badge className="badge-div">
                <Avatar 
                    alt="Teacher Img" 
                    src={(imgSrc && imgSrc!=undefined)?imgSrc:"/src/assets/user_profile.jpg"} 
                    sx={{ width: 36, height: 36 }}/>
                <Typography component="p" className="badge-text">
                    {name}
                </Typography>
            </Badge>
        </div>
    )
}
