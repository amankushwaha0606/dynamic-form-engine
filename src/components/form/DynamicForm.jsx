import { useState } from "react";
import FormField from "./FormField";
import FormGroup from "./FormGroup";
import Button from "../ui/Button";
import useFormValidation from "../../hooks/useFormValidation";
import {
  buildInitialValues,
  getNestedValue,
  setNestedValue,
} from "../../utils/formUtils";

export default function DynamicForm({ schema, validationSchema }) {
  const [values, setValues] = useState(() => buildInitialValues(schema.fields));
  const { errors, validateField, validateAll } = useFormValidation(validationSchema);

  const handleFieldChange = (path, value) => {
    setValues((prev) => setNestedValue(prev, path, value));
  };

  const handleFieldBlur = (path) => {
    const value = getNestedValue(values, path);
    validateField(path, value);
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValid = validateAll(values);
    if (!isValid) return;

    setSubmitting(true);
    try {
      const res = await fetch(`/api/forms/${schema.formId}/submissions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: values }),
      });
      const result = await res.json();
      if (result.success) {
        console.log("Submission saved, ID:", result.submissionId);
        alert("Form submitted successfully!");
      }
    } catch (err) {
      console.error("Submission failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-1">
      {schema.fields.map((field) => {
        const path = field.name;

        if (field.type === "group") {
          return (
            <FormGroup
              key={field.name}
              field={field}
              values={values}
              errors={errors}
              pathPrefix=""
              onFieldChange={handleFieldChange}
              onFieldBlur={(p) => {
                validateField(p, getNestedValue(values, p));
              }}
            />
          );
        }

        const value = getNestedValue(values, path);
        const error = errors[path];

        return (
          <FormField
            key={field.name}
            field={field}
            value={value}
            error={error}
            onChange={(e) => {
              const newValue =
                field.type === "checkbox" ? e.target.checked : e.target.value;
              handleFieldChange(path, newValue);
            }}
            onBlur={() => handleFieldBlur(path)}
          />
        );
      })}

      <div className="pt-4">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </form>
  );
}
