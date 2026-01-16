/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef, useState } from "react";

export interface Option {
  label: string;
  value: string;
}

type FormFieldValue =
  | boolean
  | Record<string, any>
  | Record<string, any>[]
  | string
  | string[];

type Validator<T> = (value: string | Option[], formValues: T) => string;
type CheckUnique = (value: string) => Promise<string>;

export type ValidationRule<T> = {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  errorMessage?: {
    required?: string;
    length?: string;
    pattern?: string;
  };
  validator?: Validator<T>;
  checkUnique?: CheckUnique;
};

type NestedValidationConfig<T> = {
  [K in keyof T]?:
    | ValidationConfig<T[K]>
    | ValidationRule<T[K]>
    | ValidationRule<T[K]>[];
};

type ValidationConfig<T> = {
  [K in keyof T]: T[K] extends object
    ? T[K] extends Array<infer U>
      ? U extends object
        ? ValidationConfig<U> | ValidationRule<U> | ValidationRule<U>[]
        : ValidationRule<T[K]>
      : NestedValidationConfig<T[K]> | ValidationRule<T[K]>
    : ValidationRule<T[K]>;
};

interface CheckUniqueArgs {
  name: string;
  value: string;
  validator: ValidationRule<any> | ValidationRule<any>[];
}

type FormSubmitEventType =
  | React.FormEvent<HTMLFormElement>
  | React.MouseEvent<HTMLButtonElement>;

type UseFormValidationReturnType<T> = {
  formValues: T;
  formErrors: Record<keyof T, string>;
  handleInputBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormSubmitEventType, formValues: T) => void;
  setFormValues: React.Dispatch<React.SetStateAction<T>>;
  setFormErrors: React.Dispatch<React.SetStateAction<Record<keyof T, string>>>;
  uniqueCheckLoading: boolean;
};

