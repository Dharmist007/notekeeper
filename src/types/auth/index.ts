import type { UserDataType } from "@/types/common/userDataTypes";
import type { IApiResponse } from "@/types/common/apiTypes";

export interface AuthRequestType {
  email: string;
  password: string;
}

export interface AuthResponseData {
  token: string;
  user: UserDataType;
}

export type AuthResponseType = IApiResponse<AuthResponseData>;

export interface LoginRequestType {
  handle: string;
  password: string;
  rememberMe?: boolean;
}

export interface ForgotPasswordRequestType {
  email: string;
}

export interface ForgotPasswordResponseData {
  message: string;
  resetUrl?: string;
  token?: string;
  note?: string;
}

export interface ForgotPasswordResponseType {
  success: boolean;
  message?: string;
  data?: ForgotPasswordResponseData;
}

export interface AuthState {
  token: string | null;
  user: UserDataType | null;
}

export interface GoogleLoginRequestType {
  credential: string;
}

export interface ResetPasswordRequestType {
  token: string;
  newPassword: string;
}

export interface ResetPasswordResponseData {
  message: string;
}

export interface ResetPasswordResponseType {
  success: boolean;
  data: ResetPasswordResponseData;
}

export interface SignUpRequestType {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  businessName: string;
  referralCode?: string;
}

// Redux related types
export interface AuthReduxData {
  token: string;
  user: UserDataType;
}
