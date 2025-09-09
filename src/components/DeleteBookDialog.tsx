"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { useDeleteBook } from "../hooks/useBooks";
import type { Book } from "../lib/api";

interface DeleteBookDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  book: Book | null;
}

export function DeleteBookDialog({
  open,
  onOpenChange,
  book,
}: DeleteBookDialogProps) {
  const deleteBookMutation = useDeleteBook();

  const handleDelete = async () => {
    if (!book) return;

    try {
      await deleteBookMutation.mutateAsync(book.id);
      onOpenChange(false);
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  if (!book) return null;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Book</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete "{book.title}" by {book.author}?
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteBookMutation.isPending}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deleteBookMutation.isPending}
            className="bg-destructive text-white hover:bg-destructive/90 "
          >
            {deleteBookMutation.isPending ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
