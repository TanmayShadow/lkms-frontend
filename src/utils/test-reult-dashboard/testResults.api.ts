// src/services/api.ts
import { TestResultResponse } from '../../types/test-results-dashboard.types';
import { ApiRequestConfig } from '@/types/api.types';
import { useCookies } from 'react-cookie';
import apiService from '../apiService';

export const fetchTestResults = async (subjectId: string, token:string): Promise<TestResultResponse> => {
  try {
    const apiRequestConfig:ApiRequestConfig = {
        endpoint: `api/test/testResult/all?subjectId=${subjectId}`,
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'X-Authorization': `${token}`
        }
    }
    const response = await apiService(apiRequestConfig);
    return response.data;
  } catch (error) {
    console.error('Error fetching test results:', error);
    throw error;
  }
};

// Mock function to fetch students - in a real application, this would be an API call
export const fetchStudents = async (): Promise<{ id: number; name: string }[]> => {
  // This is a mock response - replace with actual API call
  return [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Robert Johnson' },
    { id: 4, name: 'Maria Garcia' },
    { id: 5, name: 'David Lee' }
  ];
};