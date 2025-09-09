import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { booksApi, type CreateBookData, type UpdateBookData } from "../lib/api";
import { useToast } from "../hooks/use-toast";

// Query keys
export const bookKeys = {
  all: ["books"] as const,
  lists: () => [...bookKeys.all, "list"] as const,
  list: (filters: Record<string, any>) =>
    [...bookKeys.lists(), filters] as const,
  details: () => [...bookKeys.all, "detail"] as const,
  detail: (id: number) => [...bookKeys.details(), id] as const,
  genres: () => [...bookKeys.all, "genres"] as const,
};

// Get books with filters
export function useBooks(filters?: {
  page?: number;
  limit?: number;
  search?: string;
  genre?: string;
  status?: string;
}) {
  return useQuery({
    queryKey: bookKeys.list(filters || {}),
    queryFn: () => booksApi.getBooks(filters),
  });
}

// Get single book
export function useBook(id: number) {
  return useQuery({
    queryKey: bookKeys.detail(id),
    queryFn: () => booksApi.getBook(id),
    enabled: !!id,
  });
}

// Get genres for filter dropdown
export function useGenres() {
  return useQuery({
    queryKey: bookKeys.genres(),
    queryFn: booksApi.getGenres,
  });
}

// Create book mutation
export function useCreateBook() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (data: CreateBookData) => booksApi.createBook(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookKeys.lists() });
      queryClient.invalidateQueries({ queryKey: bookKeys.genres() });

      toast({
        title: "Success",
        description: "Book created successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create book",
        variant: "destructive",
      });
      console.error("Create book error:", error);
    },
  });
}

// Update book mutation
export function useUpdateBook() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateBookData }) =>
      booksApi.updateBook(id, data),
    onSuccess: (updatedBook) => {
      queryClient.invalidateQueries({ queryKey: bookKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: bookKeys.detail(updatedBook.id),
      });
      queryClient.invalidateQueries({ queryKey: bookKeys.genres() });
      toast({
        title: "Success",
        description: "Book updated successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update book",
        variant: "destructive",
      });
      console.error("Update book error:", error);
    },
  });
}

// Delete book mutation
export function useDeleteBook() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: number) => booksApi.deleteBook(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookKeys.lists() });
      queryClient.invalidateQueries({ queryKey: bookKeys.genres() });
      toast({
        title: "Success",
        description: "Book deleted successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to delete book",
        variant: "destructive",
      });
      console.error("Delete book error:", error);
    },
  });
}
