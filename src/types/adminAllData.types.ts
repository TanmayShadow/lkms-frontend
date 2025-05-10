export interface students{
    id: number;
    userId: number;
    email: string;
    name: string;
    roll_no: string;
}

export interface teachers{
    id: number;
    userId: number;
    teacherName: string;
    experience: string;
    teacherPhone: string;
    teacherEmail: string;
    imgBlob: string;
}

export interface orgData{
    teachers: teachers[];
    students: students[];
}
