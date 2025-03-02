import { FC, useState, useEffect, useRef } from 'react'
import {
    Box,
    Card,
    CardContent,
    TextField,
    Radio,
    RadioGroup,
    FormControlLabel,
    Typography,
    Button,
    Paper,
    Container,
    IconButton,
    Snackbar,
    Select,
    MenuItem,
    FormControl,
    useMediaQuery,
    createTheme,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import SaveIcon from '@mui/icons-material/Save'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import CancelIcon from '@mui/icons-material/Cancel'
import { MCQ, DifficultyAPI, DifficultyUI } from '@/types/mcq.types'

// type DifficultyAPI = 'EASY' | 'MEDIUM' | 'HARD'
// type DifficultyUI = 'easy' | 'medium' | 'hard'

// type MCQ = {
//     question: string
//     options: string[]
//     answer: string
//     difficulty: DifficultyAPI | DifficultyUI
// }

type MCQEditorProps = {
    initialMCQs: MCQ[]
    onSave: (mcqs: MCQ[], testTime: string) => void
}

const convertDifficultyToUI = (difficulty: DifficultyAPI | DifficultyUI): DifficultyUI => {
    return difficulty.toLowerCase() as DifficultyUI
}

const convertDifficultyToAPI = (difficulty: DifficultyUI): DifficultyAPI => {
    return difficulty.toUpperCase() as DifficultyAPI
}

function MCQEditor({ initialMCQs, onSave }: MCQEditorProps) {
    // Initialize with normalized difficulties
    const normalizedInitialMCQs = initialMCQs.map(mcq => ({
        ...mcq,
        difficulty: convertDifficultyToUI(mcq.difficulty)
    }))

    const [mcqs, setMcqs] = useState<MCQ[]>(normalizedInitialMCQs)
    const [editingId, setEditingId] = useState<number | null>(null)
    const [snackbarOpen, setSnackbarOpen] = useState(false)
    const [testTime, setTestTime] = useState<string>("60");
    const testTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTestTime(event.target.value);
    }

    useEffect(() => {
        console.log("Initial MCQs : ", initialMCQs);
        setMcqs(initialMCQs.map(mcq => ({
            ...mcq,
            difficulty: convertDifficultyToUI(mcq.difficulty)
        })))
    }, [initialMCQs])

    const handleSaveAll = () => {
        const mcqsForAPI = mcqs.map(mcq => ({
            ...mcq,
            difficulty: convertDifficultyToAPI(mcq.difficulty as DifficultyUI)
        }))
        onSave(mcqsForAPI, testTime)
        setSnackbarOpen(true)
        setEditingId(null)
    }

    const getDifficultyColor = (difficulty: DifficultyUI) => {
        switch (difficulty) {
            case 'easy': return '#4caf50'
            case 'medium': return '#ff9800'
            case 'hard': return '#f44336'
            default: return 'inherit'
        }
    }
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
        // width: isMobile ? "210px" : "30%"
    }

    const MCQCard = ({ mcq, index }: { mcq: MCQ; index: number }) => {
        const isEditing = editingId === index
        const difficultyColor = getDifficultyColor(mcq.difficulty as DifficultyUI)
        const [mcqQuestion, setMcqQuestion] = useState<string>(mcq.question);
        const [mcqOptions, setMcqOptions] = useState<string[]>(mcq.options);
        const [mcqAnswer, setMcqAnswer] = useState<string>(mcq.answer);
        const mcqAnswerIndex = mcqOptions.findIndex(option => option === mcqAnswer);
        const onUpdateMcq = () => {
            setMcqs(prevMcqs =>
                prevMcqs.map((m, i) =>
                    i === index ? { ...m, question: mcqQuestion, options: mcqOptions, answer: mcqAnswer } : m
                )
            )
            console.log("Updated MCQ : ", mcqs);
        }

        const theme = createTheme();
        const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
        

        // const questionInputRef = useRef<HTMLInputElement>(null);
        // useEffect(() => {
        //     if (isEditing && questionInputRef.current) {
        //         questionInputRef.current.focus(); // Automatically refocus if needed
        //         const length = questionInputRef.current.value.length;
        //         questionInputRef.current.setSelectionRange(length, length);
        //     }
        // }, [isEditing]);

        // const option1InputRef = useRef<HTMLInputElement>(null);
        // useEffect(() => {
        //     if (isEditing && option1InputRef.current) {
        //         option1InputRef.current.focus(); // Automatically refocus if needed
        //         const length = option1InputRef.current.value.length;
        //         option1InputRef.current.setSelectionRange(length, length);
        //     }
        // }, [isEditing]);

        return (
            <Card
                sx={{
                    mb: 3,
                    position: 'relative',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: 4
                    }
                }}
            >
                <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography variant="h6" color="primary" sx={{ mr: 2 }}>
                                Question {index + 1}
                            </Typography>
                            <IconButton
                                onClick={() => setEditingId(isEditing ? null : index)}
                                color={isEditing ? 'primary' : 'default'}
                            >
                                <EditIcon />
                            </IconButton>
                        </Box>
                        <FormControl sx={{ minWidth: 120 }}>
                            <Select
                                size="small"
                                value={mcq.difficulty}
                                onChange={(e) => {
                                    const newDifficulty = e.target.value as DifficultyUI
                                    setMcqs(prevMcqs =>
                                        prevMcqs.map((m, i) =>
                                            i === index ? { ...m, difficulty: newDifficulty } : m
                                        )
                                    )
                                }}
                                disabled={!isEditing}
                                sx={{
                                    color: difficultyColor,
                                    '& .MuiSelect-select': {
                                        color: difficultyColor,
                                    },
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: difficultyColor,
                                    },
                                }}
                            >
                                <MenuItem value="easy">Easy</MenuItem>
                                <MenuItem value="medium">Medium</MenuItem>
                                <MenuItem value="hard">Hard</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <TextField
                        // inputRef={questionInputRef}
                        fullWidth
                        multiline
                        rows={2}
                        variant="outlined"
                        // value={mcq.question}
                        value={mcqQuestion}
                        onChange={(e) => {
                            //   setMcqs(prevMcqs => 
                            //     prevMcqs.map((m, i) => 
                            //       i === index ? { ...m, question: e.target.value } : m
                            //     )
                            //   )
                            // setMcqs(prevMcqs => {
                            //     const updatedMcqs = [...prevMcqs]; // Create a shallow copy
                            //     updatedMcqs[index] = { ...updatedMcqs[index], question: e.target.value }; // Update only the question
                            //     return updatedMcqs; // Return the updated array
                            // });
                            setMcqQuestion(e.target.value);
                        }}
                        disabled={!isEditing}
                        sx={{ mb: 3 }}
                    />

                    <RadioGroup
                        value={mcqAnswer}
                        onChange={(e) => {
                            setMcqAnswer(e.target.value);
                        }}
                    >
                        {
                            mcqOptions.map((option, optionIndex) => (
                                <Box
                                    key={optionIndex}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        mb: 1
                                    }}
                                >
                                    <FormControlLabel
                                        value={mcqOptions[optionIndex]}
                                        control={<Radio />}
                                        label=""
                                        disabled={!isEditing}
                                    />
                                    <TextField
                                        // inputRef={option1InputRef}
                                        fullWidth
                                        value={mcqOptions[optionIndex]}
                                        onChange={(e) => {
                                            // setMcqs(prevMcqs =>
                                            //     prevMcqs.map((m, i) => {
                                            //         if (i !== index) return m
                                            //         const newOptions = [...m.options]
                                            //         newOptions[optionIndex] = e.target.value
                                            //         return { ...m, options: newOptions }
                                            //     })
                                            // )
                                            const updatedOption = e.target.value;
                                            // if(optionIndex===mcqAnswerIndex)
                                            //     setMcqAnswer(updatedOption);
                                            // Update mcqOptions directly
                                            setMcqOptions((prevOptions) => {
                                                const updatedOptions = [...prevOptions];
                                                updatedOptions[optionIndex] = updatedOption; // Only update the option at optionIndex
                                                return updatedOptions;
                                            });
                                        }}
                                        disabled={!isEditing}
                                        variant="outlined"
                                        size="small"
                                        sx={{ ml: 1 }}
                                    />
                                    {(mcqAnswer === option) && (
                                        <CheckCircleIcon color="success" sx={{ ml: 1 }} />
                                    )}
                                </Box>
                            ))}
                    </RadioGroup>
                    {isEditing && (
                        <>
                            <IconButton
                                aria-label="confirm"
                                color="success"
                                sx={{
                                    p: 1.5,
                                    fontSize: "large"
                                }}
                                onClick={() => onUpdateMcq()}
                            >
                                <CheckCircleIcon />
                            </IconButton>
                            <IconButton
                                aria-label="cancel"
                                color="error"
                                sx={{ p: 1.5 }}
                            // onClick={() => setLocalValue(option)} // Reset to original value
                            >
                                <CancelIcon />
                            </IconButton>
                        </>
                    )}
                </CardContent>
            </Card>
        )
    }

    return (
        <Container sx={{ py: 4 }}>
            <Paper
                elevation={3}
                sx={{
                    p: 2,
                    mb: 4,
                    backgroundColor: '#f5f5f5',
                    borderRadius: 2
                }}
            >
                <Typography variant="h4" gutterBottom align="center" color="primary">
                    MCQ Editor
                </Typography>

                {mcqs.map((mcq, index) => (
                    <MCQCard key={index} mcq={mcq} index={index} />
                ))}
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <TextField
                        id="outlined-number"
                        label="Time (in minutes)"
                        type="number"
                        slotProps={{
                            inputLabel: {
                                shrink: true,
                            },
                        }}
                        value={testTime}
                        onChange={testTimeChange}
                        sx={inputSx}
                        required
                    />
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        startIcon={<SaveIcon />}
                        onClick={handleSaveAll}
                        sx={{
                            borderRadius: 2,
                            boxShadow: 2,
                            '&:hover': {
                                transform: 'scale(1.02)',
                                boxShadow: 4
                            }
                        }}
                    >
                        Save All Changes
                    </Button>
                </Box>
            </Paper>

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={() => setSnackbarOpen(false)}
                message="All changes saved successfully!"
            />
        </Container>
    )
}

export default MCQEditor