import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPosts } from "../utils/api.js";

const fakeApi = {
  create: async (payload) => ({ ...payload, id: Date.now() }),
  update: async (id, data) => ({ ...data, id }),
  delete: async (id) => ({ success: true }),
};

export const usePosts = () => {
  const queryClient = useQueryClient();

  const {
    data: posts,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  const createMutation = useMutation({
    mutationFn: fakeApi.create,
    onMutate: async (newPost) => {
      await queryClient.cancelQueries(["posts"]);
      const previousPosts = queryClient.getQueryData(["posts"]) || [];
      const optimisticPost = { ...newPost, id: Date.now() };
      queryClient.setQueryData(["posts"], [optimisticPost, ...previousPosts]);
      return { previousPosts };
    },
    onError: (err, newPost, context) => {
      queryClient.setQueryData(["posts"], context.previousPosts);
      alert(`Ошибка при создании поста: ${err.message}`);
    },
    onSettled: () => queryClient.invalidateQueries(["posts"]),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => fakeApi.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries(["posts"]);
      const previousPosts = queryClient.getQueryData(["posts"]);
      queryClient.setQueryData(["posts"], (old) =>
        old.map((post) => (post.id === id ? { ...post, ...data } : post))
      );
      return { previousPosts };
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(["posts"], context.previousPosts);
      alert(`Ошибка при обновлении поста: ${err.message}`);
    },
    onSettled: () => queryClient.invalidateQueries(["posts"]),
  });

  const deleteMutation = useMutation({
    mutationFn: fakeApi.delete,
    onMutate: async (id) => {
      await queryClient.cancelQueries(["posts"]);
      const previousPosts = queryClient.getQueryData(["posts"]);
      queryClient.setQueryData(["posts"], (old) =>
        old.filter((post) => post.id !== id)
      );
      return { previousPosts };
    },
    onError: (err, id, context) => {
      queryClient.setQueryData(["posts"], context.previousPosts);
      alert(`Ошибка при удалении поста: ${err.message}`);
    },
    onSettled: () => queryClient.invalidateQueries(["posts"]),
  });

  return {
    posts,
    isLoading,
    isError,
    error,
    refetch,
    createPost: async (payload) => await createMutation.mutateAsync(payload),
    updatePost: async ({ id, data }) =>
      await updateMutation.mutateAsync({ id, data }),
    deletePost: async (id) => await deleteMutation.mutateAsync(id),
  };
};
