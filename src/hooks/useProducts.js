import { useEffect, useState } from "react";
import { fetchProducts } from "../services/productService";

const useProducts = (params) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetchProducts(params);
        setProducts(response);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [JSON.stringify(params)]);

  return { products, loading, error };
};

export default useProducts;
