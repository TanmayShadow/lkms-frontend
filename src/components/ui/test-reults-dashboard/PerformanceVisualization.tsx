// src/components/PerformanceVisualization.tsx
import React from 'react';
import { Paper, Typography, Box, useTheme, useMediaQuery } from '@mui/material';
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
import { TopTestsData } from '@/types/test-results-dashboard.types';

interface PerformanceVisualizationProps {
  data: TopTestsData[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const PerformanceVisualization: React.FC<PerformanceVisualizationProps> = ({ data }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Data transformation for charts
  const averageScoreData = data.map(student => ({
    name: student.studentName,
    score: student.averageScore
  }));
  
  // Calculate distribution of scores
  const scoreDistribution = [
    { name: '0-20%', value: 0 },
    { name: '21-40%', value: 0 },
    { name: '41-60%', value: 0 },
    { name: '61-80%', value: 0 },
    { name: '81-100%', value: 0 }
  ];
  
  data.forEach(student => {
    student.tests.forEach(test => {
      if (test.percentage <= 20) scoreDistribution[0].value++;
      else if (test.percentage <= 40) scoreDistribution[1].value++;
      else if (test.percentage <= 60) scoreDistribution[2].value++;
      else if (test.percentage <= 80) scoreDistribution[3].value++;
      else scoreDistribution[4].value++;
    });
  });
  
  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Typography variant="h5" component="h2" mb={3}>Performance Visualization</Typography>
      
      <Box sx={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 4 }}>
        {/* Average Score Bar Chart */}
        <Box sx={{ width: isMobile ? '100%' : '60%', height: 300 }}>
          <Typography variant="h6" gutterBottom>Average Test Scores by Student</Typography>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={averageScoreData}
              margin={{ top: 5, right: 30, left: 20, bottom: 60 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="name" 
                angle={-45} 
                textAnchor="end"
                height={70}
              />
              <YAxis domain={[0, 100]} label={{ value: 'Score (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={(value) => {
                if (typeof value === 'number') {
                    return [`${value.toFixed(2)}%`, 'Average Score'];
                }
                return [`${value}%`, 'Average Score'];
                }} 
              />
              <Legend />
              <Bar dataKey="score" fill="#8884d8" name="Average Score (%)" />
            </BarChart>
          </ResponsiveContainer>
        </Box>
        
        {/* Score Distribution Pie Chart */}
        <Box sx={{ width: isMobile ? '100%' : '40%', height: 300 }}>
          <Typography variant="h6" gutterBottom>Score Distribution</Typography>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={scoreDistribution}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {scoreDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} tests`, 'Count']} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </Box>
    </Paper>
  );
};

export default PerformanceVisualization;