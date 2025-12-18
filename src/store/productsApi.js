export async function getProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      const localResponse = await fetch("/data/products.json");
      if (!localResponse.ok) throw new Error("Не удалось загрузить товары");
      const rawData = await localResponse.json();
      return rawData.map((item, index) => ({
        ...item,
        id: item.id ?? index + 1,
      }));
    }
    const data = await response.json();
    return data.map(item => ({
      id: item.id,
      title: item.title,
      price: `$${item.price}`,
      image: item.image,
      description: item.description
    }));
  } catch (error) {
    console.error("Ошибка загрузки товаров:", error);
    throw error;
  }
}

export async function getProductById(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!response.ok) {
      const localResponse = await fetch("/data/products.json");
      if (!localResponse.ok) throw new Error("Не удалось загрузить товар");
      const rawData = await localResponse.json();
      const normalized = rawData.map((item, index) => ({
        ...item,
        id: item.id ?? index + 1,
      }));
      return normalized.find((p) => String(p.id) === String(id));
    }
    const data = await response.json();
    return {
      id: data.id,
      title: data.title,
      price: `$${data.price}`,
      image: data.image,
      description: data.description
    };
  } catch (error) {
    console.error("Ошибка загрузки товара:", error);
    throw error;
  }
}