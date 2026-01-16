// Common types
export * from "./common/events.ts";
export * from "@/types/common/userDataTypes";
export * from "./common/routesTypes.ts";

// Module-specific types
export * from "./auth/index.ts";

// Define commonly used type groups
export type {
  BaseRouteType,
  ProtectedRoutesType,
  PublicRoutesType,
  SharedRoutesType,
} from "@/types/common/routesTypes";
export type { UserRole, UserDataType } from "@/types/common/userDataTypes";
export type {
  AuthRequestType,
  AuthResponseType,
  LoginRequestType,
  ForgotPasswordRequestType,
} from "@/types/auth/index";

// Common API response type
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  success?: boolean;
  error?: string;
}

export type { CalendarViewType } from "./common/scheduleTypes";

export type PaginationType = {
  total: number;
  page: number;
  limit: number;
  pages: number;
};

// AWS Credentials Response Type
export interface IAwsCredentials {
  S3Region: string;
  S3BucketName: string;
  AccessKeyId: string;
  SecretAccessKey: string;
  SessionToken: string;
  Expiration: string;
  folderPrefix?: string;
}

