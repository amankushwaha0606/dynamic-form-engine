import ErrorMessage from "./ErrorMessage";

export default function Checkbox({
  label,
  name,
  checked,
  onChange,
  onBlur,
  error,
}) {
  return (
    <div className="mb-4">
      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          id={name}
          name={name}
          checked={checked ?? false}
          onChange={onChange}
          onBlur={onBlur}
          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <span className="text-sm text-gray-700">{label}</span>
      </label>
      <ErrorMessage message={error} />
    </div>
  );
}
