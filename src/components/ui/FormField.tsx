interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

export default function FormField({
  label,
  name,
  type = "text",
  placeholder,
  required = true,
  value,
  onChange,
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-dark mb-1.5">
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 rounded-xl border border-deck-gray-300 bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all text-dark placeholder:text-deck-gray-500 text-sm"
      />
    </div>
  );
}
