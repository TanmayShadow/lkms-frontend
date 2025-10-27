import React, { useRef, useState } from 'react'
import url from '@/utils/url.constants.json';
import Button from '@mui/material/Button';
import "./FileToMCQ.module.css";
import axios from 'axios';
import FileUpload from '@/components/ui/FileUpload';
import { Box, CircularProgress, createTheme, MenuItem, TextField, ThemeProvider, useMediaQuery, useTheme } from '@mui/material';

import { green } from '@mui/material/colors';
import MCQEditor from '@/components/ui/MCQEditor';
import { useCookies } from 'react-cookie';
import { DecodedToken } from '@/types/auth.types';
import useAuth from '@/hooks/useAuth';
import { MCQ } from '@/types/mcq.types';
import { ApiRequestConfig } from '@/types/api.types';
import apiService from '@/utils/apiService';
import ListingComponent from '@/components/ui/ListingComponent';
import { useNavigate } from 'react-router-dom';

// interface MCQ {
//     id: number;
//     question: string;
//     options: string[];
//     answer?: number;
// }

export default function FileToMCQ() {
    const [saveTrigger, setSaveTrigger] = useState<number>(1);
    const [cookies] = useCookies();
    const token: string = cookies.token;
    const navigate = useNavigate();
    // console.log("Token : ", token);

    let decodedToken: DecodedToken | null = useAuth();
    if(decodedToken==null || decodedToken?.role.toUpperCase()!="TEACHER"){
        navigate("/home");
    }
    // const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isEnabled, setIsEnabled] = useState<boolean>(false);
    const handleFileSelect = (file: File | null) => {
        if (file) {
            console.log('Selected file:', file.name);
            setSelectedFile(file);
            setIsEnabled(true);
            console.log("File : ", file);
        }
        else {
            setSelectedFile(null);
            setIsEnabled(false);
            // setLoading(false);
        }
    };
    const [mcq, setMcq] = useState<MCQ[] | null>(null);

    const handleFileUpload = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        if (!loading) {
            setSuccess(false);
            setLoading(true);
            setIsEnabled(false);
            const formData = new FormData();
            // const file = event.target.elements.fileInput.files[0];
            if (selectedFile) {
                formData.append('file', selectedFile);
            }
            formData.append("noOfQuestions", noOfQuestions)
            formData.append("difficultyLevel", selectedDifficulty)

            try {
                const response = await axios.post(`${url.BASE_URL}${url.AI_PATH}/upload/`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data', 'X-Authorization': token ? token : "" },
                    onUploadProgress: (progressEvent) => {
                        //   const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        //   setUploadProgress(percentCompleted);
                    },
                });
                console.log("Upload File Response : ", response);

                let parsedResponse = response?.data?.questions;

                if (typeof parsedResponse === "string") {
                parsedResponse = JSON.parse(parsedResponse);
                }
                console.log("Parsed Response : ", parsedResponse);
                // setMcq(null);
                // setMcq((prevMcqs) => prevMcqs ? [...prevMcqs, parsedResponse] : [parsedResponse]);
                setMcq(parsedResponse)
                console.log("MCQ after response : ", mcq);
                setSelectedFile(selectedFile);
                //   setUploadComplete(true);
            } catch (error) {
                console.error('Error uploading file:', error);
                //   setUploadError('Failed to upload file. Please try again.');
            }
            setSuccess(true);
            setLoading(false);
            setIsEnabled(true);
        }
    };
    const difficulty = [
        {
            value: 'EASY',
            label: 'Easy',
        },
        {
            value: 'MEDIUM',
            label: 'Medium',
        },
        {
            value: 'HARD',
            label: 'Hard',
        }
    ];
    const [selectedDifficulty, setSelectedDifficulty] = useState<string>('MEDIUM');
    const [noOfQuestions, setNoOfQuestions] = useState<string>("5");
    const theme = createTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const inputSx = {
        borderRadius: '8px',
        '& .MuiInputBase-root': {
            borderColor: 'rgb(66 66 66 / 60%)',
        },
        '& .MuiOutlinedInput-notchedOutline': {
            borderWidth: "2px",
            borderColor: 'rgb(66 66 66 / 60%)'
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#1F1F1F',
        },
        width: isMobile ? "210px" : "30%"
    }

    // Handle change event
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedDifficulty(event.target.value);
    };
    const noOfQuestionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setNoOfQuestions(event.target.value);
    }

    // Handle Spinner after form submit
    const [loading, setLoading] = React.useState(false);
    const [success, setSuccess] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

    const buttonSx = {
        ...(success && {
            bgcolor: green[500],
            '&:hover': {
                bgcolor: green[700],
            },
        }),
    };

    React.useEffect(() => {
        return () => {
            clearTimeout(timer.current);
        };
    }, []);

    // const handleButtonClick = () => {
    //     if (!loading) {
    //         setSuccess(false);
    //         setLoading(true);
    //         timer.current = setTimeout(() => {
    //             setSuccess(true);
    //             setLoading(false);
    //         }, 2000);
    //     }
    // };

    // const theme = createTheme();

    const sampleMCQs = [
        {
            question: "What is the primary problem addressed by the Kshitij platform?",
            options: [
                "Lack of access to online learning resources.",
                "Inefficient knowledge dissemination due to fragmented LMS and KMS systems.",
                "High cost of implementing traditional LMS and KMS systems.",
                "Limited student engagement in online learning platforms."
            ],
            answer: "Inefficient knowledge dissemination due to fragmented LMS and KMS systems.",
            difficulty: "medium"
        },
        {
            question: "New Tech addressed by the Kshitij platform?",
            options: [
                "Lack of access to online learning resources.",
                "Inefficient knowledge dissemination due to fragmented LMS and KMS systems.",
                "High cost of implementing traditional LMS and KMS systems.",
                "Limited student engagement in online learning platforms."
            ],
            answer: "Limited student engagement in online learning platforms.",
            difficulty: "hard"
        }
        // ... other questions
    ]
    const handleSaveMCQs = async (updatedMCQs: MCQ[], testTime: string) => {
        // Handle saving
        console.log(updatedMCQs)
        const newRequestBody = { "mcq": updatedMCQs, "fileName": selectedFile?.name };
        const apiRequestConfig: ApiRequestConfig = {
            endpoint: 'api/mcq/save',
            method: 'POST',
            body: updatedMCQs,
            headers: {
                "X-Authorization": token ? token : "",
                "X-FileName": selectedFile?.name ? selectedFile?.name : "",
                "X-TestTime": testTime,
            }
        };
        const response = await apiService(apiRequestConfig);
        console.log(response);
        if (response.success) {
            console.log("MCQs saved successfully");
            setSaveTrigger(saveTrigger + 1);
        }
        else
            console.log("MCQs not saved | Error : ", response.message);
    }

    return (
        <Box mt="2rem">
            <Box display="flex"
                justifyContent="center"
                alignItems="center"
                ml="auto"
                mr="auto">

                <form style={{ width: "50vw !important" }}>
                    <ThemeProvider theme={theme}>
                        <FileUpload
                            maxSize={5 * 1024 * 1024} // 5MB
                            onFileSelect={handleFileSelect}
                            sx={{ maxWidth: "80vw" }}
                        />
                    </ThemeProvider>
                    <Box className="form-element-box" sx={{
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        justifyContent: "space-around",
                        alignItems: "center",
                        marginTop: "25px",
                        marginBottom: "25px"
                    }}>
                        <TextField
                            id="outlined-number"
                            label="No. of Questions"
                            type="number"
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                            value={noOfQuestions}
                            onChange={noOfQuestionChange}
                            sx={inputSx}
                        />
                        <TextField
                            id="outlined-select-difficulty"
                            select
                            label="Select Difficulty"
                            value={selectedDifficulty}
                            onChange={handleChange}
                            variant="outlined"
                            fullWidth
                            size="medium"
                            margin="normal"
                            sx={inputSx}

                        >
                            {difficulty.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Box>
                    {/* <Button variant="contained" color="primary" type="submit" disabled={!selectedFile ? true : false}>
                    Generate Questions
                </Button> */}
                    <Box sx={{ m: 1, position: 'relative' }}>
                        <Button
                            variant="contained"
                            sx={buttonSx}
                            disabled={!isEnabled || (noOfQuestions.length <= 0) ? true : false}
                            onClick={handleFileUpload}
                        >
                            Generate Questions
                        </Button>
                        {loading && (
                            <CircularProgress
                                size={24}
                                sx={{
                                    color: green[500],
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    marginTop: '-12px',
                                    marginLeft: '-12px',
                                }}
                            />
                        )}
                    </Box>
                </form >
            </Box >
            {
                mcq &&
                <Box sx={{ maxHeight: 600, overflowY: 'scroll', overflowX: "hidden", width: "70vw", mt: "2rem", ml: "-7%" }}>
                    <MCQEditor initialMCQs={mcq} onSave={handleSaveMCQs} />
                </Box>
            }
            <Box mt="2rem">
                <ListingComponent saveTrigger={saveTrigger}/>
            </Box>
        </Box>
    )
}