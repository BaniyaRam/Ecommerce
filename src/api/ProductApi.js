import api from "../../api";

export const fetchAllProducts = async (limit, currentPage) => {
  const res = await api.get(
    `/products?limit=${limit}&skip=${(currentPage - 1) * limit}`
  );
  return {
    products: res.data.products || [],
    total: res.data.total || 0,
  };
};

export const searchProducts = async (query, limit, currentPage) => {
  const res = await api.get(
    `/products/search?q=${query}&limit=${limit}&skip=${
      (currentPage - 1) * limit
    }`
  );
  return {
    products: res.data.products || [],
    total: res.data.total || 0,
  };
};
