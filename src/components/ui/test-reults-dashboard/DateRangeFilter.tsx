// src/components/DateRangeFilter.tsx
import React from 'react';
import { 
  Paper, 
  Typography, 
  Box,
  TextField,
  Button,
  Grid,
  useTheme,
  useMediaQuery
} from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { TopTestsData } from '@/types/test-results-dashboard.types';
import { exportTopTestsToExcel } from '@/utils/test-reult-dashboard/excelUtils';

interface DateRangeFilterProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onFilter: () => void;
  filteredData: TopTestsData[];
}

const DateRangeFilter: React.FC<DateRangeFilterProps> = ({ 
  startDate, 
  endDate, 
  onStartDateChange, 
  onEndDateChange, 
  onFilter,
  filteredData
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const handleExport = () => {
    exportTopTestsToExcel(filteredData, `test-results-${startDate}-to-${endDate}.xlsx`);
  };
  
  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Typography variant="h5" component="h2" mb={3}>Filter by Date Range</Typography>
      
      <Grid container spacing={3} alignItems="center">
        <Grid size={{xs:12,sm:4}}>
          <TextField
            label="Start Date"
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
        </Grid>
        
        <Grid size={{xs:12,sm:4}}>
          <TextField
            label="End Date"
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
        </Grid>
        
        <Grid size={{xs:6,sm:2}}>
          <Button 
            variant="contained" 
            color="primary" 
            onClick={onFilter}
            startIcon={<FilterAltIcon />}
            fullWidth
          >
            Filter
          </Button>
        </Grid>
        
        <Grid size={{xs:6,sm:2}}>
          <Button 
            variant="outlined" 
            onClick={handleExport}
            disabled={filteredData.length === 0}
            fullWidth
          >
            Export
          </Button>
        </Grid>
      </Grid>
      
      {filteredData.length > 0 && (
        <Box mt={4}>
          <Typography variant="h6" gutterBottom>
            Results: {filteredData.length} Students
          </Typography>
          
          <Box sx={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Student</th>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Tests Taken</th>
                  <th style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #ddd' }}>Avg. Score</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((student) => (
                  <tr key={student.studentId}>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>
                      {student.studentName}
                    </td>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>
                      {student.tests.length}
                    </td>
                    <td style={{ textAlign: 'right', padding: '8px', borderBottom: '1px solid #ddd' }}>
                      {student.averageScore.toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
        </Box>
      )}
    </Paper>
  );
};

export default DateRangeFilter;