import type { ApiResponse } from "@/types";
import type {  Subject } from "@/types/common/subjectsTypes";
import apiService from "..";
import { SUBJECTS_ENDPOINT, DELETE_SUBJECTS_ENDPOINT, ADD_SUBJECTS_ENDPOINT } from "@/api-helper/endpoints";
import type { IApiError } from "@/types/common/apiTypes";

export const subjectsApi = {
    // fetch subjects
    fetchSubjects: async (): Promise<ApiResponse<{subjects: Subject[]}>> => {
        try {
            const response = await apiService.get(
                SUBJECTS_ENDPOINT?.endpoint
            );
            console.log("API response for fetchSubjects:", response);
            return response?.data;
        } catch (error) {
            throw error as IApiError;
        }
    },

    deleteSubjects: async (id: number): Promise<ApiResponse<null>> => {
        try {
            console.log("Deleting subject with id:", id);
            const response = await apiService.delete(
                DELETE_SUBJECTS_ENDPOINT?.endpoint,
                { data: { id } }
            );
            return response?.data;
        } catch (error) {
            throw error as IApiError;
        }
    },

    addSubject: async (name: string): Promise<ApiResponse<{subject: Subject}>> => {
        try {
            const response = await apiService.post(
                ADD_SUBJECTS_ENDPOINT?.endpoint,
                { name }
            );
            return response?.data;
        } catch (error) {
            throw error as IApiError;
        }
    }
}