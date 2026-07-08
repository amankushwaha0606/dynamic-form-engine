/**
 * Get a value from a nested object using a dot-notation path.
 * e.g. getNestedValue(obj, "address.location.city")
 */
export function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
}

/**
 * Set a value in a nested object using a dot-notation path.
 * Returns a new object (immutable).
 */
export function setNestedValue(obj, path, value) {
  const keys = path.split(".");
  const result = structuredClone(obj);

  let current = result;
  for (let i = 0; i < keys.length - 1; i++) {
    if (current[keys[i]] === undefined || current[keys[i]] === null) {
      current[keys[i]] = {};
    }
    current = current[keys[i]];
  }
  current[keys[keys.length - 1]] = value;

  return result;
}

/**
 * Build the initial form values object from a form schema.
 * Groups become nested objects; fields get default empty values.
 */
export function buildInitialValues(fields) {
  const values = {};

  for (const field of fields) {
    if (field.type === "group") {
      values[field.name] = buildInitialValues(field.fields);
    } else if (field.type === "checkbox") {
      values[field.name] = false;
    } else {
      values[field.name] = "";
    }
  }

  return values;
}
