import { z } from "zod";

// Login validation schema
export const loginSchema = z.object({
  handle: z
    .string()
    .min(1, "Email is required")
    .refine(
      (email) => email.trim() === email,
      "Email cannot have leading or trailing spaces"
    )
    .refine((email) => !email.includes(" "), "Email cannot contain spaces")
    .refine(
      (email) => /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email),
      "Please enter a valid email address"
    ),
  password: z.string().min(1, "Password is required"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Signup validation schema
export const signupSchema = z
  .object({
    firstName: z
      .string()
      .min(1, "First name is required")
      .max(25, "First name must be less than 20 characters")
      // only conatin letter not number or special character
      .regex(/^[A-Za-z]+$/, "First name must contain only letters")
      .refine(
        (name) => !name.includes(" "),
        "First name cannot contain spaces"
      ),
    lastName: z
      .string()
      .min(1, "Last name is required")
      .max(25, "Last name must be less than 20 characters")
      // only conatin letter not number or special character
      .regex(/^[A-Za-z]+$/, "Last name must contain only letters")
      .refine((name) => !name.includes(" "), "Last name cannot contain spaces"),
    businessName: z
      .string()
      .min(1, "Business name is required")
      .max(100, "Business name must be less than 100 characters")
      .regex(
        /^[A-Za-z0-9' -]+$/,
        "Business name must contain only letters, numbers, hyphens, spaces, or apostrophes"
      ),
    email: z.string().superRefine((email, ctx) => {
      if (email.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Email is required",
        });
        return;
      }

      if (email.includes(" ")) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Email cannot contain spaces",
        });
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter a valid email address",
        });
      }
    }),
    phone: z
      .string()
      .min(10, "Phone number is required")
      .max(10, "Phone number must be 10 digits")
      .regex(/^\+?[\d\-\(\)]+$/, "Please enter a valid phone number")
      .refine(
        (phone) => !phone.includes(" "),
        "Phone number cannot contain spaces"
      ),
    password: z
      .string()
      .min(1, "Password is required")
      .min(
        8,
        "Password must be at least 8 characters long and contain at least one capital letter, one small letter, one number, and one special character"
      )
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#!%*?&])[A-Za-z\d@$#!%*?&]{8,}$/,
        "Password must be at least 8 characters long and contain at least one capital letter, one small letter, one number, and one special character"
      )
      .refine(
        (password) => !password.includes(" "),
        "Password cannot contain spaces"
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupFormData = z.infer<typeof signupSchema>;

// Forgot password validation schema
export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .refine(
      (email) => email.trim() === email,
      "Email cannot have leading or trailing spaces"
    )
    .refine((email) => !email.includes(" "), "Email cannot contain spaces")
    .refine(
      (email) => /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email),
      "Please enter a valid email address"
    ),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

// Reset password validation schema
export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must be at least 8 characters long and contain at least one letter, one number, and one special character"
      )
      .refine(
        (password) => !password.includes(" "),
        "Password cannot contain spaces"
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
