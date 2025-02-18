import { FC, useState, useEffect } from 'react'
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
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import SaveIcon from '@mui/icons-material/Save'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

type DifficultyAPI = 'EASY' | 'MEDIUM' | 'HARD'
type DifficultyUI = 'easy' | 'medium' | 'hard'

type MCQ = {
  question: string
  options: string[]
  answer: string
  difficulty: DifficultyAPI | DifficultyUI
}

type MCQEditorProps = {
  initialMCQs: MCQ[]
  onSave: (mcqs: MCQ[]) => void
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

  useEffect(() => {
    console.log("Initial MCQs : ",initialMCQs);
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
    onSave(mcqsForAPI)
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

  const MCQCard = ({ mcq, index }: { mcq: MCQ; index: number }) => {
    const isEditing = editingId === index
    const difficultyColor = getDifficultyColor(mcq.difficulty as DifficultyUI)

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
            fullWidth
            multiline
            rows={2}
            variant="outlined"
            value={mcq.question}
            onChange={(e) => {
              setMcqs(prevMcqs => 
                prevMcqs.map((m, i) => 
                  i === index ? { ...m, question: e.target.value } : m
                )
              )
            }}
            disabled={!isEditing}
            sx={{ mb: 3 }}
          />

          <RadioGroup
            value={mcq.answer}
            onChange={(e) => {
              setMcqs(prevMcqs => 
                prevMcqs.map((m, i) => 
                  i === index ? { ...m, answer: e.target.value } : m
                )
              )
            }}
          >
            {mcq.options.map((option, optionIndex) => (
              <Box 
                key={optionIndex} 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  mb: 1 
                }}
              >
                <FormControlLabel
                  value={option}
                  control={<Radio />}
                  label=""
                  disabled={!isEditing}
                />
                <TextField
                  fullWidth
                  value={option}
                  onChange={(e) => {
                    setMcqs(prevMcqs => 
                      prevMcqs.map((m, i) => {
                        if (i !== index) return m
                        const newOptions = [...m.options]
                        newOptions[optionIndex] = e.target.value
                        return { ...m, options: newOptions }
                      })
                    )
                  }}
                  disabled={!isEditing}
                  variant="outlined"
                  size="small"
                  sx={{ ml: 1 }}
                />
                {(mcq?.answer === option || mcq?.answer.charCodeAt(0)-65==optionIndex ) && (
                  <CheckCircleIcon color="success" sx={{ ml: 1 }} />
                )}
              </Box>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper 
        elevation={3} 
        sx={{ 
          p: 3, 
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
          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<SaveIcon />}
            onClick={handleSaveAll}
            sx={{ 
              px: 4,
              py: 1.5,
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