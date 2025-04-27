// src/components/TopTestsPerStudent.tsx
import React, { useState } from 'react';
import { 
  Paper, 
  Typography, 
  Box,
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
  useMediaQuery
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DownloadIcon from '@mui/icons-material/Download';
import { TopTestsData } from '@/types/test-results-dashboard.types';
import { exportTopTestsToExcel } from '@/utils/test-reult-dashboard/excelUtils'; 

interface TopTestsPerStudentProps {
  testData: TopTestsData[];
  onChangeN: (n: number) => void;
  n: number;
}

const TopTestsPerStudent: React.FC<TopTestsPerStudentProps> = ({ testData, onChangeN, n }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const handleExport = () => {
    exportTopTestsToExcel(testData, `top-${n}-tests-per-student.xlsx`);
  };
  
  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h5" component="h2">Top Tests Per Student</Typography>
        
        <Box display="flex" gap={2}>
          <TextField
            label="Number of Tests"
            type="number"
            value={n}
            onChange={(e) => onChangeN(parseInt(e.target.value) || 1)}
            inputProps={{ min: 1 }}
            size="small"
          />
          
          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<DownloadIcon />}
            onClick={handleExport}
          >
            Export to Excel
          </Button>
        </Box>
      </Box>
      
      {testData.map((student) => (
        <Accordion key={student.studentId} sx={{ mb: 2 }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={6} md={4}>
                <Typography variant="subtitle1">{student.studentName}</Typography>
              </Grid>
              <Grid item xs={6} md={4}>
                <Typography variant="body2">
                  <strong>Average Score:</strong> {student.averageScore.toFixed(2)}%
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="body2">
                  <strong>Tests Count:</strong> {student.tests.length}
                </Typography>
              </Grid>
            </Grid>
          </AccordionSummary>
          
          <AccordionDetails>
            {isMobile ? (
              // Mobile view - cards
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {student.tests.map((test, index) => (
                  <Card key={index} variant="outlined">
                    <CardContent>
                      {/* <Typography variant="subtitle2">Test ID: {test.mcqId}</Typography> */}
                      <Typography variant="subtitle2">Test Name: {test.testName}</Typography>
                      <Typography variant="body2">
                        Date: {new Date(test.testDate).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body2">
                        Score: {test.score} ({test.percentage.toFixed(2)}%)
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            ) : (
              // Desktop view - table
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {/* <TableCell>Test ID</TableCell> */}
                      <TableCell>Test Name</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell align="right">Score</TableCell>
                      <TableCell align="right">Percentage</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {student.tests.map((test, index) => (
                      <TableRow key={index}>
                        {/* <TableCell>{test.mcqId}</TableCell> */}
                        <TableCell>{test.testName}</TableCell>
                        <TableCell>{new Date(test.testDate).toLocaleDateString()}</TableCell>
                        <TableCell align="right">{test.score}</TableCell>
                        <TableCell align="right">{test.percentage.toFixed(2)}%</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </Paper>
  );
};

export default TopTestsPerStudent;