import SortDropdown from "./SortDropdown";

interface ProductToolbarProps {
  sort: string;
  onSortChange: (value: string) => void
}

function ProductToolbar({sort, onSortChange}: ProductToolbarProps) {

  return (
    <div className="mb-6">

      <div className="mb-10 flex items-center justify-between">

        <div className="text-sm text-gray-700">
          <span>Home</span>
          <span className="mx-3">›</span>
          <span>Shop</span>
          <span className="mx-3">›</span>
          <span>Keyboard</span>
        </div>

        <p className="hidden md:text-sm">
          Showing 1–24 of 35 results
        </p>

      </div>

      <div className="flex justify-end">
        <SortDropdown
          value={sort}
          onChange={onSortChange}
        />
      </div>

    </div>
  );
}

export default ProductToolbar;