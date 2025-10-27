import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    Card,
    CardContent,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Divider,
    Chip,
    CircularProgress,
    List,
    ListItem,
    ListItemText,
    Button
} from '@mui/material';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { FileText, User, School, AlertTriangle } from 'lucide-react';
import { ApiRequestConfig } from '@/types/api.types';
import { useNavigate, useParams } from 'react-router-dom';
import apiService from '@/utils/apiService';
import { useCookies } from 'react-cookie';
import { toast, ToastContainer } from 'react-toastify';

interface QuestionStats {
    totalAttempts: number;
    correctAnswers: number;
    question: string;
    correctAnswer: string;
}

// Sample data based on your MongoDB structure
const sampleMcqData = {
    "_id": { "$oid": "67c085de301dee0876d58b87" },
    "mcqs": [
        {
            "question": "Which of the following is NOT a disadvantage of a centralized database system?",
            "options": ["Single point of failure", "Scalability issues", "Improved performance", "High maintenance costs"],
            "answer": "Improved performance",
            "difficulty": "MEDIUM"
        },
        {
            "question": "In a client-server database system, what does the back-end primarily handle?",
            "options": ["User interface and data presentation", "Query optimization and concurrency control", "Data storage on client machines", "Report generation and data visualization"],
            "answer": "Query optimization and concurrency control",
            "difficulty": "MEDIUM"
        },
        {
            "question": "What is the primary difference between transaction servers and data servers?",
            "options": ["Transaction servers use SQL, while data servers use NoSQL", "Transaction servers handle data requests, while data servers manage transactions", "Transaction servers primarily handle transactions, while data servers handle compute-intensive tasks on the client side", "Transaction servers are used in object-oriented databases, data servers in relational databases"],
            "answer": "Transaction servers primarily handle transactions, while data servers handle compute-intensive tasks on the client side",
            "difficulty": "MEDIUM"
        },
        {
            "question": "In a shared-nothing parallel database architecture, what do the processors share?",
            "options": ["Common memory and disks", "Common memory only", "Common disks only", "Neither common memory nor disks"],
            "answer": "Neither common memory nor disks",
            "difficulty": "MEDIUM"
        },
        {
            "question": "What is the main advantage of fine-grained locking over coarse-grained locking in a database system?",
            "options": ["Simplified locking mechanism", "Reduced deadlock detection complexity", "Higher concurrency", "Improved performance for bulk operations"],
            "answer": "Higher concurrency",
            "difficulty": "MEDIUM"
        }
    ],
    "userId": 1,
    "fileName": "unit1.pdf",
    "createdAt": "27-02-2025"
};

// Sample test responses (multiple students)
const sampleResponses = [
    {
        "_id": { "$oid": "67c4b10965f9d3268d5a873a" },
        "testResponses": [
            {
                "question": "Which of the following is NOT a disadvantage of a centralized database system?",
                "options": "Scalability issues",
                "correctAnswer": "Improved performance"
            },
            {
                "question": "In a client-server database system, what does the back-end primarily handle?",
                "options": "Query optimization and concurrency control",
                "correctAnswer": "Query optimization and concurrency control"
            },
            {
                "question": "What is the primary difference between transaction servers and data servers?",
                "correctAnswer": "Transaction servers primarily handle transactions, while data servers handle compute-intensive tasks on the client side"
            },
            {
                "question": "In a shared-nothing parallel database architecture, what do the processors share?",
                "options": "Common disks only",
                "correctAnswer": "Neither common memory nor disks"
            },
            {
                "question": "What is the main advantage of fine-grained locking over coarse-grained locking in a database system?",
                "options": "Reduced deadlock detection complexity",
                "correctAnswer": "Higher concurrency"
            }
        ],
        "mcqId": "67c085de301dee0876d58b87",
        "userId": 1,
        "totalQuestions": 5,
        "totalCorrectAnswers": 1
    }
];

// Student data (simulated)
const sampleStudentData = [
    { id: 1, name: "Alex Johnson" },
    { id: 2, name: "Maria Garcia" },
    { id: 3, name: "John Smith" },
    { id: 4, name: "Aisha Patel" },
    { id: 5, name: "Li Wei" }
];