const useFormValidation = <T extends Record<string, FormFieldValue>>(
  initialValues: T,
  submitHandler: (formValues: T) => void,
  validationConfig: ValidationConfig<T>
): UseFormValidationReturnType<T> => {
  const [formValues, setFormValues] = useState<T>(initialValues);
  const [formErrors, setFormErrors] = useState<Record<keyof T, string>>(
    {} as any
  );
  const [uniqueCheckLoading, setUniqueCheckLoading] = useState(false);

  const asyncTimerRef = useRef<any>({ current: null });

  const _checkUnique = ({ name, value, validator }: CheckUniqueArgs) => {
    if (asyncTimerRef?.current) clearTimeout(asyncTimerRef?.current);

    asyncTimerRef.current = setTimeout(async () => {
      try {
        setUniqueCheckLoading(true);
        const errorMessage = await (
          validator as ValidationRule<T>
        ).checkUnique?.(value);

        if (typeof errorMessage === "string") {
          updateErrorState(name, errorMessage);
          return;
        }

        updateErrorState(name, "");
      } catch (error) {
        console.log({ error });
        updateErrorState(name, "");
      } finally {
        setUniqueCheckLoading(false);
      }
    }, 1000);
  };

  const validateField = (
    name: string,
    value: string | Option,
    onBlur = false,
    type = "text"
  ): string => {
    // Handling field that can be multiple
    const key = name.split("_")[0];

    let errorMessage = "";
    let validator:
      | ValidationRule<any>
      | ValidationRule<any>[]
      | NestedValidationConfig<any>
      | undefined = validationConfig[key];

    // Check if the field is array
    if (validator && Array.isArray(validator)) {
      const index = +name.split("_")[1];
      validator = validator[index];
    }

    const child_key = name.split("_")[2];

    if (child_key) {
      validator = (validator as Record<string, ValidationRule<T>>)?.[child_key];
    }

    if (!validator) return errorMessage; // Ignore the field if no validation config is present

    // trim the value except for multi select dropdown (as it will be array)
    if (!(type === "select" && Array.isArray(value))) {
      value = (value as string)?.trim() || "";
    }

    if ((validator as ValidationRule<T>).required && !value?.length) {
      errorMessage =
        (validator as ValidationRule<T>).errorMessage?.required || "*Required";
    } else if (
      value?.length &&
      (((validator as ValidationRule<T>).minLength &&
        value?.length <
          ((validator as ValidationRule<T>).minLength as number)) ||
        ((validator as ValidationRule<T>).maxLength &&
          value?.length >
            ((validator as ValidationRule<T>).maxLength as number)))
    ) {
      errorMessage =
        (validator as ValidationRule<T>).errorMessage?.length ||
        `*Must be between ${(validator as ValidationRule<T>).minLength} and ${
          (validator as ValidationRule<T>).maxLength
        } characters`;
    } else if (
      value?.length &&
      (validator as ValidationRule<T>).pattern &&
      !(validator as ValidationRule<T>).pattern?.test(value as string)
    ) {
      errorMessage =
        (validator as ValidationRule<T>).errorMessage?.pattern ||
        "*Invalid format";
    } else if ((validator as ValidationRule<T>).validator) {
      /* Checking for:-
         1. Any custom validations
         2. If the field has any dependencies on other fields. If yes, then pass the entire form values to the validator along with the current value     
      */
      errorMessage = (validator as ValidationRule<T>).validator?.(
        value,
        formValues
      ) as string;
    } else if (onBlur || (validator as ValidationRule<T>).checkUnique) {
      /* 
        Checking for:-
        unique email, phone, username
      */
      // errorMessage = "Checking...";
      _checkUnique({ name, value: value as string, validator });
    }

    return errorMessage;
  };

  const updateErrorState = (name: string, errorMessage: string) => {
    const newErrors = { ...formErrors, [name]: errorMessage };

    // Delete the error if no error occurred
    if (!errorMessage) {
      delete newErrors[name];
    }

    setFormErrors(newErrors);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === "checkbox";

    // Handling field that can be multiple
    const key = name.split("_")[0] as keyof T;

    if (Array.isArray(formValues[key]) && type !== "select") {
      // Check if the field is array and also if it's not a multi-select input field
      const index = +name.split("_")[1];

      const child_key = name.split("_")[2];

      if (child_key) {
        (formValues[key] as Record<string, any>[])[index][child_key] = value;
      } else {
        (formValues[key] as string[])[index] = value;
      }

      setFormValues({ ...formValues });
    } else {
      setFormValues({
        ...formValues,
        [name]: isCheckbox ? e.target.checked : value, // Handle checkbox
      });
    }

    const errorMessage = validateField(name, value, false, type);
    updateErrorState(name, errorMessage); // Update the error state
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    const errorMessage = validateField(name, value, true, type);
    updateErrorState(name, errorMessage); // Update the error state
  };

  const handleSubmit = (e: FormSubmitEventType, formValues: T) => {
    e.preventDefault();

    // Validate all fields before submitting
    const errors: Record<keyof T, string> = {} as any;

    for (const key in formValues) {
      // Check if the form field is an array i.e. the field can be multiple
      if (Array.isArray(formValues[key])) {
        // Mapping over all the fields in the array and validating each field individually
        (formValues[key] as string[] | Record<string, any>[]).forEach(
          (field, index) => {
            // check for multiple forms
            if (typeof field === "object" && !Array.isArray(field)) {
              Object.keys(field).forEach((child_key) => {
                const errorMessage = validateField(
                  `${key}_${index}_${child_key}`,
                  (formValues[key] as Record<string, any>[])[index][child_key]
                );
                if (errorMessage) {
                  errors[`${key}_${index}_${child_key}`] = errorMessage;
                }
              });
            } else {
              const errorMessage = validateField(
                `${key}_${index}`,
                (formValues[key] as string[])[index]
              );
              if (errorMessage) {
                errors[`${key}_${index}`] = errorMessage;
              }
            }
          }
        );
      } else {
        const errorMessage = validateField(key, formValues[key] as string);
        if (errorMessage) {
          errors[key] = errorMessage;
        }
      }
    }

    setFormErrors(errors);

    // If any errors are present then don't proceed
    if (Object.keys(errors).length) return;

    submitHandler(formValues);
  };

  return {
    formValues,
    formErrors,
    handleInputChange,
    handleInputBlur,
    handleSubmit,
    setFormValues,
    setFormErrors,
    uniqueCheckLoading,
  };
};

export default useFormValidation;
