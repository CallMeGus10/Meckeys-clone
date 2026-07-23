interface SortDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

function SortDropdown({
  value,
  onChange,
}: SortDropdownProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-[207px] rounded border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-black"
    >
      <option value="latest">Sort by latest</option>
      <option value="avg-rating">Sort by average rating</option>
      <option value="price-low">Sort by price: low to high</option>
      <option value="price-high">Sort by price: high to low</option>
      <option value="name">Sort by name</option>
    </select>
  );
}

export default SortDropdown;