export type DifficultyAPI = 'EASY' | 'MEDIUM' | 'HARD'
export type DifficultyUI = 'easy' | 'medium' | 'hard'

export interface MCQ {
    id: string;
    question: string;
    options: string[];
    answer: string;
    difficulty: DifficultyAPI | DifficultyUI;
}

export interface MCQQuestion {
    id:number,
    question:string,
    options:string[],
}

// src/services/mcqService.ts

import axios from 'axios';

// Type definitions based on your MongoDB structure
interface McqOption {
  question: string;
  options: string[];
  answer: string;
  difficulty: string;
}

interface McqModel {
  _id: {
    $oid: string;
  };
  mcqs: McqOption[];
  userId: {
    $numberInt: string;
  };
  fileName: string;
  createdAt: string;
  _class: string;
}

interface TestResponse {
  question: string;
  options?: string;
  correctAnswer: string;
}

interface TestSolutionModel {
  _id: {
    $oid: string;
  };
  testResponses: TestResponse[];
  mcqId: string;
  userId: {
    $numberInt: string;
  };
  totalQuestions: {
    $numberInt: string;
  };
  totalCorrectAnswers: {
    $numberInt: string;
  };
  _class: string;
}

interface Student {
  id: number;
  name: string;
  email?: string;
}

interface AnalyticsResult {
  totalStudents: number;
  averageScore: number;
  scoreDistribution: { range: string; count: number }[];
  problematicQuestions: {
    question: string;
    correctAnswer: string;
    totalAttempts: number;
    correctAnswers: number;
    incorrectPercentage: number;
  }[];
  studentScores: {
    id: number;
    name: string;
    score: number;
    correctAnswers: number;
    totalQuestions: number;
  }[];
  highestScore: number;
  passingRate: number;
}

// API base URL - replace with your actual API endpoint
const API_BASE_URL = 'http://your-api-url/api';

// Fetch MCQ test data
export const fetchMcqTest = async (mcqId: string): Promise<McqModel> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/mcqs/${mcqId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching MCQ test data:", error);
    throw error;
  }
};

// Fetch test responses for an MCQ test
export const fetchTestResponses = async (mcqId: string): Promise<TestSolutionModel[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/test-solutions?mcqId=${mcqId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching test responses:", error);
    throw error;
  }
};

// Fetch student information
export const fetchStudents = async (userIds: number[]): Promise<Student[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/students?ids=${userIds.join(',')}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching student data:", error);
    throw error;
  }
};

// Process and analyze the data
// export const analyzeTestData = (
//   mcqData: McqModel, 
//   testResponses: TestSolutionModel[],
//   students: Student[]
// ): AnalyticsResult => {
//   const totalStudents = testResponses.length;
  
//   // Calculate average score
//   const averageScore = testResponses.reduce((acc, curr) => 
//     acc + (parseInt(curr.totalCorrectAnswers.$numberInt) / parseInt(curr.totalQuestions.$numberInt) * 100), 0
//   ) / totalStudents;
  
//   // Calculate score distribution
//   const scoreDistribution = [
//     { range: '0-20%', count: 0 },
//     { range: '21-40%', count: 0 },
//     { range: '41-60%', count: 0 },
//     { range: '61-80%', count: 0 },
//     { range: '81-100%', count: 0 }
//   ];
  
//   testResponses.forEach(response => {
//     const scorePercentage = (parseInt(response.totalCorrectAnswers.$numberInt) / parseInt(response.totalQuestions.$numberInt)) * 100;
//     if (scorePercentage <= 20) scoreDistribution[0].count++;
//     else if (scorePercentage <= 40) scoreDistribution[1].count++;
//     else if (scorePercentage <= 60) scoreDistribution[2].count++;
//     else if (scorePercentage <= 80) scoreDistribution[3].count++;
//     else scoreDistribution[4].count++;
//   });
  
//   // Find problematic questions
//   const questionStats: Record<string, {
//     totalAttempts: number;
//     correctAnswers: number;
//     question: string;
//     correctAnswer: string;
//   }> = {};
  
//   mcqData.mcqs.forEach(mcq => {
//     questionStats[mcq.question] = { 
//       totalAttempts: 0, 
//       correctAnswers: 0,
//       question: mcq.question,
//       correctAnswer: mcq.answer 
//     };
//   });
  
//   testResponses.forEach(response => {
//     response.testResponses.forEach(testResponse => {
//       if (questionStats[testResponse.question]) {
//         questionStats[testResponse.question].totalAttempts++;
//         if (testResponse.options === testResponse.correctAnswer) {
//           questionStats[testResponse.question].correctAnswers++;
//         }
//       }
//     });
//   });
// }