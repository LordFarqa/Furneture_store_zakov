// src/Utils/ProductsApi.js

export const getProducts = async () => {
  const response = await fetch("/data/products.json");
  const rawData = await response.json();

  // Нормализуем ID чтобы они были уникальными
  const normalized = rawData.map((item, index) => ({
    ...item,
    id: item.id ?? index + 1,
  }));

  return normalized;
};

export const getProductById = async (id) => {
  const response = await fetch("/data/products.json");
  const rawData = await response.json();

  const normalized = rawData.map((item, index) => ({
    ...item,
    id: item.id ?? index + 1,
  }));

  return normalized.find((p) => String(p.id) === String(id));
};
