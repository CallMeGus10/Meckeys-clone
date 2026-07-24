import type React from "react";

interface PriceSliderProps {
  minPrice: number;
  maxPrice: number;
  onMinPriceChange: (value: number) => void;
  onMaxPriceChange: (value: number) => void;
}

function PriceSlider({
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
}: PriceSliderProps) {
  const MIN_PRICE = 0;
  const MAX_PRICE = 20000;

  function handleMinChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const value = Number(event.target.value);

    if (value < maxPrice) {
      onMinPriceChange(value);
    }
  }

  function handleMaxChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const value = Number(event.target.value);

    if (value > minPrice) {
      onMaxPriceChange(value);
    }
  }

  return (
    <div className="mt-10 border-b border-gray-200 pb-8">
      <h2 className="mb-6 text-xl font-semibold">
        Price
      </h2>

      {/* Histogram */}
      <div className="mb-[-8px] flex h-12 w-full items-end justify-between px-1">
        <div className="h-3 w-3 bg-gray-500" />
        <div className="h-6 w-3 bg-gray-500" />
        <div className="h-10 w-3 bg-gray-500" />
        <div className="h-5 w-3 bg-gray-500" />
        <div className="h-3 w-3 bg-gray-500" />
        <div className="h-7 w-3 bg-gray-500" />
        <div className="h-5 w-3 bg-gray-500" />
        <div className="h-4 w-3 bg-gray-500" />
        <div className="h-10 w-3 bg-gray-500" />
        <div className="h-6 w-3 bg-gray-500" />
        <div className="h-4 w-3 bg-gray-500" />
        <div className="h-8 w-3 bg-gray-500" />
        <div className="h-5 w-3 bg-gray-500" />
      </div>

      <div className="relative h-6">

        <div className="absolute top-2 h-1 w-full bg-gray-300" />

        <div
          className="absolute top-2 h-1 bg-black"
          style={{
            left: `${(minPrice / MAX_PRICE) * 100}%`,
            right: `${100 - (maxPrice / MAX_PRICE) * 100}%`,
          }}
        />

        <input
          type="range"
          min={MIN_PRICE}
          max={MAX_PRICE}
          value={minPrice}
          onChange={handleMinChange}
          className="pointer-events-none absolute top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:bg-white"
        />

        <input
          type="range"
          min={MIN_PRICE}
          max={MAX_PRICE}
          value={maxPrice}
          onChange={handleMaxChange}
          className="pointer-events-none absolute top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:bg-white"
        />

      </div>

      <div className="flex justify-between text-sm">
        <span>
          ₹{minPrice.toLocaleString("en-IN")}
        </span>

        <span>
          ₹{maxPrice.toLocaleString("en-IN")}
        </span>
      </div>
    </div>
  );
}

export default PriceSlider;