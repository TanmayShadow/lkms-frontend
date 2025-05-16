import McqComponent from '@/components/ui/McqComponent';
import { ApiRequestConfig } from '@/types/api.types';
import { MCQQuestion } from '@/types/mcq.types';
import apiService from '@/utils/apiService';
import { Button, createTheme, CssBaseline, Modal, Paper, ThemeProvider, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react'
import { useCookies } from 'react-cookie';
import { useNavigate, useParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import TestPopupComponent from '@/components/ui/TestPopupComponent';
import {
    CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

export default function Mcq() {
    const { mcqId } = useParams();
    const theme = createTheme({
        palette: {
            primary: {
                main: '#1976d2',
            },
            secondary: {
                main: '#dc004e',
            },
            success: {
                main: '#2e7d32',
            },
        },
        typography: {
            fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
            h4: {
                fontWeight: 600,
            },
        },
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        textTransform: 'none',
                    },
                },
            },
        },
    });


    // const mcqData = [
    //     {
    //         id: 1,
    //         question: "What is the primary purpose of a 'Commit Log' in Cassandra?",
    //         options: [
    //             "To store the compressed data files on disk.",
    //             "To maintain a log of all new data for recovery purposes.",
    //             "To cache frequently accessed rows in memory.",
    //             "To manage the connections between nodes in the cluster."
    //         ]
    //     },
    //     {
    //         id: 2,
    //         question: "Which consistency level guarantees that a write operation will be written to at least a quorum of replicas before responding to the client?",
    //         options: [
    //             "ONE",
    //             "ALL",
    //             "QUORUM",
    //             "ANY"
    //         ]
    //     },
    //     {
    //         id: 3,
    //         question: "In Cassandra, what is a 'Keyspace'?",
    //         options: [
    //             "A container for tables",
    //             "A primary key in a table",
    //             "A service for authentication",
    //             "A type of index"
    //         ]
    //     },
    //     {
    //         id: 4,
    //         question: "Which of the following is a partitioning strategy in Cassandra?",
    //         options: [
    //             "Range Partitioning",
    //             "Consistent Hashing",
    //             "B-Tree Partitioning",
    //             "Cluster Partitioning"
    //         ]
    //     },
    //     {
    //         id: 5,
    //         question: "What is the role of a 'SSTable' in Cassandra?",
    //         options: [
    //             "Stores write-ahead logs",
    //             "Persists immutable data files on disk",
    //             "Maintains cluster-wide metadata",
    //             "Handles replication and sharding"
    //         ]
    //     },
    //     {
    //         id: 6,
    //         question: "Which of the following statements about Cassandra’s data model is TRUE?",
    //         options: [
    //             "Tables in Cassandra must have a fixed schema.",
    //             "Each row in Cassandra has a unique primary key.",
    //             "Cassandra does not support secondary indexes.",
    //             "Cassandra does not support partitioning."
    //         ]
    //     },
    //     {
    //         id: 7,
    //         question: "Which command is used to create a Keyspace in Cassandra?",
    //         options: [
    //             "CREATE DATABASE",
    //             "CREATE TABLE",
    //             "CREATE KEYSPACE",
    //             "CREATE SCHEMA"
    //         ]
    //     },
    //     {
    //         id: 8,
    //         question: "Which consistency level ensures that data is written to all replicas before an acknowledgment is sent?",
    //         options: [
    //             "ONE",
    //             "QUORUM",
    //             "ALL",
    //             "TWO"
    //         ]
    //     },
    //     {
    //         id: 9,
    //         question: "What happens during a 'Compaction' in Cassandra?",
    //         options: [
    //             "Merges SSTables to optimize performance",
    //             "Deletes old commit logs",
    //             "Creates new partitions",
    //             "Indexes new records"
    //         ]
    //     },
    //     {
    //         id: 10,
    //         question: "Which of the following is NOT a feature of Apache Cassandra?",
    //         options: [
    //             "High Availability",
    //             "Automatic Sharding",
    //             "ACID Transactions",
    //             "Horizontal Scalability"
    //         ]
    //     },
    //     {
    //         id: 11,
    //         question: "How does Cassandra handle node failures?",
    //         options: [
    //             "Through automatic failover and hinted handoff",
    //             "By shutting down the entire cluster",
    //             "By performing a manual backup and restore",
    //             "By using a single point of failure recovery"
    //         ]
    //     },
    //     {
    //         id: 12,
    //         question: "Which tool is used to interact with Cassandra from the command line?",
    //         options: [
    //             "CQLSH",
    //             "MySQL CLI",
    //             "Cassandra Console",
    //             "Mongo Shell"
    //         ]
    //     },
    //     {
    //         id: 13,
    //         question: "In Cassandra, what does 'Tunable Consistency' mean?",
    //         options: [
    //             "You can adjust the level of consistency per query.",
    //             "Cassandra does not enforce any consistency.",
    //             "It guarantees strong consistency at all times.",
    //             "It automatically adjusts consistency based on load."
    //         ]
    //     },
    //     {
    //         id: 14,
    //         question: "Which type of replication strategy is commonly used in Cassandra?",
    //         options: [
    //             "Simple Replication",
    //             "NetworkTopologyStrategy",
    //             "Master-Slave Replication",
    //             "Single Node Replication"
    //         ]
    //     },
    //     {
    //         id: 15,
    //         question: "How does Cassandra ensure data durability?",
    //         options: [
    //             "By writing to the Commit Log before memory tables",
    //             "By using synchronous disk writes only",
    //             "By keeping all data in memory",
    //             "By relying solely on replication"
    //         ]
    //     }
    // ];
    const [mcqData, setMcqData] = useState<MCQQuestion[]>([]);
    const [testTime, setTestTime] = useState<number>(0);
    const [cookies] = useCookies();
    const token: string = cookies.token;
    const [isTestAlreadySubmitted, setIsTestAlreadySubmitted] = useState<boolean>(false);
    const navigate = useNavigate();
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [isTestStarted,setIsTestStarted] = useState(false);
    // const [isFullScreen, setIsFullScreen] = useState(false);

    const fullScreenHandler = (ele)=>{
        let element = document.getElementById("mcqComponent");
        console.log("Element : ",element);
        let isFullScreen = document.fullScreenElement;
        console.log("is full screen : ",isFullScreen);
        // console.log("IsTestSubmitted : ",isTestSubmitted);
        if(isFullScreen)
        {
            console.log("E : ",e);
            
            if (document.exitFullscreen)
                document.exitFullscreen();
              else if (document.mozCancelFullScreen)
                document.mozCancelFullScreen();
              else if (document.webkitExitFullscreen)
                document.webkitExitFullscreen();
              else if (document.msExitFullscreen)
                document.msExitFullscreen();
            // setIsFullScreen(true);
            console.log("isFullScreen : ",isFullScreen);
        }
        else
        {
            if (element.requestFullscreen)
                element.requestFullscreen();
              else if (element.mozRequestFullScreen)
                element.mozRequestFullScreen();
              else if (element.webkitRequestFullscreen)
                element.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
              else if (element.msRequestFullscreen)
                element.msRequestFullscreen();
            // setIsFullScreen(false);
            console.log("isFullScreen : ",isFullScreen);
        }
        console.log("isFullScreen : ",isFullScreen);
    }

    useEffect(() => {
        // document.addEventListener('fullscreenchange',fullScreenHandler);
        document.body.request
        // Fetch MCQs from API
        console.log('Fetching data for MCQ ID:', mcqId);
        const fetchData = async () => {
            const apiRequest: ApiRequestConfig = {
                endpoint: `api/mcq/${mcqId}`,
                method: 'GET',
                headers: {
                    'X-Authorization': token
                }
            };
            const response = await apiService(apiRequest);
            if (response.success) {
                setMcqData(response.data.data);
                setTestTime(response.data.metadata.testTime);
                setIsPopupOpen(true);
                console.log('MCQ Data:', response.data.data);
            }
            else {
                if (response.status === 409) {
                    setIsTestAlreadySubmitted(true);
                    console.log('Error:', response.message);
                }
                else if(response.status === 401) {
                    console.log('Error:', response.message);
                    navigate("/login");
                }
            }
        };
        fetchData();

    }, []);

    const saveTest = async (answers: Record<number, number>, setExamCompleted: React.Dispatch<React.SetStateAction<boolean>>) => {
        console.log('Saving answers:', answers);
        type selectedQuestionAnswerssType = {
            question: string,
            options: string,
        }
        const selectedQuestionAnswerss: selectedQuestionAnswerssType[] = [];
        let i = 0;
        for (i = 0; i < mcqData.length; i++) {
            let selectedOption: string | null;
            if (answers[i] === undefined || answers[i] === null) {
                console.log(`Question ${mcqData[i].question}: Option not answered`);
                answers[i] = -1;
                selectedOption = "Not Attempted";
            } else {
                selectedOption = mcqData[i].options[answers[i]];
            }
            selectedQuestionAnswerss.push({ question: mcqData[i].question, options: selectedOption });
        }
        console.log("Selected Question Answers : ", selectedQuestionAnswerss);

        const apiRequest: ApiRequestConfig = {
            endpoint: `api/test/submitTest/${mcqId}`,
            method: 'POST',
            body: {
                testResponses: selectedQuestionAnswerss
            },
            headers: {
                'X-Authorization': token
            }
        };
        if(isTestAlreadySubmitted){
            toast.error("Test Already Attempted");
            return;
        }
        const response = await apiService(apiRequest);
        console.log('Response:', response);
        if (response.success) {
            console.log("Test Submitted Successfully");
            setExamCompleted(true);
        } else {
            console.log("Test Submission Failed | error:", response.message);
            toast.error(response.message);
        }
        setIsTestAlreadySubmitted(true);
        if (document.exitFullscreen)
            document.exitFullscreen();
        else if (document.mozCancelFullScreen)
            document.mozCancelFullScreen();
        else if (document.webkitExitFullscreen)
            document.webkitExitFullscreen();
        else if (document.msExitFullscreen)
            document.msExitFullscreen(); 

    };
    
  
  const handleStartTest = () => {
    console.log('Test started!');
    fullScreenHandler(null);
    setIsPopupOpen(false);
    // Add your test initialization logic here
  };
    return (
        <div>
            <TestPopupComponent
        open={isPopupOpen}
        onClose={() => {
            navigate("/home");
            setIsPopupOpen(false);
        } }
        onStart={handleStartTest}
        totalQuestions={mcqData.length}
        totalTime={`${testTime} Minutes`}
        rules={[
          "1. 1 mark per question",
          "2. Once Started, the Test Cannot Be Paused or Resumed",
          "3. Window Switching is Not Allowed"
        ]}
      />
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {
                    mcqData.length > 0 && 
                    <McqComponent
                        mcqs={mcqData}
                        timeLimit={testTime} 
                        onSave={saveTest}
                        isPopupOpen={isPopupOpen}
                        id="mcqComponent"
                    />
                }
                {/* Completion Modal */}
                <Modal
                    open={isTestAlreadySubmitted}
                    aria-labelledby="exam-complete-modal"
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Paper sx={{ p: 4, maxWidth: 500, mx: 2, textAlign: 'center' }}>
                        <CheckCircleIcon color="success" sx={{ fontSize: 60, mb: 2 }} />
                        <Typography variant="h5" id="exam-complete-modal" gutterBottom>
                            Test Already Attempted
                        </Typography>
                        {/* <Typography variant="body1" sx={{ mb: 3 }}>
                            Test is already attempted
                        </Typography> */}
                        <Button variant="outlined" onClick={() => { navigate("/home") }}>Close</Button>
                    </Paper>
                </Modal>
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
            </ThemeProvider>
        </div>
    )
}
