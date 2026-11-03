"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { clientApi } from "@/lib/api/client";
import type { UpdateBlogPostInput } from "@/schemas/blog";

const BLOG_KEY = ["blog"];
const blogPostKey = (id: string) => ["blog", id];

/** List all posts — dashboard use. */
export function useBlogPosts() {
  return useQuery({ queryKey: BLOG_KEY, queryFn: clientApi.blog.list });
}

/** Get a single post by ID. */
export function useBlogPost(id: string) {
  return useQuery({
    queryKey: blogPostKey(id),
    queryFn: () => clientApi.blog.get(id),
    enabled: !!id,
  });
}

export function useCreateBlogPost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clientApi.blog.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: BLOG_KEY }),
  });
}

export function useUpdateBlogPost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBlogPostInput }) =>
      clientApi.blog.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: BLOG_KEY });
      queryClient.invalidateQueries({ queryKey: blogPostKey(id) });
    },
  });
}

export function useDeleteBlogPost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clientApi.blog.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: BLOG_KEY }),
  });
}
