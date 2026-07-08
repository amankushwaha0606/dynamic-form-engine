import FormField from "./FormField";
import { getNestedValue } from "../../utils/formUtils";

export default function FormGroup({
  field,
  values,
  errors,
  pathPrefix,
  onFieldChange,
  onFieldBlur,
}) {
  const currentPath = pathPrefix ? `${pathPrefix}.${field.name}` : field.name;

  return (
    <fieldset className="mb-6 rounded-lg border border-gray-200 p-4">
      {field.label && (
        <legend className="px-2 text-sm font-semibold text-gray-800">
          {field.label}
        </legend>
      )}
      <div className="space-y-1">
        {field.fields.map((childField) => {
          const childPath = `${currentPath}.${childField.name}`;

          if (childField.type === "group") {
            return (
              <FormGroup
                key={childField.name}
                field={childField}
                values={values}
                errors={errors}
                pathPrefix={currentPath}
                onFieldChange={onFieldChange}
                onFieldBlur={onFieldBlur}
              />
            );
          }

          const value = getNestedValue(values, childPath);
          const error = errors[childPath];

          return (
            <FormField
              key={childField.name}
              field={childField}
              value={value}
              error={error}
              onChange={(e) => {
                const newValue =
                  childField.type === "checkbox"
                    ? e.target.checked
                    : e.target.value;
                onFieldChange(childPath, newValue);
              }}
              onBlur={() => onFieldBlur(childPath, getNestedValue(values, childPath))}
            />
          );
        })}
      </div>
    </fieldset>
  );
}
