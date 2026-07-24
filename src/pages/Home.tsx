import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ProductGrid from "../components/ProductGrid";
import ProductToolbar from "../components/ProductToolbar";
import Footer from "../components/Footer";
import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import Breadcrumb from "../components/Breadcrumb";

function Home() {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(20000);

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedBrands, setSelectedBrands] = useState<string[]>([])

  const [selectedSize, setSelectedSize] = useState<string[]>([])

  const [selectedSwitchTypes, setSelectedSwitchTypes] = useState<string[]>([]);

  const [selectedStockStatus, setSelectedStockStatus] = useState<string[]>([]);

  const [selectedConnectivity, setSelectedConnectivity] = useState<string[]>([]);

  const [sort, setSort] = useState("latest")

  const [page, setPage] = useState(1)

  const {
    data,
    isLoading,
    isError,
  } = useProducts(page);

  const products = data?.products ?? [];

  if (isLoading) {
    return <div className="p-10">Loading products...</div>;
  }

  if (isError) {
    return <div className="p-10">Failed to load products.</div>;
  }



  function handleBrandChange(brand: string) {
    setSelectedBrands((currentBrands) => {
      if (currentBrands.includes(brand)) {
        return currentBrands.filter(
          (item) => item !== brand
        );
      }

      return [...currentBrands, brand];
    });
  }


  function handleSizeChange(size: string) {
    setSelectedSize((currentSizes) => {
      if (currentSizes.includes(size)) {
        return currentSizes.filter((item) => item != size);
      }

      return [...currentSizes, size];
    });
  }


  function handleConnectivityChange(connectivity: string) {
    setSelectedConnectivity((currentConnectivity) => {
      if (currentConnectivity.includes(connectivity)) {
        return currentConnectivity.filter((item) => item != connectivity)
      }

      return [...currentConnectivity, connectivity]
    })
  }


  function handleSwitchChange (switches: string) {
    setSelectedSwitchTypes((currentSwitches) => {
      if (currentSwitches.includes(switches)) {
        return currentSwitches.filter((item) => item != switches)
      }

      return [...currentSwitches, switches]
    })
  }


  function handleStockChange(stockStatus: string) {
    setSelectedStockStatus((currentStock) => {
      if (currentStock.includes(stockStatus)) {
        return currentStock.filter((item) => item != stockStatus)
      }

      return [...currentStock, stockStatus]
    })
  }


  const filteredProducts = products.filter((product) => {
    const matchBrand = 
      selectedBrands.length === 0 ||
      selectedBrands.includes(product.brand);

    const matchSize = 
      selectedSize.length === 0 ||
      selectedSize.includes(product.size);

    const matchConnectivity = 
      selectedConnectivity.length === 0 ||
      selectedConnectivity.includes(product.connectivity)

    const matchSwitches = 
      selectedSwitchTypes.length === 0 ||
      selectedSwitchTypes.includes(product.switchType)

    const matchStock =
      selectedStockStatus.length === 0 ||
      selectedStockStatus.some((status) => {
        if (status === "In Stock") {
          return product.stock === true;
        }

        if (status === "Out of Stock") {
          return product.stock === false;
        }

        return false;
      });

    const matchPrice =
      product.price >= minPrice &&
      product.price <= maxPrice;

    const matchSearch =
      searchTerm.trim() === "" ||
      product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      product.brand
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      product.category
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      return (
        matchBrand && 
        matchSize && 
        matchConnectivity && 
        matchSwitches && 
        matchStock &&
        matchPrice&&
        matchSearch
      )
  });



  const sortedProducts = [...filteredProducts].sort(
    (a,b) => {
      if (sort === "price-low") {
        return a.price - b.price;
      }

      if (sort === "price-high") {
        return b.price - a.price
      }

      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sort === "avg-rating") {
        return b.rating - a.rating
      }

      return 0;
    }
  )

  return (
    <div>
      <Navbar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <main className="mx-auto max-w-[1400px] px-4 py-10">

        <div className="grid grid-col gap-8 lg:grid-cols-[240px_1fr]">

          <aside>
            <Sidebar 
              selectedBrands={selectedBrands}
              onBrandChange={handleBrandChange}
              selectedSize={selectedSize}
              onSizeChange={handleSizeChange}
              selectedConnectivity={selectedConnectivity}
              onConnectivityChange={handleConnectivityChange}
              selectedSwitchTypes={selectedSwitchTypes}
              onSwitchTypeChange={handleSwitchChange}
              selectedStockStatus={selectedStockStatus}
              onStockChange={handleStockChange}
              minPrice={minPrice}
              maxPrice={maxPrice}
              onMinPriceChange={setMinPrice}
              onMaxPriceChange={setMaxPrice}
            />
          </aside>

          <section>


            <ProductToolbar 
              sort={sort}
              onSortChange={setSort}
            />

            <div className="mb-4">
              <button className="flex items-center gap-3 rounded-md border border-gray-500 px-3 py-2 text-sm font-medium">
                In stock

                <span className="text-xl font-light">
                  ×
                </span>
              </button>
            </div>

            <ProductGrid products={sortedProducts} />

            <div className="mt-8 flex items-center justify-center gap-4">

              <button
                onClick={() => setPage((current) => current - 1)}
                disabled={page === 1}
                className="rounded border px-4 py-2 disabled:opacity-50"
              >
                Previous
              </button>

              <span className="px-4 py-2">
                Page {page}
              </span>

              <button
                onClick={() => setPage((current) => current + 1)}
                disabled={products.length < 8}
                className="rounded border px-4 py-2 disabled:opacity-50"
              >
                Next
              </button>

            </div>

          </section>

        </div>

      </main>

      <Footer />
    </div>
  );
}

export default Home;