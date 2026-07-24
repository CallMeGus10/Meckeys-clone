import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
import type { Product } from "../types/Product";

interface ProductsResponse {
  products: Product[];
  total: number;
}

async function fetchProducts(page: number): Promise<ProductsResponse> {
  const limit = 10;
  const response = await api.get(
    `/products?_page=${page}&_per_page=${limit}`
  );

  return {
    products: response.data.data,
    total: response.data.items,
  };
}

export function useProducts(page: number) {
  return useQuery({
    queryKey: ["products", page],
    queryFn: () => fetchProducts(page),
  });
}