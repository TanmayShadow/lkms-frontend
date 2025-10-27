// src/components/TestSelection.tsx
import React, { useState } from 'react';
import { 
  Paper, 
  Typography, 
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
  Button,
  SelectChangeEvent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import { TopTestsData } from '@/types/test-results-dashboard.types';
import { exportSelectedTestsToExcel } from '@/utils/test-reult-dashboard/excelUtils';

interface TestSelectionProps {
  testIds: string[];
  testDates: { [key: string]: {
    date:string,
    name: string
  }};
  students: TopTestsData[];
}

const TestSelection: React.FC<TestSelectionProps> = ({ testIds, testDates, students }) => {
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  
  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setSelectedTests(typeof value === 'string' ? value.split(',') : value);
  };
  
  const handleExport = () => {
    exportSelectedTestsToExcel(students, selectedTests, 'selected-tests.xlsx');
  };
  
  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Typography variant="h5" component="h2" mb={3}>Select Tests for Analysis</Typography>
      
      <Grid container spacing={3}>
        <Grid size={{ xs:12, md:8}}>
          <FormControl fullWidth>
            <InputLabel id="test-select-label">Select Tests</InputLabel>
            <Select
              labelId="test-select-label"
              multiple
              value={selectedTests}
              onChange={handleChange}
              input={<OutlinedInput label="Select Tests" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={`${testDates[value].name}`} />
                  ))}
                </Box>
              )}
            >
              {testIds.map((testId) => (
                <MenuItem key={testId} value={testId}>
                  {testDates[testId].name} ({new Date(testDates[testId].date).toLocaleDateString()})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        
        <Grid size={{ xs:12, md:4}} sx={{ display: 'flex', alignItems: 'center' }}>
          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<DownloadIcon />}
            onClick={handleExport}
            disabled={selectedTests.length === 0}
            fullWidth
          >
            Export Selected Tests
          </Button>
        </Grid>
      </Grid>
      
      {selectedTests.length > 0 && (
        <Box mt={4}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Student</TableCell>
                  {selectedTests.map((testId) => (
                    <TableCell key={testId} align="center">
                      Test {testDates[testId].name}<br />
                      <Typography variant="caption">
                        {new Date(testDates[testId].date).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                  ))}
                  <TableCell align="right">Average</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.studentId}>
                    <TableCell>{student.studentName}</TableCell>
                    {selectedTests.map((testId) => {
                      const test = student.tests.find(t => t.mcqId === testId);
                      return (
                        <TableCell key={testId} align="center">
                          {test ? `${test.percentage.toFixed(1)}%` : 'N/A'}
                        </TableCell>
                      );
                    })}
                    <TableCell align="right">{student.averageScore.toFixed(2)}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}
    </Paper>
  );
};

export default TestSelection;