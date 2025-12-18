import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

export async function getPosts() {
  const res = await API.get("/posts");
  return res.data.slice(0, 20);
}

export async function createPost(payload) {
  try {
    await API.post("/posts", payload);
  } catch (err) {
    console.error(err);
    throw err;
  }

  return { ...payload, id: Date.now() };
}

export async function putPost(id, payload) {
  const res = await API.put(`/posts/${id}`, payload);
  return res.data;
}

export async function patchPost(id, payload) {
  const res = await API.patch(`/posts/${id}`, payload);
  return res.data;
}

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
