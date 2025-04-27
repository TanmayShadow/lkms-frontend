// src/types/types.ts
export interface TestResponse {
    question: string;
    options: string | null;
    correctAnswer: string;
  }
  
  export interface MCQResponse {
    id: string;
    testResponses: TestResponse[];
    mcqId: string;
    userId: number;
    totalQuestions: number;
    totalCorrectAnswers: number;
  }
  
  export interface TestResultResponse {
    data: {
      mcqResponse: MCQResponse[];
      mcqDates: {
        [key: string]: {
          date:string,
          name: string
      };
    };
    success: boolean;
  }
}
  
  export interface Student {
    id: number;
    fullName: string;
    email: string;
  }
  
  export interface TopTestsData {
    studentId: number;
    studentName: string;
    tests: {
      mcqId: string;
      testDate: string;
      testName: string;
      score: number;
      percentage: number;
    }[];
    averageScore: number;
  }