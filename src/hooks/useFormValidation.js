import { useState, useCallback } from "react";
import { getNestedValue } from "../utils/formUtils";

function validateValue(value, rules) {
  for (const [rule, config] of Object.entries(rules)) {
    switch (rule) {
      case "required":
        if (config.value) {
          if (typeof value === "boolean" && !value) return config.message;
          if (typeof value === "string" && value.trim() === "") return config.message;
          if (value === undefined || value === null) return config.message;
        }
        break;

      case "minLength":
        if (typeof value === "string" && value.length < config.value) {
          return config.message;
        }
        break;

      case "maxLength":
        if (typeof value === "string" && value.length > config.value) {
          return config.message;
        }
        break;

      case "min":
        if (Number(value) < config.value) {
          return config.message;
        }
        break;

      case "max":
        if (Number(value) > config.value) {
          return config.message;
        }
        break;

      case "pattern": {
        const regex = new RegExp(config.value);
        if (typeof value === "string" && value !== "" && !regex.test(value)) {
          return config.message;
        }
        break;
      }
    }
  }

  return null;
}

export default function useFormValidation(validationSchema) {
  const [errors, setErrors] = useState({});

  const validateField = useCallback(
    (path, value) => {
      const rules = validationSchema[path];
      if (!rules) return null;

      const error = validateValue(value, rules);

      setErrors((prev) => {
        const next = { ...prev };
        if (error) {
          next[path] = error;
        } else {
          delete next[path];
        }
        return next;
      });

      return error;
    },
    [validationSchema]
  );

  const validateAll = useCallback(
    (formValues) => {
      const newErrors = {};

      for (const [path, rules] of Object.entries(validationSchema)) {
        const value = getNestedValue(formValues, path);
        const error = validateValue(value, rules);
        if (error) {
          newErrors[path] = error;
        }
      }

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    },
    [validationSchema]
  );

  const clearErrors = useCallback(() => setErrors({}), []);

  return { errors, validateField, validateAll, clearErrors };
}
