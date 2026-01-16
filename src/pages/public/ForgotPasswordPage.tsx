import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuthApi } from "@/api/Auth/useAuthApi";
import type { IApiError } from "@/types/common/apiTypes";
import { errorToast } from "@/utils/toasters";
// import logo from "../../assets/images/logo.png";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const { forgotPassword, isForgotPasswordLoading } = useAuthApi();

  const validateForm = () => {
    if (!email.trim()) {
      setEmailError("Email is required");
      return false;
    } else if (email.includes(" ")) {
      setEmailError("Email cannot contain spaces");
      return false;
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email.trim())) {
      setEmailError("Please enter a valid email address");
      return false;
    }

    setEmailError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await forgotPassword(email.trim());
      setIsSuccess(true);
    } catch (error) {
      const apiError = error as IApiError;
      errorToast(
        apiError?.message || "Failed to send reset link. Please try again."
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md px-4">
        <div className="flex items-center space-x-2 justify-center mb-6">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-md">H</span>
          </div>
          <span className="font-bold text-xl text-gray-900">Hyr Health</span>
        </div>
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="p-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900 text-center">
                Forgot Password
              </h2>
              <p className="text-gray-500 text-sm mt-1 text-center">
                Enter your email to receive a password reset link
              </p>
            </div>

            {isSuccess ? (
              <div className="bg-green-50 p-4 rounded-md">
                <p className="text-green-800 mb-2">
                  Password reset email sent!
                </p>
                <p className="text-green-600 text-sm">
                  Check your inbox for instructions to reset your password. If
                  you don't see it within a few minutes, check your spam folder.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {emailError && (
                    <p className="text-red-500 text-sm mt-1">{emailError}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 hover:text-white"
                  disabled={isForgotPasswordLoading}
                >
                  {isForgotPasswordLoading ? "Sending..." : "Reset Password"}
                </Button>
              </form>
            )}
          </div>
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
            <p className="text-center text-sm">
              <Link
                to="/login"
                className="text-primary hover:underline font-medium"
              >
                Return to login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