const MCQDashboard = () => {
    const [loading, setLoading] = useState(false);
    const [mcqData, setMcqData] = useState(sampleMcqData);
    const [testResponses, setTestResponses] = useState(sampleResponses);
    const [studentData, setStudentData] = useState(sampleStudentData);
    const { mcqId } = useParams();
    const [cookies] = useCookies();
    const token: string = cookies.token;
    const navigate = useNavigate();

    // Fetch mcqs
    const getAllMcqs = async () => {
        console.log("Token : ", token);
        const apiRequestConfig: ApiRequestConfig = {
            method: 'GET',
            endpoint: `api/mcq/all/${mcqId}`,
            headers: {
                'X-Authorization': token
            }
        };


        const response = await apiService(apiRequestConfig);
        if (response.success) {
            console.log("All Mcqs : ", response.data.data);
            setMcqData(response.data.data);
            console.log("McqData : ", mcqData);
        }
        else {
            console.error("Error fetching MCQ test data:", response.message);
            throw new Error(response.message);
        }
    }

    // Fetch solutions
    const getAllSolutions = async () => {
        console.log("Token : ", token);
        const apiRequestConfig: ApiRequestConfig = {
            method: 'GET',
            endpoint: `api/test/byMcq/${mcqId}`,
            headers: {
                'X-Authorization': token
            }
        };

        const response = await apiService(apiRequestConfig);
        if (response.success) {
            console.log("All solutions : ", response.data.data);
            setTestResponses(response.data.data);
            console.log("Test Response : ", testResponses);
        }
        else {
            console.error("Error fetching MCQ test data:", response.message);
            throw new Error(response.message);
        }
    }
    
    // Fetch usernames
    const getUsers = async () => {
        console.log("Token : ", token);
        const apiRequestConfig: ApiRequestConfig = {
            method: 'GET',
            endpoint: `api/test/${mcqId}/users`,
            headers: {
                'X-Authorization': token
            }
        };

        const response = await apiService(apiRequestConfig);
        if (response.success) {
            console.log("All users : ", response.data.data);
            setStudentData(response.data.data);
            console.log("Student names : ", testResponses);
        }
        else {
            console.error("Error fetching MCQ test data:", response.message);
            throw new Error(response.message);
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try{
                await getAllMcqs();
                await getAllSolutions();
                await getUsers();
            }
            catch(error){
                navigate("/not-found", { replace: true });
            }
            finally{
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Calculate analytics from the data
    const analyzeData = () => {
        const totalStudents = testResponses.length;
        const averageScore = testResponses.reduce((acc, curr) =>
            acc + (curr.totalCorrectAnswers / curr.totalQuestions * 100), 0) / totalStudents;

        // Calculate score distribution
        const scoreDistribution = [
            { range: '0-20%', count: 0 },
            { range: '21-40%', count: 0 },
            { range: '41-60%', count: 0 },
            { range: '61-80%', count: 0 },
            { range: '81-100%', count: 0 }
        ];

        testResponses.forEach(response => {
            const scorePercentage = (response.totalCorrectAnswers / response.totalQuestions) * 100;
            if (scorePercentage <= 20) scoreDistribution[0].count++;
            else if (scorePercentage <= 40) scoreDistribution[1].count++;
            else if (scorePercentage <= 60) scoreDistribution[2].count++;
            else if (scorePercentage <= 80) scoreDistribution[3].count++;
            else scoreDistribution[4].count++;
        });

        // Find problematic questions
        const questionStats: { [key: string]: QuestionStats } = {};
        mcqData.mcqs.forEach(mcq => {
            questionStats[mcq.question] = {
                totalAttempts: 0,
                correctAnswers: 0,
                question: mcq.question,
                correctAnswer: mcq.answer
            };
        });

        testResponses.forEach(response => {
            response.testResponses.forEach(testResponse => {
                if (questionStats[testResponse.question]) {
                    questionStats[testResponse.question].totalAttempts++;
                    if (testResponse.options === testResponse.correctAnswer) {
                        questionStats[testResponse.question].correctAnswers++;
                    }
                }
            });
        });

        const problematicQuestions = Object.values(questionStats)
            .map(q => ({
                ...q,
                incorrectPercentage: ((q.totalAttempts - q.correctAnswers) / q.totalAttempts) * 100
            }))
            .sort((a, b) => b.incorrectPercentage - a.incorrectPercentage)
            .slice(0, 3);

        // Get student scores with names
        const studentScores = testResponses.map(response => {
            const student = studentData.find(s => s.id === response.userId);
            return {
                id: response.userId,
                name: student ? student.name : `Student ${response.userId}`,
                score: (response.totalCorrectAnswers / response.totalQuestions) * 100,
                correctAnswers: response.totalCorrectAnswers,
                totalQuestions: response.totalQuestions
            };
        }).sort((a, b) => b.score - a.score);

        return {
            totalStudents,
            averageScore,
            scoreDistribution,
            problematicQuestions,
            studentScores,
            highestScore: studentScores[0]?.score || 0,
            passingRate: (studentScores.filter(s => s.score >= 60).length / totalStudents) * 100
        };
    };

    const analytics = analyzeData();

    //handle publish result
    const handlePublishResult = async () => {
        const apiRequestConfig: ApiRequestConfig = {
            method: 'POST',
            endpoint: `api/test/publishResult/${mcqId}`,
            headers: {
                'X-Authorization': token
            }
        };

        const response = await apiService(apiRequestConfig);
        if (response.success) {
            console.log("Result published successfully:", response.data);
            toast.success("Result published successfully!");
        } else {
            console.error("Error publishing result:", response.message);
            toast.error("Error publishing result: " + response.message);
        }
    };

    // Prepare chart data
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

    // Pie chart data for score distribution
    const pieData = analytics.scoreDistribution.map(item => ({
        name: item.range,
        value: item?.count
    }));

    return (
        <Box sx={{ p: 3 }}>
            {loading ? (
                <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
                    <CircularProgress />
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {/* Header */}
                    <Grid size={{ xs:12}}>
                        <Typography variant="h4" gutterBottom>MCQ Test Dashboard</Typography>
                        <Typography variant="subtitle1" color="text.secondary">
                            {mcqData.fileName} • Created on {mcqData.createdAt}
                        </Typography>
                        <Button variant="outlined" onClick={handlePublishResult}>Publish Result</Button>
                        <Divider sx={{ my: 2 }} />
                    </Grid>

                    {/* Stats Cards */}
                    <Grid size={{xs:12, md:3}}>
                        <Card>
                            <CardContent>
                                <Box display="flex" alignItems="center" gap={1}>
                                    <User size={24} color="#1976d2" />
                                    <Typography variant="h6">Students</Typography>
                                </Box>
                                <Typography variant="h3" align="center" sx={{ my: 2 }}>
                                    {analytics.totalStudents}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Total attempts for this test
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{xs:12, md:3}}>
                        <Card>
                            <CardContent>
                                <Box display="flex" alignItems="center" gap={1}>
                                    <FileText size={24} color="#2e7d32" />
                                    <Typography variant="h6">Average Score</Typography>
                                </Box>
                                <Typography variant="h3" align="center" sx={{ my: 2 }}>
                                    {analytics.averageScore.toFixed(1)}%
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Passing rate: {analytics.passingRate.toFixed(1)}%
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{xs:12, md:3}}>
                        <Card>
                            <CardContent>
                                <Box display="flex" alignItems="center" gap={1}>
                                    <School size={24} color="#9c27b0" />
                                    <Typography variant="h6">Top Score</Typography>
                                </Box>
                                <Typography variant="h3" align="center" sx={{ my: 2 }}>
                                    {analytics.highestScore.toFixed(1)}%
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    By {analytics.studentScores[0]?.name || 'N/A'}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{xs:12, md:3}}>
                        <Card>
                            <CardContent>
                                <Box display="flex" alignItems="center" gap={1}>
                                    <AlertTriangle size={24} color="#d32f2f" />
                                    <Typography variant="h6">Questions</Typography>
                                </Box>
                                <Typography variant="h3" align="center" sx={{ my: 2 }}>
                                    {mcqData.mcqs.length}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Total questions in the test
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Score Distribution Chart */}
                    <Grid size={{xs:12, md:6}}>
                        <Paper sx={{ p: 2, height: '100%' }}>
                            <Typography variant="h6" gutterBottom>Score Distribution</Typography>
                            <Box height={300} display="flex" justifyContent="center" alignItems="center">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={pieData}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={true}
                                            label={({ name, percent }) => percent>0?`${name}: ${(percent * 100).toFixed(0)}%`:""}
                                            outerRadius={80}
                                            fill="#8884d8"
                                            dataKey="value"
                                        >
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => [`${value} students`, 'Count']} />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Problematic Questions */}
                    <Grid size={{xs:12, md:6}}>
                        <Paper sx={{ p: 2, height: '100%' }}>
                            <Typography variant="h6" gutterBottom>Most Frequently Incorrectly Answered Questions</Typography>
                            <List>
                                {analytics.problematicQuestions.map((q, index) => (
                                    <ListItem key={index} divider={index < analytics.problematicQuestions.length - 1}>
                                        <ListItemText
                                            primary={
                                                <Box display="flex" alignItems="center" gap={1}>
                                                    <Chip color="error" label={`${q.incorrectPercentage.toFixed(0)}% wrong`} size="small" />
                                                    <Typography variant="body1">{q.question}</Typography>
                                                </Box>
                                            }
                                            secondary={
                                                <Box mt={1}>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Correct answer: <span style={{ color: '#2e7d32', fontWeight: 500 }}>{q.correctAnswer}</span>
                                                    </Typography>
                                                </Box>
                                            }
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>
                    </Grid>

                    {/* Student Results Table */}
                    <Grid size={{xs:12}}>
                        <Paper>
                            <Box p={2} display="flex" justifyContent="space-between" alignItems="center">
                                <Typography variant="h6">Student Results</Typography>
                                {/* <Button variant="contained" size="small">Download CSV</Button> */}
                            </Box>
                            <Divider />
                            <TableContainer sx={{ maxHeight: 400 }}>
                                <Table stickyHeader>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Student Name</TableCell>
                                            <TableCell align="center">Score</TableCell>
                                            <TableCell align="center">Correct Answers</TableCell>
                                            <TableCell align="center">Status</TableCell>
                                            <TableCell align="right">Action</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {analytics.studentScores.map((student) => (
                                            <TableRow key={student.id}>
                                                <TableCell>{student.name}</TableCell>
                                                <TableCell align="center">{student.score.toFixed(1)}%</TableCell>
                                                <TableCell align="center">{student.correctAnswers}/{student.totalQuestions}</TableCell>
                                                <TableCell align="center">
                                                    <Chip
                                                        label={student.score >= 50 ? "Passed" : "Failed"}
                                                        color={student.score >= 50 ? "success" : "error"}
                                                        size="small"
                                                    />
                                                </TableCell>
                                                {/* <TableCell align="right">
                                                    <Button size="small" variant="outlined">View Details</Button>
                                                </TableCell> */}
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Paper>
                    </Grid>

                    {/* All Questions List */}
                    <Grid size={{xs:12}}>
                        <Paper sx={{ p: 2 }}>
                            <Typography variant="h6" gutterBottom>All Test Questions</Typography>
                            <TableContainer>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Question</TableCell>
                                            <TableCell>Correct Answer</TableCell>
                                            <TableCell align="center">Difficulty</TableCell>
                                            <TableCell align="center">Correct Responses</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {mcqData.mcqs.map((mcq, index) => {
                                            const questionStat: QuestionStats = analytics.problematicQuestions.find(q => q.question === mcq.question) || {
                                                totalAttempts: 0,
                                                correctAnswers: 0,
                                                question: mcq.question,
                                                correctAnswer: mcq.answer
                                            };
                                            const correctPercentage = questionStat.correctAnswers
                                                ? (questionStat.correctAnswers / questionStat.totalAttempts) * 100
                                                : 0;

                                            return (
                                                <TableRow key={index}>
                                                    <TableCell>{mcq.question}</TableCell>
                                                    <TableCell>{mcq.answer}</TableCell>
                                                    <TableCell align="center">
                                                        <Chip
                                                            label={mcq.difficulty}
                                                            color={mcq.difficulty === "EASY" ? "success" : mcq.difficulty === "MEDIUM" ? "warning" : "error"}
                                                            size="small"
                                                        />
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        {questionStat.correctAnswers
                                                            ? `${questionStat.correctAnswers}/${questionStat.totalAttempts} (${correctPercentage.toFixed(0)}%)`
                                                            : "No data"}
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Paper>
                    </Grid>
                </Grid>
            )}
            <ToastContainer 
            position="bottom-left" 
            autoClose={3000} 
            hideProgressBar={false} 
            newestOnTop={false} 
            closeOnClick rtl={false} 
            pauseOnFocusLoss 
            draggable 
            pauseOnHover />
        </Box>
    );
};

export default MCQDashboard;