interface FilterOption {
  label: string;
  count: number;
}

interface FilterSectionProps {
  title: string;
  options: FilterOption[];
  selectedOptions: string[];
  onChange: (value: string) => void;
}

function FilterSection({
  title,
  options,
  selectedOptions,
  onChange,
}: FilterSectionProps) {
  return (
    <div className=" border-b border-gray-200 py-5">
      <h2 className="mb-5 text-xl font-semibold">
        {title}
      </h2>

      <div className="space-y-3">
        {options.map((option) => (
          <label
            key={option.label}
            className="flex cursor-pointer items-center justify-between text-sm"
          >
            <span className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedOptions.includes(option.label)}
                onChange={() => onChange(option.label)}
                className="h-5 w-5"
              />

              <span>{option.label}</span>
            </span>

            <span className="text-gray-500">
              {option.count}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default FilterSection;