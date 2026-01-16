import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { useAuthApi } from "@/api/Auth/useAuthApi";
import { PROTECTED_ROUTES_PATHS } from "@/routes/protectedRoutes";
import {
  loginSchema,
  signupSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  type LoginFormData,
  type SignupFormData,
  type ForgotPasswordFormData,
  type ResetPasswordFormData,
} from "@/validations/authSchemas";
import { errorToast, extractQueryParams, successToast } from "@/utils";
import type { SignUpRequestType } from "@/types";
import type { IApiError } from "@/types/common/apiTypes";
// import { da } from "date-fns/locale";

export const useAuth = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // const searchParams = useSearchParams();
  const authApi = useAuthApi();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  console.log("params >>", extractQueryParams());

  // Login form
  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      handle: "",
      password: "",
    },
  });

  // Signup form
  const signupForm = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      businessName: "",
    },
  });

  // Forgot password form
  const forgotPasswordForm = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  // Reset password form
  const resetPasswordForm = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  // Handle login
  const handleLogin = async (data: LoginFormData) => {
    try {

      await authApi.login(data);

      successToast("Login successful");
      navigate(PROTECTED_ROUTES_PATHS.DASHBOARD.path);
    } catch (error: unknown) {
      const apiError = error as IApiError;
      errorToast(
        apiError?.message ||
        "Login failed. Please check your credentials and try again."
      );
    }
  };

  // Handle signup
  const handleSignup = async (data: SignupFormData) => {
    try {
      const params = extractQueryParams();
      // Remove confirmPassword from data before sending to API
      const { confirmPassword, ...signupData } = data;
      // If referral code is present in the URL, add it to the signup data
      const signupPayload = params?.ref?.length
        ? { ...signupData, referralCode: params.ref }
        : signupData;
      await authApi.signUp(signupPayload as SignUpRequestType);
      successToast("Account created successfully");
      navigate(PROTECTED_ROUTES_PATHS.DASHBOARD.path);
    } catch (error: unknown) {
      const apiError = error as IApiError;
      errorToast(apiError?.message || "Sign up failed. Please try again.");
    }
  };

  // Handle forgot password
  const handleForgotPassword = async (data: ForgotPasswordFormData) => {
    try {
      await authApi.forgotPassword(data.email);
      successToast("Reset link sent");
      navigate("/login");
    } catch (error: unknown) {
      const apiError = error as IApiError;
      errorToast(
        apiError?.message || "Failed to send reset link. Please try again."
      );
    }
  };

  // Handle reset password
  const handleResetPassword = async (data: ResetPasswordFormData) => {
    try {
      const token = location.pathname.split("/").pop(); // Extract token from URL
      if (!token) {
        throw new Error("Invalid reset token");
      }

      await authApi.resetPassword({ token, newPassword: data.password });
      successToast("Password reset successful");
      navigate("/login", {
        state: {
          message:
            "Password reset successful. Please log in with your new password.",
        },
      });
    } catch (error: unknown) {
      const apiError = error as IApiError;
      errorToast(
        apiError?.message || "Failed to reset password. Please try again."
      );
    }
  };

  // Handle Google login
  const handleGoogleLogin = async (credential: string) => {
    try {
      // TODO: Implement Google login with backend
      console.log("Google login credential:", credential);
      successToast("Google authentication");
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Google login failed. Please try again or use email login.";
      errorToast(errorMessage);
    }
  };

  // Check for success message from reset password
  const checkSuccessMessage = () => {
    if (location.state && location.state.message) {
      successToast(location.state.message);
      // Clear the location state to prevent showing the message on refresh
      navigate(location.pathname, { replace: true, state: {} });
    }
  };

  return {
    // Forms
    loginForm,
    signupForm,
    forgotPasswordForm,
    resetPasswordForm,

    // Form handlers
    handleLogin: loginForm.handleSubmit(handleLogin),
    handleSignup: signupForm.handleSubmit(handleSignup),
    handleForgotPassword: forgotPasswordForm.handleSubmit(handleForgotPassword),
    handleResetPassword: resetPasswordForm.handleSubmit(handleResetPassword),
    handleGoogleLogin,

    // UI state
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,

    // Loading states
    isLoginLoading: authApi.isLoading,
    isSignUpLoading: authApi.isSignUpLoading,
    isForgotPasswordLoading: authApi.isForgotPasswordLoading,
    isResetPasswordLoading: authApi.isResetPasswordLoading,

    // Errors
    loginError: authApi.error,
    signUpError: authApi.signUpError,
    forgotPasswordError: authApi.forgotPasswordError,
    resetPasswordError: authApi.resetPasswordError,

    // Utilities
    checkSuccessMessage,
  };
};
