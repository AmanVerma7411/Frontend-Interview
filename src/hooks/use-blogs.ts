import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { blogApi } from "../lib/api";
import { CreateBlogInput } from "../types/blog";

export const useBlogs = () => {
  return useQuery({
    queryKey: ["blogs"],
    queryFn: blogApi.getAllBlogs,
  });
};

export const useBlog = (id: string | null) => {
  return useQuery({
    queryKey: ["blogs", id],
    queryFn: () => (id ? blogApi.getBlogById(id) : Promise.resolve(null)),
    enabled: !!id,
  });
};

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (blog: CreateBlogInput) => blogApi.createBlog(blog),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });
};
