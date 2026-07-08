import ErrorMessage from "./ErrorMessage";

export default function Textarea({
  label,
  name,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  rows = 4,
}) {
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        rows={rows}
        className={`w-full rounded-md border px-3 py-2 text-sm shadow-sm outline-none transition-colors resize-y
          ${error
            ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
            : "border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          }`}
      />
      <ErrorMessage message={error} />
    </div>
  );
}
