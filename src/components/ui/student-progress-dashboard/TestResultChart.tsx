// src/components/TestResultChart.tsx
import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

interface TestResponse {
  question: string;
  options: string | null;
  correctAnswer: string;
}

interface TestResult {
  id: string;
  testResponses: TestResponse[];
  mcqId: string;
  userId: number;
  totalQuestions: number;
  totalCorrectAnswers: number;
}

interface Props {
  testResults: TestResult[];
}

const TestResultChart: React.FC<Props> = ({ testResults }) => {
  const theme = useTheme();

  // Prepare data for charts
  const barChartData = testResults.map((test, index) => {
    const percentage = (test.totalCorrectAnswers / test.totalQuestions) * 100;
    return {
      name: `Test ${index + 1}`,
      percentage: parseFloat(percentage.toFixed(2)),
      correct: test.totalCorrectAnswers,
      incorrect: test.totalQuestions - test.totalCorrectAnswers,
      total: test.totalQuestions
    };
  }).reverse(); // Show oldest tests first

  // Calculate average score
  const averageScore = barChartData.reduce((sum, data) => sum + data.percentage, 0) / barChartData.length;
  
  // Calculate progress trend
  const isPotentiallyImproving = barChartData.length >= 2 && 
    barChartData[barChartData.length - 1].percentage > barChartData[0].percentage;

  // Calculate total correct vs. incorrect answers
  const totalCorrectAnswers = testResults.reduce((sum, test) => sum + test.totalCorrectAnswers, 0);
  const totalQuestions = testResults.reduce((sum, test) => sum + test.totalQuestions, 0);
  const totalIncorrectAnswers = totalQuestions - totalCorrectAnswers;

  const pieChartData = [
    { name: 'Correct', value: totalCorrectAnswers },
    { name: 'Incorrect', value: totalIncorrectAnswers }
  ];

  const COLORS = [theme.palette.success.main, theme.palette.error.main];

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom align="center">
          Test Performance Trend
        </Typography>
        <Box sx={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={barChartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} unit="%" />
              <Tooltip 
                formatter={(value, name) => [`${value}%`, 'Score']}
                labelFormatter={(label) => `${label}`}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="percentage" 
                stroke={theme.palette.primary.main} 
                strokeWidth={2}
                name="Score"
                activeDot={{ r: 8 }}
              />
              {/* Average score line */}
              <Line 
                type="monotone" 
                dataKey={() => averageScore}
                stroke={theme.palette.secondary.main}
                strokeDasharray="5 5"
                name={`Average (${averageScore.toFixed(1)}%)`}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
        <Typography variant="body2" color="textSecondary" align="center" sx={{ mt: 1 }}>
          {isPotentiallyImproving 
            ? "Showing positive improvement trend" 
            : barChartData.length < 2 
              ? "Need more tests to analyze trends" 
              : "Performance may need improvement"}
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom align="center">
          Overall Performance
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', height: 250 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} answers`, undefined]} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Box>
        <Typography variant="body2" color="textSecondary" align="center">
          Total Questions: {totalQuestions} | Correct: {totalCorrectAnswers} | Incorrect: {totalIncorrectAnswers}
        </Typography>
      </Box>
    </Box>
  );
};

export default TestResultChart;