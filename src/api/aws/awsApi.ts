import apiService from "..";
import type { ApiResponse, IAwsCredentials } from "@/types";
import { GET_AWS_CREDENTIALS_ENDPOINT } from "@/api-helper/endpoints";
import type { IApiError } from "@/types/common/apiTypes";

export interface AwsCredentialsResponse {
  success: boolean;
  credentials: {
    region: string;
    bucket: string;
    AccessKeyId: string;
    SecretAccessKey: string;
    SessionToken: string;
    Expiration: string;
    folderPrefix?: string;
  };
}

export const awsApi = {
  fetchAwsCredentials: async (
    folderPrefix: string = ""
  ): Promise<ApiResponse<IAwsCredentials>> => {
    try {
      const response = await apiService.get(
        `${GET_AWS_CREDENTIALS_ENDPOINT.endpoint}?folderPrefix=${folderPrefix}`
      );
      return response.data;
    } catch (error: unknown) {
      throw error as IApiError;
    }
  },
};
