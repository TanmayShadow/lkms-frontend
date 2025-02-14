import { FC, useState } from 'react'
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
  InputLabel,
  FormControl,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import SaveIcon from '@mui/icons-material/Save'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

type Difficulty = 'easy' | 'medium' | 'hard'

type MCQ = {
  question: string
  options: string[]
  answer: string
  difficulty: Difficulty
}

type MCQEditorProps = {
  initialMCQs: MCQ[]
  onSave: (mcqs: MCQ[]) => void
}

function MCQEditor({ initialMCQs, onSave }: MCQEditorProps) {
  const [mcqs, setMcqs] = useState<MCQ[]>(initialMCQs)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [snackbarOpen, setSnackbarOpen] = useState(false)

  const updateMCQ = (index: number, updates: Partial<MCQ>) => {
    setMcqs(prevMcqs =>
      prevMcqs.map((mcq, idx) =>
        idx === index ? { ...mcq, ...updates } : mcq
      )
    )
  }

  const handleQuestionChange = (index: number, question: string) => {
    updateMCQ(index, { question })
  }

  const handleOptionChange = (index: number, optionIndex: number, value: string) => {
    const mcq = mcqs[index]
    const newOptions = [...mcq.options]
    newOptions[optionIndex] = value
    updateMCQ(index, { options: newOptions })
  }

  const handleAnswerChange = (index: number, answer: string) => {
    updateMCQ(index, { answer })
  }

  const handleDifficultyChange = (index: number, difficulty: Difficulty) => {
    updateMCQ(index, { difficulty })
  }

  const handleSaveAll = () => {
    onSave(mcqs)
    setSnackbarOpen(true)
    setEditingId(null)
  }

  const getDifficultyColor = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'easy': return 'success.main'
      case 'medium': return 'warning.main'
      case 'hard': return 'error.main'
      default: return 'text.primary'
    }
  }

  const MCQCard = ({ mcq, index }: { mcq: MCQ; index: number }) => {
    const isEditing = editingId === index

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
                onChange={(e) => handleDifficultyChange(index, e.target.value as Difficulty)}
                disabled={!isEditing}
                sx={{ color: getDifficultyColor(mcq.difficulty) }}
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
            onChange={(e) => handleQuestionChange(index, e.target.value)}
            disabled={!isEditing}
            sx={{ mb: 3 }}
          />

          <RadioGroup
            value={mcq.answer}
            onChange={(e) => handleAnswerChange(index, e.target.value)}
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
                  onChange={(e) => handleOptionChange(index, optionIndex, e.target.value)}
                  disabled={!isEditing}
                  variant="outlined"
                  size="small"
                  sx={{ ml: 1 }}
                />
                {mcq.answer === option && (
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