import ErrorMessage from "./ErrorMessage";

export default function RadioGroup({
  label,
  name,
  options = [],
  value,
  onChange,
  onBlur,
  error,
}) {
  return (
    <div className="mb-4">
      {label && (
        <span className="block text-sm font-medium text-gray-700 mb-1">{label}</span>
      )}
      <div className="flex flex-wrap gap-4">
        {options.map((opt) => (
          <label key={opt.value} className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={onChange}
              onBlur={onBlur}
              className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{opt.label}</span>
          </label>
        ))}
      </div>
      <ErrorMessage message={error} />
    </div>
  );
}
