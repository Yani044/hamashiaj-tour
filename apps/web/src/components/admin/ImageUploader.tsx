"use client";

import { GripVertical, Star, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/lib/admin-api-client";
import { cn } from "@/lib/utils";
import type { ProductFkField } from "@/types/productFk";
import type { ProductImage } from "@/types/catalog";

interface CloudinarySignature {
  signature: string;
  timestamp: number;
  folder: string;
  apiKey: string;
  cloudName: string;
}

async function uploadToCloudinary(file: File, signature: CloudinarySignature) {
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", signature.apiKey);
  form.append("timestamp", String(signature.timestamp));
  form.append("signature", signature.signature);
  form.append("folder", signature.folder);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`, {
    method: "POST",
    body: form,
  });
  if (!response.ok) throw new Error("No se pudo subir la imagen a Cloudinary");
  return (await response.json()) as { secure_url: string; public_id: string };
}

export function ImageUploader({
  images,
  fkField,
  productId,
  onChange,
}: {
  images: ProductImage[];
  fkField: ProductFkField;
  productId: string;
  onChange: (images: ProductImage[]) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sorted = [...images].sort((a, b) => a.order - b.order);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      let current = sorted;
      for (const file of Array.from(files)) {
        const signature = await adminFetch<CloudinarySignature>("/images/sign", {
          method: "POST",
          body: { folder: "hamashiaj-tour" },
        });
        const uploaded = await uploadToCloudinary(file, signature);
        const image = await adminFetch<ProductImage>("/images", {
          method: "POST",
          body: {
            [fkField]: productId,
            url: uploaded.secure_url,
            publicId: uploaded.public_id,
            isMain: current.length === 0,
          },
        });
        current = [...current, image];
      }
      onChange(current);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function persistOrder(next: ProductImage[]) {
    onChange(next);
    await adminFetch(`/images/${fkField}/${productId}/reorder`, {
      method: "PUT",
      body: { imageIds: next.map((image) => image.id) },
    });
  }

  async function handleSetMain(imageId: string) {
    onChange(sorted.map((image) => ({ ...image, isMain: image.id === imageId })));
    await adminFetch(`/images/${fkField}/${productId}/${imageId}/main`, { method: "PATCH" });
  }

  async function handleDelete(imageId: string) {
    onChange(sorted.filter((image) => image.id !== imageId));
    await adminFetch(`/images/${imageId}`, { method: "DELETE" });
  }

  function handleDrop(targetIndex: number) {
    if (dragIndex === null || dragIndex === targetIndex) return;
    const next = [...sorted];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(targetIndex, 0, moved!);
    setDragIndex(null);
    void persistOrder(next.map((image, index) => ({ ...image, order: index })));
  }

  return (
    <div className="space-y-3">
      <div
        className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-6 text-center text-sm text-muted-foreground"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void handleFiles(e.dataTransfer.files);
        }}
      >
        <Upload className="size-6" />
        <p>Arrastrá imágenes acá o</p>
        <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()} disabled={uploading}>
          {uploading ? "Subiendo…" : "Elegir archivos"}
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => void handleFiles(e.target.files)}
        />
      </div>

      {sorted.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {sorted.map((image, index) => (
            <div
              key={image.id}
              draggable
              onDragStart={() => setDragIndex(index)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(index)}
              className={cn(
                "group relative aspect-square overflow-hidden rounded-lg border",
                dragIndex === index && "opacity-50",
              )}
            >
              <Image src={image.url} alt="" fill sizes="200px" className="object-cover" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent p-1.5">
                <GripVertical className="size-4 cursor-grab text-white" />
                {image.isMain && (
                  <span className="rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">
                    Principal
                  </span>
                )}
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-gradient-to-t from-black/60 to-transparent p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                {!image.isMain && (
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="secondary"
                    onClick={() => void handleSetMain(image.id)}
                    aria-label="Marcar como principal"
                  >
                    <Star className="size-3.5" />
                  </Button>
                )}
                <Button
                  type="button"
                  size="icon-sm"
                  variant="destructive"
                  onClick={() => void handleDelete(image.id)}
                  aria-label="Eliminar imagen"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
