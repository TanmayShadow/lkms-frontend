import axios, { AxiosRequestConfig } from "axios";
import { ApiRequestConfig, ApiResponse } from "../types/api.types";
import url from './url.constants.json';

const BASE_URL = import.meta.env.VITE_API_URL || `${url.BASE_URL}${url.SPRING_PATH}`;

export default async function apiService(ApiRequestConfig: ApiRequestConfig): Promise<ApiResponse> {
    const { endpoint, method = 'GET', body, headers } = ApiRequestConfig;

    const url = `${BASE_URL}/${endpoint}`;
    try {
        const axiosConfig: AxiosRequestConfig = {
            url: url,
            method: method,
            data: body,
            headers: { 'Content-Type': 'application/json', ...headers },
        };

        const response = await axios(axiosConfig);
        const apiResponse: ApiResponse = {
            data: response.data,
            status: response.status,
            success: response.status < 400,
        }
        return apiResponse;
    } catch (error: any) {
        if (axios.isAxiosError(error)) {
            const apiResponse: ApiResponse = {
                data: {},
                status: error.response?.status || '500',
                success: false,
                message: error.response?.data?.message || 'Something went wrong',
            }
            return apiResponse;
        }
        else {
            console.error("Unexpected Error:", error);
            throw new Error("An unexpected error occurred");
          }
    }
}