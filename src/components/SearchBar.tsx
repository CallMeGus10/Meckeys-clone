interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onClose: () => void;
}

function SearchBar({
  searchTerm,
  onSearchChange,
  onClose,
}: SearchBarProps) {
  return (
    <div className="absolute top-full right-20 z-50 flex items-center">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search for..."
        autoFocus
        className="h-10 w-[200px] border border-gray-300 bg-white px-3 text-sm font-normal text-black outline-none"
      />

      <button
        onClick={onClose}
        aria-label="Close Search"
        className="flex h-10 w-11 items-center justify-center border border-gray-300 bg-white text-black"
      >
        x
      </button>
    </div>
  );
}

export default SearchBar;