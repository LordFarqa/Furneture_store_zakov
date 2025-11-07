import axios from 'axios';

const API = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Получить первые 20 постов
export async function getPosts() {
  const res = await API.get('/posts');
  return res.data.slice(0, 20);
}

// Создать пост
export async function createPost(payload) {
  try {
    await API.post('/posts', payload); // jsonplaceholder принимает POST, но не сохраняет
  } catch (err) {
    console.error(err);
    throw err;
  }

  // Возвращаем объект с временным id для оптимистичного обновления
  return { ...payload, id: Date.now() };
}

// Полное обновление
export async function putPost(id, payload) {
  const res = await API.put(`/posts/${id}`, payload);
  return res.data;
}

// Частичное обновление
export async function patchPost(id, payload) {
  const res = await API.patch(`/posts/${id}`, payload);
  return res.data;
}

// Удаление поста
export async function deletePost(id) {
  try {
    await API.delete(`/posts/${id}`);
  } catch (err) {
    console.error(err);
    throw err;
  }
  return { success: true };
}

export default API;
