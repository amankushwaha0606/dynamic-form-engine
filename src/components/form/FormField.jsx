import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Select from "../ui/Select";
import Checkbox from "../ui/Checkbox";
import RadioGroup from "../ui/RadioGroup";

export default function FormField({ field, value, onChange, onBlur, error }) {
  const commonProps = {
    name: field.name,
    label: field.label,
    error,
    onBlur,
  };

  switch (field.type) {
    case "text":
    case "email":
    case "password":
    case "number":
    case "date":
      return (
        <Input
          {...commonProps}
          type={field.type}
          placeholder={field.placeholder}
          value={value}
          onChange={onChange}
        />
      );

    case "textarea":
      return (
        <Textarea
          {...commonProps}
          placeholder={field.placeholder}
          value={value}
          onChange={onChange}
        />
      );

    case "select":
      return (
        <Select
          {...commonProps}
          placeholder={field.placeholder}
          options={field.options}
          value={value}
          onChange={onChange}
        />
      );

    case "checkbox":
      return (
        <Checkbox
          {...commonProps}
          checked={value}
          onChange={onChange}
        />
      );

    case "radio":
      return (
        <RadioGroup
          {...commonProps}
          options={field.options}
          value={value}
          onChange={onChange}
        />
      );

    default:
      return <p className="text-sm text-red-500">Unknown field type: {field.type}</p>;
  }
}
