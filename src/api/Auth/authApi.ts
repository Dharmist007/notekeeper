/* eslint-disable @typescript-eslint/no-explicit-any */

import type { ApiResponse, AuthResponseData, LoginRequestType, SignUpRequestType } from "@/types";
import {
  FORGOT_PASSWORD_ENDPOINT,
  LOGIN_ENDPOINT,
  RESET_PASSWORD_ENDPOINT,
  SIGN_UP_ENDPOINT,
  GET_USER_INFO_ENDPOINT,
} from "@/api-helper/endpoints";
import apiService from "..";
import type { IApiError } from "@/types/common/apiTypes";

export const authApi = {
  // login
  login: async (
    credentials: LoginRequestType
  ): Promise<ApiResponse<AuthResponseData>> => {
    try {
      const response = await apiService.post(
        LOGIN_ENDPOINT?.endpoint,
        credentials
      );
      console.log("response >>", response);
      return response?.data;
    } catch (error) {
      console.log("error >>", error);
      // Since apiService interceptor returns error?.response?.data, 
      // we can cast it to IApiError
      throw error as IApiError;
    }
  },

  // forgot password
  forgotPassword: async (
    email: string
  ): Promise<ApiResponse<AuthResponseData>> => {
    try {
      const response = await apiService.post(
        FORGOT_PASSWORD_ENDPOINT?.endpoint,
        { handle: email }
      );
      return response?.data;
    } catch (error) {
      throw error as IApiError;
    }
  },

  // reset password
  resetPassword: async (
    token: string,
    newPassword: string
  ): Promise<ApiResponse<AuthResponseData>> => {
    try {
      const response = await apiService.post(
        RESET_PASSWORD_ENDPOINT?.endpoint,
        { token, newPassword }
      );
      return response?.data;
    } catch (error) {
      throw error as IApiError;
    }
  },

  // sign up
  signUp: async (
    credentials: SignUpRequestType
  ): Promise<ApiResponse<AuthResponseData>> => {
    try {
      // Trim businessName before sending to API
      const trimmedCredentials = {
        ...credentials,
        businessName: credentials.businessName?.trim(),
        email: credentials.email?.trim()
      };
      const response = await apiService.post(SIGN_UP_ENDPOINT?.endpoint, trimmedCredentials);
      return response?.data;
    } catch (error) {
      throw error as IApiError;
    }
  },

  // get user info
  getUserInfo: async (): Promise<ApiResponse<any>> => {
    try {
      const response = await apiService.get(GET_USER_INFO_ENDPOINT?.endpoint);
      return response?.data;
    } catch (error) {
      throw error as IApiError;
    }
  },
};
