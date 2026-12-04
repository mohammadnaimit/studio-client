"use client";
import { Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "@/components/ui/toast";

const DeleteStudioDialog = ({ studio }: { studio: { _id?: string } }) => {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!studio._id || deleting) return;
    setDeleting(true);
    try {
      const res = await fetch(`http://localhost:8000/studio/${studio._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");

      // পুরো page reload নয় — navbar/session অক্ষত থাকবে
      router.refresh();
      toast.add({
        type: "success",
        title: "Listing deleted",
        description: "The studio has been removed from your listings.",
      });
    } catch {
      toast.add({
        type: "error",
        title: "Could not delete the listing",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <button
              type="button"
              aria-label="Delete listing"
              className="rounded-lg p-2 text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
            />
          }
        >
          <Trash className="size-4" />
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              listing from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>
              {deleting ? "Deleting..." : "Continue"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DeleteStudioDialog;
