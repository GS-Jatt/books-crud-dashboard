import axios from "axios";

const API_BASE_URL = "http://localhost:3001";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: "Available" | "Issued";
}

export interface CreateBookData {
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: "Available" | "Issued";
}

export interface UpdateBookData extends Partial<CreateBookData> {}

export interface BooksResponse {
  books: Book[];
  total: number;
}

// Books API functions
export const booksApi = {
  // get total books
  // Get single book by ID
  getTotalBooks: async (): Promise<number> => {
    const response = await api.get(`/books`);
    const books: Book[] = await response.data;
    return books.length;
  },

  // Get all books with pagination and search
  getBooks: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    genre?: string;
    status?: string;
  }): Promise<Book[]> => {
    const searchParams = new URLSearchParams();

    if (params?.search) {
      searchParams.append("q", params.search);
    }
    if (params?.genre && params.genre !== "all") {
      searchParams.append("genre", params.genre);
    }
    if (params?.status && params.status !== "all") {
      searchParams.append("status", params.status);
    }

    const response = await api.get(`/books?${searchParams.toString()}`);
    return response.data;
  },

  // Get single book by ID
  getBook: async (id: number): Promise<Book> => {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },

  // Create new book
  createBook: async (data: CreateBookData): Promise<Book> => {
    const response = await api.post("/books", data);

    return response.data;
  },

  // Update existing book
  updateBook: async (id: number, data: UpdateBookData): Promise<Book> => {
    const response = await api.put(`/books/${id}`, data);
    return response.data;
  },

  // Delete book
  deleteBook: async (id: number): Promise<void> => {
    await api.delete(`/books/${id}`);
  },

  // Get unique genres for filter dropdown
  getGenres: async (): Promise<string[]> => {
    const response = await api.get("/books");
    const books: Book[] = response.data;
    const genres = [...new Set(books.map((book) => book.genre))];
    return genres.sort();
  },
};
