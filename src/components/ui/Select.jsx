import ErrorMessage from "./ErrorMessage";

export default function Select({
  label,
  name,
  placeholder,
  options = [],
  value,
  onChange,
  onBlur,
  error,
}) {
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        className={`w-full rounded-md border px-3 py-2 text-sm shadow-sm outline-none transition-colors
          ${error
            ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
            : "border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          }`}
      >
        <option value="">{placeholder || "Select an option"}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ErrorMessage message={error} />
    </div>
  );
}
