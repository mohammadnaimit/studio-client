"use client";

import { ImageUp } from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/ui/toast";

type StudioImageUploadProps = {
  id: string;
  value: string;
  onChange: (url: string) => void;
  onUploadingChange: (uploading: boolean) => void;
};

const maxFileSize = 10 * 1024 * 1024;

export function StudioImageUpload({
  id,
  value,
  onChange,
  onUploadingChange,
}: StudioImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }

    if (file.size > maxFileSize) {
      setError("Image must be 10 MB or smaller.");
      return;
    }

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    if (!cloudName || !uploadPreset) {
      setError(
        "Cloudinary is not configured. Add the cloud name and upload preset to the client .env file.",
      );
      return;
    }

    setError("");
    setUploading(true);
    onUploadingChange(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
        { method: "POST", body: formData },
      );
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "object" &&
          result.error !== null &&
          "message" in result.error &&
          typeof result.error.message === "string"
            ? result.error.message
            : `Cloudinary returned status ${response.status}.`;
        throw new Error(message);
      }

      if (
        typeof result !== "object" ||
        result === null ||
        !("secure_url" in result) ||
        typeof result.secure_url !== "string"
      ) {
        throw new Error("Cloudinary returned an invalid image URL.");
      }

      onChange(result.secure_url);
      toast.add({
        type: "success",
        title: "Image uploaded",
        description: "The image is ready to save with your studio listing.",
      });
    } catch (uploadError: unknown) {
      const message =
        uploadError instanceof Error
          ? uploadError.message
          : "Could not upload the image.";
      setError(message);
      toast.add({
        type: "error",
        title: "Image upload failed",
        description: message,
      });
    } finally {
      setUploading(false);
      onUploadingChange(false);
    }
  };

  return (
    <div className="space-y-2">
      <label htmlFor={`${id}-file`} className="text-sm font-semibold">
        Upload an image
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <input
          id={`${id}-file`}
          type="file"
          accept="image/*"
          disabled={uploading}
          onChange={handleUpload}
          className="block min-w-0 flex-1 text-sm text-muted-foreground file:mr-3 file:rounded-lg file:border-0 file:bg-[#7c3aed]/10 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-[#7c3aed] disabled:opacity-60"
        />
        {uploading && (
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <ImageUp className="size-4 animate-pulse" />
            Uploading...
          </span>
        )}
      </div>
      <label htmlFor={id} className="block text-sm font-semibold">
        Or paste an image URL
      </label>
      <input
        id={id}
        name="imageUrl"
        type="url"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="https://..."
        className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm"
      />
      {value && (
        <p className="text-xs text-muted-foreground">
          Image URL is ready to save with this listing.
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
