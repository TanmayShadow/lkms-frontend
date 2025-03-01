import McqComponent from '@/components/ui/McqComponent';
import { ApiRequestConfig } from '@/types/api.types';
import { MCQQuestion } from '@/types/mcq.types';
import apiService from '@/utils/apiService';
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import React, { useEffect, useState } from 'react'
import { useCookies } from 'react-cookie';
import { useParams } from 'react-router-dom';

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
    const [cookies] = useCookies();
    const token: string = cookies.token;

    useEffect(() => {
        // Fetch data from API
        console.log('Fetching data for MCQ ID:', mcqId);
        const fetchData = async () => {
            const apiRequest: ApiRequestConfig = {
                endpoint: `api/mcq/${mcqId}`,
                method: 'GET',
                headers: {
                    'X-Authorization': token
                }
            };
            const resposne = await apiService(apiRequest);
            if (resposne.success) {
                setMcqData(resposne.data.data);
                console.log('MCQ Data:', resposne.data.data);
            }
            else {
                console.log('Error:', resposne.message);
            }
        }
        fetchData();

    }, []);

    const saveTest = (answers: Record<number, number>) => {
        console.log('Saving answers:', answers);
        type selectedQuestionAnswerssType = {
            question:string,
            options:string,
        }
        const selectedQuestionAnswerss:selectedQuestionAnswerssType[] = [];
        let i=0;
        for(i=0;i<mcqData.length;i++){
            let selectedOption:string|null;
            if(answers[i]===undefined || answers[i] === null){
                console.log(`Question ${mcqData[i].question}: Option not answered`);
                answers[i]=-1;
                selectedOption = "null";
            }else{
                selectedOption = mcqData[i].options[answers[i]];
            }
            selectedQuestionAnswerss.push({question:mcqData[i].question,options:selectedOption});
        }
        console.log("Selected Question Answers : ",selectedQuestionAnswerss);
        
    };
    return (
        <div>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {
                    mcqData.length > 0 &&
                    <McqComponent
                        mcqs={mcqData}
                        timeLimit={60} // 60 minutes
                        onSave={saveTest}
                    />
                }
            </ThemeProvider>
        </div>
    )
}
