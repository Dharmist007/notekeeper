// import axios from "axios";
// import { BASE_URL } from "../configs";
// import type {
//   AuthResponseType,
//   LoginRequestType,
//   ForgotPasswordRequestType,
//   ForgotPasswordResponseType,
//   ResetPasswordRequestType,
//   ResetPasswordResponseType,
// } from "../types/auth";
// import {
//   LOGIN_ENDPOINT,
//   FORGOT_PASSWORD_ENDPOINT,
//   RESET_PASSWORD_ENDPOINT,
// } from "@/api-helper/endpoints";

// const authApi = axios.create({
//   baseURL: BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export const authService = {
//   login: async (credentials: LoginRequestType): Promise<AuthResponseType> => {
//     const { data } = await authApi.post<AuthResponseType>(
//       LOGIN_ENDPOINT.endpoint,
//       credentials
//     );
//     return data;
//   },

//   forgotPassword: async (
//     request: ForgotPasswordRequestType
//   ): Promise<ForgotPasswordResponseType> => {
//     const { data } = await authApi.post<ForgotPasswordResponseType>(
//       FORGOT_PASSWORD_ENDPOINT.endpoint,
//       request
//     );
//     return data;
//   },

//   resetPassword: async (
//     request: ResetPasswordRequestType
//   ): Promise<ResetPasswordResponseType> => {
//     const { data } = await authApi.post<ResetPasswordResponseType>(
//       RESET_PASSWORD_ENDPOINT.endpoint,
//       request
//     );
//     return data;
//   },
// };

// // no need
