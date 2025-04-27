// src/utils/excelUtils.ts
import * as XLSX from 'xlsx';
import { TopTestsData } from '../../types/test-results-dashboard.types';

export const exportTopTestsToExcel = (data: TopTestsData[], filename: string = 'test-results.xlsx') => {
  // Create workbook and worksheet
  const workbook = XLSX.utils.book_new();
  
  // Process data for each student
  data.forEach(student => {
    const worksheetData = [
      ['Student Name', student.studentName],
      ['Student ID', student.studentId.toString()],
      [''],
      ['Test ID', 'Test Date', 'Test Date', 'Score', 'Percentage (%)'],
      ...student.tests.map(test => [
        test.mcqId,
        test.testName,
        new Date(test.testDate).toLocaleDateString(),
        `${test.score}`,
        `${test.percentage.toFixed(2)}%`
      ]),
      [''],
      ['Average Score', '', `${student.averageScore.toFixed(2)}%`]
    ];
    
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    XLSX.utils.book_append_sheet(workbook, worksheet, `Student ${student.studentId}`);
  });
  
  // Create summary sheet with all students
  const summaryData = [
    ['Student ID', 'Student Name', 'Average Score (%)'],
    ...data.map(student => [
      student.studentId.toString(),
      student.studentName,
      `${student.averageScore.toFixed(2)}%`
    ])
  ];
  
  const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(workbook, summarySheet, 'Summary');
  
  // Export workbook
  XLSX.writeFile(workbook, filename);
};

export const exportSelectedTestsToExcel = (
  data: TopTestsData[], 
  selectedTests: string[],
  filename: string = 'selected-tests.xlsx'
) => {
  // Create workbook
  const workbook = XLSX.utils.book_new();
  
  // Create worksheet with filtered data
  const worksheetData = [
    ['Student ID', 'Student Name', ...selectedTests.map(testId => `Test ${testId}`), 'Average']
  ];
  
  data.forEach(student => {
    const row = [student.studentId.toString(), student.studentName];
    
    // Add scores for selected tests
    selectedTests.forEach(testId => {
      const test = student.tests.find(t => t.mcqId === testId);
      row.push(test ? `${test.percentage.toFixed(2)}%` : 'N/A');
    });
    
    // Add average
    row.push(`${student.averageScore.toFixed(2)}%`);
    worksheetData.push(row);
  });
  
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Selected Tests');
  
  // Export workbook
  XLSX.writeFile(workbook, filename);
};