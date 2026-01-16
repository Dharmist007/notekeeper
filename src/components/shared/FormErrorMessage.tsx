import React from "react";
import { cn } from "@/utils/cn";

interface FormErrorMessageProps {
  message?: string;
  className?: string;
}

export const FormErrorMessage: React.FC<FormErrorMessageProps> = ({
  message,
  className,
}) => {
  if (!message) return null;

  return (
    <p className={cn("text-sm text-destructive mt-1", className)}>{message}</p>
  );
};
