import api from "../../api";

export const fetchAllProducts = async (page, currentPage) => {
  const res = await api.get(
    `/products?limit=${page}&skip=${(currentPage - 1) * page}`
  );
  console.log(res.data);
  return res.data.products;
};

export const searchProducts = async (query, page, currentPage) => {
  const res = await api.get(
    `/products/search?q=${query}&limit=${page}&skip=${
      (currentPage - 1) * page
    }`
  );
  return res.data.products;
};
