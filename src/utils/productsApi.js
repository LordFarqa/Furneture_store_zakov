
export const getProducts = async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  if (!res.ok) throw new Error("Ошибка загрузки товаров");
  return res.json();
};


export const getProductById = async (id) => {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  if (!res.ok) throw new Error("Ошибка загрузки товара");
  return res.json();
};
