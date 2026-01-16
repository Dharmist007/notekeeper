import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Eye, EyeOff, Info } from "lucide-react";
import { useAuth } from "@/hooks/auth/useAuth";
import { FormErrorMessage } from "@/components/shared/FormErrorMessage";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const SignUpPage = () => {
  const {
    signupForm,
    handleSignup,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    isSignUpLoading,
  } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center space-x-2 justify-center mb-6">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-md">H</span>
          </div>
          <span className="font-bold text-xl text-gray-900">Hyr Health</span>
        </div>
        <Card className="bg-white shadow-md rounded-lg overflow-hidden">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-gray-900 text-center">
              Create account
            </CardTitle>
            <CardDescription className="text-gray-500 text-sm mt-1 text-center">
              Enter your details below to create your account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name <span className="text-red-500">*</span></Label>
                <Input
                  id="firstName"
                  type="text"
                  placeholder="Enter your first name"
                  {...signupForm.register("firstName")}
                  className={
                    signupForm.formState.errors.firstName
                      ? "border-destructive"
                      : ""
                  }
                />
                <FormErrorMessage
                  message={signupForm.formState.errors.firstName?.message}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name <span className="text-red-500">*</span></Label>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Enter your last name"
                  {...signupForm.register("lastName")}
                  className={
                    signupForm.formState.errors.lastName
                      ? "border-destructive"
                      : ""
                  }
                />
                <FormErrorMessage
                  message={signupForm.formState.errors.lastName?.message}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          className="inline-flex items-center justify-center p-1 rounded-full hover:bg-slate-100 transition-colors"
                        >
                          <Info className="h-4 w-4 text-slate-400 hover:text-slate-600" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="left" align="center">
                        <p className="max-w-xs">
                          Enter your registered business name as it appears on
                          official documents (e.g., GreenLeaf Pharmacy Pvt.
                          Ltd.)
                        </p>
                        <a
                          href="https://www.youtube.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:text-blue-700 underline text-sm mt-1 block"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Learn more on YouTube
                        </a>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  <Label
                    htmlFor="businessName"
                    className="text-sm font-medium text-slate-700"
                  >
                    Business Name <span className="text-red-500">*</span>
                  </Label>
                </div>
                <Input
                  id="businessName"
                  placeholder="Enter your business name"
                  {...signupForm.register("businessName")}
                  className={
                    signupForm.formState.errors.businessName
                      ? "border-destructive"
                      : ""
                  }
                />
                <FormErrorMessage
                  message={signupForm.formState.errors.businessName?.message}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  {...signupForm.register("email")}
                  className={
                    signupForm.formState.errors.email
                      ? "border-destructive"
                      : ""
                  }
                />
                <FormErrorMessage
                  message={signupForm.formState.errors.email?.message}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number <span className="text-red-500">*</span></Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  {...signupForm.register("phone")}
                  className={
                    signupForm.formState.errors.phone
                      ? "border-destructive"
                      : ""
                  }
                />
                <FormErrorMessage
                  message={signupForm.formState.errors.phone?.message}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password <span className="text-red-500">*</span></Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    {...signupForm.register("password")}
                    className={
                      signupForm.formState.errors.password
                        ? "border-destructive"
                        : ""
                    }
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <FormErrorMessage
                  message={signupForm.formState.errors.password?.message}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password <span className="text-red-500">*</span></Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    {...signupForm.register("confirmPassword")}
                    className={
                      signupForm.formState.errors.confirmPassword
                        ? "border-destructive"
                        : ""
                    }
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <FormErrorMessage
                  message={signupForm.formState.errors.confirmPassword?.message}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 hover:text-white"
                disabled={isSignUpLoading}
              >
                {isSignUpLoading ? "Creating account..." : "Create account"}
              </Button>
            </form>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">
                Already have an account?{" "}
              </span>
              <Link to="/login" className="text-blue-500 hover:text-blue-700">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignUpPage;
