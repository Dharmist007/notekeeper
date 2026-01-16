import { httpType } from "@/services";

export interface EndpointConfigType {
  endpoint: string;
  httpType: httpType;
  attachToken?: boolean;
  attachXUserId?: boolean;
  query?: Record<string, unknown>;
}

// Authentication Endpoints
export const LOGIN_ENDPOINT: EndpointConfigType = {
  endpoint: "/api/auth/login",
  httpType: httpType.POST,
  attachToken: false,
  attachXUserId: false,
};

// Google Login Endpoint
export const GOOGLE_LOGIN_ENDPOINT: EndpointConfigType = {
  endpoint: "/v1/google-login",
  httpType: httpType.POST,
  attachToken: false,
  attachXUserId: false,
};

export const FORGOT_PASSWORD_ENDPOINT: EndpointConfigType = {
  endpoint: "/merchant/v1/forgotpassword",
  httpType: httpType.POST,
  attachToken: false,
  attachXUserId: false,
};

export const RESET_PASSWORD_ENDPOINT: EndpointConfigType = {
  endpoint: "/merchant/v1/resetpassword",
  httpType: httpType.POST,
  attachToken: false,
  attachXUserId: false,
};

export const GET_AWS_CREDENTIALS_ENDPOINT: EndpointConfigType = {
  endpoint: "/merchant/v1/awstempcreds",
  httpType: httpType.GET,
  attachToken: true,
  attachXUserId: true,
};

export const SIGN_UP_ENDPOINT: EndpointConfigType = {
  endpoint: "/merchant/v1/signup",
  httpType: httpType.POST,
  attachToken: false,
  attachXUserId: false,
};

export const GET_USER_INFO_ENDPOINT: EndpointConfigType = {
  endpoint: "/merchant/v1/me",
  httpType: httpType.GET,
  attachToken: true,
  attachXUserId: false,
};

export const SUBJECTS_ENDPOINT: EndpointConfigType = {
  endpoint: "/api/subjects",
  httpType: httpType.GET,
  attachToken: true,
  attachXUserId: false,
};

export const DELETE_SUBJECTS_ENDPOINT: EndpointConfigType = {
  endpoint: "/api/subjects",
  httpType: httpType.DELETE,
  attachToken: true,
  attachXUserId: false,
};

export const ADD_SUBJECTS_ENDPOINT: EndpointConfigType = {
  endpoint: "/api/subjects",
  httpType: httpType.POST,
  attachToken: true,
  attachXUserId: false,
};