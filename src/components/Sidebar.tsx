import PriceSlider from "./PriceSlider";
import FilterSection from "./FilterSection";

interface SidebarProps {
  selectedBrands: string[];
  onBrandChange: (brand: string) => void;
  selectedSize: string[];
  onSizeChange: (size: string) => void;
  selectedConnectivity: string[]
  onConnectivityChange: (connectivity: string) => void;
  selectedSwitchTypes: string[];
  onSwitchTypeChange: (switches: string) => void;
  selectedStockStatus: string[]
  onStockChange: (stock: string) => void
  minPrice: number;
  maxPrice: number;
  onMinPriceChange: (value: number) => void;
  onMaxPriceChange: (value: number) => void;
}

function Sidebar({
  selectedBrands,
  onBrandChange,
  selectedSize,
  onSizeChange,
  selectedConnectivity,
  onConnectivityChange,
  selectedSwitchTypes,
  onSwitchTypeChange,
  selectedStockStatus,
  onStockChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
}: SidebarProps) {
  return (
    <aside className="pr-6">

      <PriceSlider 
        minPrice={minPrice}
        maxPrice={maxPrice}
        onMinPriceChange={onMinPriceChange}
        onMaxPriceChange={onMaxPriceChange}
      />

      <FilterSection
        title="Brands"
        options={[
          { label: "ATK", count: 2 },
          { label: "Aula", count: 4 },
          { label: "EvoFox", count: 2 },
          { label: "Keychron", count: 1 },
          { label: "Madlions", count: 2 },
          { label: "MCHOSE", count: 3 },
          { label: "Royal Kludge", count: 2 },
        ]}
        selectedOptions={selectedBrands}
        onChange={onBrandChange}
      />

      <FilterSection
        title="Size"
        options={[
          { label: "100%", count: 6 },
          { label: "60%", count: 3 },
          { label: "65%", count: 7 },
          { label: "75%", count: 13 },
          { label: "80%", count: 6 },
          { label: "85%", count: 1 },
        ]}
        selectedOptions={selectedSize}
        onChange={onSizeChange}
      />

      <FilterSection
        title="Connectivity"
        options={[
          { label: "Wired", count: 13 },
          { label: "Wireless", count: 22 },
        ]}
        selectedOptions={selectedConnectivity}
        onChange={onConnectivityChange}
      />

      <FilterSection
        title="Key Switches"
        options={[
          { label: "Red", count: 8 },
          { label: "Brown", count: 10 },
          { label: "Blue", count: 5 },
          { label: "Linear", count: 7 },
        ]}
        selectedOptions={selectedSwitchTypes}
        onChange={onSwitchTypeChange}
      />

      <FilterSection
        title="Stock Status"
        options={[
          { label: "In Stock", count: 24 },
          { label: "Out of Stock", count: 11 },
        ]}
        selectedOptions={selectedStockStatus}
        onChange={onStockChange}
      />

    </aside>
  );
}

export default Sidebar;