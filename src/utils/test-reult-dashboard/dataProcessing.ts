// src/utils/dataProcessing.ts
import { MCQResponse, TestResultResponse, Student, TopTestsData } from '../../types/test-results-dashboard.types';

// Get top N tests for each student
export const getTopNTestsPerStudent = (
  testData: TestResultResponse, 
  students: Student[],
  n: number
): TopTestsData[] => {
  const result: TopTestsData[] = [];
  
  // Group tests by student
  const studentTests: { [key: number]: MCQResponse[] } = {};
  testData.data.mcqResponse.forEach(response => {
    if (!studentTests[response.userId]) {
      studentTests[response.userId] = [];
    }
    studentTests[response.userId].push(response);
  });
  
  // Process each student's tests
  Object.entries(studentTests).forEach(([studentId, tests]) => {
    const studentIdNum = parseInt(studentId);
    const student = students.find(s => s.id === studentIdNum);
    
    if (!student) return;
    
    // Calculate scores and sort by performance
    const testsWithScores = tests.map(test => {
      const score = test.totalCorrectAnswers;
      const percentage = (test.totalCorrectAnswers / test.totalQuestions) * 100;
      return {
        mcqId: test.mcqId,
        testDate: testData.data.mcqDates[test.mcqId].date || 'Unknown',
        testName: testData.data.mcqDates[test.mcqId].name || 'Unknown',
        score,
        percentage
      };
    });
    
    // Sort by percentage in descending order and take top N
    const topTests = testsWithScores
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, n);
    
    // Calculate average score
    const averageScore = topTests.length > 0 
      ? topTests.reduce((sum, test) => sum + test.percentage, 0) / topTests.length
      : 0;
    
    result.push({
      studentId: studentIdNum,
      studentName: student.fullName,
      tests: topTests,
      averageScore
    });
  });
  
  return result;
};

// Filter tests by date range
export const filterTestsByDateRange = (
  testData: TestResultResponse,
  students: Student[],
  startDate: Date,
  endDate: Date
): TopTestsData[] => {
  const result: TopTestsData[] = [];
  
  // Group tests by student
  const studentTests: { [key: number]: MCQResponse[] } = {};
  testData.data.mcqResponse.forEach(response => {
    // Check if test date is within range
    const testDate = new Date(testData.data.mcqDates[response.mcqId].date);
    
    if (testDate >= startDate && testDate <= endDate) {
      if (!studentTests[response.userId]) {
        studentTests[response.userId] = [];
      }
      studentTests[response.userId].push(response);
    }
  });
  
  // Process each student's tests
  Object.entries(studentTests).forEach(([studentId, tests]) => {
    const studentIdNum = parseInt(studentId);
    const student = students.find(s => s.id === studentIdNum);
    
    if (!student) return;
    
    // Calculate scores
    const testsWithScores = tests.map(test => {
      const score = test.totalCorrectAnswers;
      const percentage = (test.totalCorrectAnswers / test.totalQuestions) * 100;
      return {
        mcqId: test.mcqId,
        testDate: testData.data.mcqDates[test.mcqId].date || 'Unknown',
        testName: testData.data.mcqDates[test.mcqId].name || 'Unknown',
        score,
        percentage
      };
    });
    
    // Calculate average score
    const averageScore = testsWithScores.length > 0 
      ? testsWithScores.reduce((sum, test) => sum + test.percentage, 0) / testsWithScores.length
      : 0;
    
    result.push({
      studentId: studentIdNum,
      studentName: student.fullName,
      tests: testsWithScores,
      averageScore
    });
  });
  
  return result;
};

// Get all unique test IDs in the data
export const getAllTestIds = (testData: TestResultResponse): string[] => {
  const testIds = new Set<string>();
  
  testData.data.mcqResponse.forEach(response => {
    testIds.add(response.mcqId);
  });
  
  return Array.from(testIds);
};