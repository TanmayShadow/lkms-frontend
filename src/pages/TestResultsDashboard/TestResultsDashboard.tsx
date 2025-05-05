// src/components/TestResultsDashboard.tsx
import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Box,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
  Paper,
  useTheme,
  useMediaQuery
} from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import DateRangeIcon from '@mui/icons-material/DateRange';
import PlaylistAddCheckIcon from '@mui/icons-material/PlaylistAddCheck';
import DateRangeFilter from '@/components/ui/test-reults-dashboard/DateRangeFilter';
import TestSelection from '@/components/ui/test-reults-dashboard/TestSelection';
import TopTestsPerStudent from '@/components/ui/test-reults-dashboard/TopTestsPerStudent';
import { TestResultResponse, Student, TopTestsData } from '@/types/test-results-dashboard.types';
import { getTopNTestsPerStudent, filterTestsByDateRange, getAllTestIds } from '@/utils/test-reult-dashboard/dataProcessing';
import { fetchTestResults, fetchStudents } from '@/utils/test-reult-dashboard/testResults.api';
import BarChartIcon from '@mui/icons-material/BarChart';
import PerformanceVisualization from '@/components/ui/test-reults-dashboard/PerformanceVisualization';
import { useCookies } from 'react-cookie';
import { useLocation } from 'react-router-dom';


interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`dashboard-tabpanel-${index}`}
      aria-labelledby={`dashboard-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
};



const TestResultsDashboard: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const location = useLocation();
  const state = location.state.students as Student[];
  console.log('State from location:', state);
  // State
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [testData, setTestData] = useState<TestResultResponse | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [topN, setTopN] = useState<number>(3);
  const [topTestsData, setTopTestsData] = useState<TopTestsData[]>([]);
  const [startDate, setStartDate] = useState<string>(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState<string>(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [filteredData, setFilteredData] = useState<TopTestsData[]>([]);
  const [tabValue, setTabValue] = useState(0);
  const [cookies] = useCookies();
  const token: string = cookies.token;
  
  // Load data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // In a real application, you would get the subjectId from props or URL
        const subjectId = location.pathname.split('/').pop() || '0';
        const [testResultsResponse] = await Promise.all([
          fetchTestResults(subjectId,token),
          // fetchStudents()
        ]);
        
        setTestData(testResultsResponse);
        setStudents(state);
        
        // Calculate top tests data
        const topTests = getTopNTestsPerStudent(testResultsResponse, state, topN);
        setTopTestsData(topTests);
        
        setLoading(false);
      } catch (err) {
        setError('Failed to load data. Please try again later.');
        setLoading(false);
        console.error(err);
      }
    };
    
    loadData();
  }, []);
  
  // Update top tests when N changes
  useEffect(() => {
    if (testData && students.length) {
      const topTests = getTopNTestsPerStudent(testData, students, topN);
      setTopTestsData(topTests);
    }
  }, [topN, testData, students]);
  
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };
  
  const handleFilterByDateRange = () => {
    if (testData && students.length) {
      const startDateObj = new Date(startDate);
      const endDateObj = new Date(endDate);
      endDateObj.setHours(23, 59, 59, 999); // Include the entire end date
      
      const filtered = filterTestsByDateRange(testData, students, startDateObj, endDateObj);
      setFilteredData(filtered);
    }
  };
  
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }
  
  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }
  
  const testIds = testData ? getAllTestIds(testData) : [];
  
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
        Test Results Dashboard
      </Typography>
      
      <Paper sx={{ mb: 4 }}>
      <Tabs 
        value={tabValue} 
        onChange={handleTabChange} 
        variant={isMobile ? "fullWidth" : "standard"}
        centered={!isMobile}
        indicatorColor="primary"
        textColor="primary"
        >
        <Tab 
            icon={isMobile ? <AssessmentIcon /> : undefined}
            iconPosition="start"
            label={isMobile ? "Top Tests" : "Top Tests Per Student"} 
        />
        <Tab 
            icon={isMobile ? <DateRangeIcon /> : undefined}
            iconPosition="start"
            label={isMobile ? "Date Filter" : "Filter by Date Range"} 
        />
        <Tab 
            icon={isMobile ? <PlaylistAddCheckIcon /> : undefined}
            iconPosition="start"
            label={isMobile ? "Select Tests" : "Test Selection"} 
        />
        <Tab 
            icon={isMobile ? <BarChartIcon /> : undefined}
            iconPosition="start"
            label={isMobile ? "Charts" : "Performance Charts"} 
        />
      </Tabs>
      </Paper>
      
      <TabPanel value={tabValue} index={0}>
        <TopTestsPerStudent 
          testData={topTestsData} 
          onChangeN={setTopN} 
          n={topN}
        />
      </TabPanel>
      
      <TabPanel value={tabValue} index={1}>
        <DateRangeFilter 
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onFilter={handleFilterByDateRange}
          filteredData={filteredData}
        />
      </TabPanel>
      
      <TabPanel value={tabValue} index={2}>
        {testData && (
          <TestSelection 
            testIds={testIds}
            testDates={testData.data.mcqDates}
            students={topTestsData}
          />
        )}
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <PerformanceVisualization data={topTestsData} />
      </TabPanel>
    </Container>
  );
};

export default TestResultsDashboard;