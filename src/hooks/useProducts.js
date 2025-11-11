import { useQuery } from "@tanstack/react-query";
import { getProducts, getProductById } from "../Utils/ProductsApi";

export const useProducts = () => {
  const {
    data: products,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const getProduct = async (id) => {
    return await getProductById(id);
  };

  return { products, isLoading, isError, error, refetch, getProduct };
};
