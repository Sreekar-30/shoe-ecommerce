import { useEffect, useState } from "react";
import { fetchProduct } from "../services/productService";

const useProduct = (slug) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetchProduct(slug);
        setProduct(response);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadProduct();
    }
  }, [slug]);

  return { product, loading, error };
};

export default useProduct;
