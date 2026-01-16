import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuthApi } from "@/api/Auth/useAuthApi";
// import logo from "../../assets/images/logo.png";

const ResetPasswordPage = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<
    string | null
  >(null);
  const [tokenValid, setTokenValid] = useState(true);

  const { token } = useParams<{ token: string }>();
  const { resetPassword, isResetPasswordLoading } = useAuthApi();

  useEffect(() => {
    // Validate token existence
    if (!token) {
      setTokenValid(false);
      setError(
        "Invalid or expired password reset token. Please request a new password reset link."
      );
    }
  }, [token]);

  const validateForm = () => {
    let isValid = true;

    // Validate password
    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      isValid = false;
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        password
      )
    ) {
      setPasswordError(
        "Password must be at least 8 characters long and contain at least one letter, one number, and one special character"
      );
      isValid = false;
    } else {
      setPasswordError(null);
    }

    // Validate confirm password
    if (!confirmPassword) {
      setConfirmPasswordError("Please confirm your password");
      isValid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
      isValid = false;
    } else {
      setConfirmPasswordError(null);
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm() || !token) {
      return;
    }

    try {
      await resetPassword({ token, newPassword: password });
    } catch {
      // Error is already handled in the useAuth hook
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md px-4">
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="p-6">
            <div className="mb-4">
              <div className="text-center mb-8">
                {/* <img
                  src={logo}
                  alt="Timber Pros Logo"
                  className="h-16 w-auto mx-auto"
                /> */}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 text-center">
                Create New Password
              </h2>
              <p className="text-gray-500 text-sm mt-1 text-center">
                Enter your new password below
              </p>
            </div>

            {!tokenValid ? (
              <div className="bg-red-50 p-4 rounded-md">
                <p className="text-red-800 mb-2">Invalid or expired link</p>
                <p className="text-red-600 text-sm">
                  The password reset link is invalid or has expired. Please
                  request a new password reset link.
                </p>
                <div className="mt-4">
                  <Link
                    to="/forgot-password"
                    className="text-primary hover:underline font-medium"
                  >
                    Request new password reset
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700"
                  >
                    New Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {passwordError && (
                    <p className="text-red-500 text-sm mt-1">{passwordError}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="confirm-password"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  {confirmPasswordError && (
                    <p className="text-red-500 text-sm mt-1">
                      {confirmPasswordError}
                    </p>
                  )}
                </div>

                {error && (
                  <div className="bg-red-50 p-3 rounded-md">
                    <p className="text-red-500 text-sm">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isResetPasswordLoading}
                >
                  {isResetPasswordLoading ? "Updating..." : "Reset Password"}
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

export default ResetPasswordPage;
