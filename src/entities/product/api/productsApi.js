const BASE_URL = "https://fakestoreapi.com";

// ОДНА версия getProducts
export async function getProducts() {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) throw new Error("API недоступен");

    const data = await response.json();
    return data.map((item) => ({
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
      description: item.description,
    }));
  } catch (error) {
    console.error("Ошибка загрузки продуктов", error);
    throw error;
  }
}

// Исправленный getProductById
export async function getProductById(id) {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) {
      // fallback на локальный JSON
      const localResponse = await fetch("/data/products.json");
      if (!localResponse.ok) {
        throw new Error("Failed to load local products");
      }
      const rawData = await localResponse.json();
      const normalized = rawData.map((item, index) => ({
        ...item,
        id: item.id ?? index + 1,
      }));
      return normalized.find((p) => String(p.id) === String(id));
    }

    const item = await response.json();
    return {
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
      description: item.description,
    };
  } catch (error) {
    console.error("Ошибка загрузки товара", error);
    throw error;
  }
}
