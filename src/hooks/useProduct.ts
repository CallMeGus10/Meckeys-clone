import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
import type { Product } from "../types/Product";

async function fetchProduct(id: string): Promise<Product> {
  const response = await api.get(`/products/${id}`);

  return response.data;
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id!),
    enabled: !!id,
  });
}