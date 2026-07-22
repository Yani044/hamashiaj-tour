"use client";

import { Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createReview } from "@/lib/api/reviews";
import { cn } from "@/lib/utils";
import type { Review } from "@/types/catalog";

export interface ReviewProductFk {
  accommodationId?: string;
  excursionId?: string;
  groupTripId?: string;
  packageId?: string;
}

export function ReviewsSection({ productFk, reviews }: { productFk: ReviewProductFk; reviews: Review[] }) {
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      await createReview({ ...productFk, authorName, authorEmail, rating, comment });
      setStatus("sent");
      setAuthorName("");
      setAuthorEmail("");
      setComment("");
      setRating(5);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Opiniones</h2>

      {reviews.length > 0 ? (
        <ul className="space-y-4">
          {reviews.map((review) => (
            <li key={review.id} className="rounded-lg border p-4">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={cn("size-4", i < review.rating ? "fill-primary text-primary" : "text-muted")} />
                  ))}
                </div>
                <span className="text-sm font-medium">{review.authorName}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">Todavía no hay opiniones para este alojamiento.</p>
      )}

      {status === "sent" ? (
        <p className="rounded-lg bg-primary/10 p-4 text-sm">
          ¡Gracias por tu opinión! Se va a publicar una vez que la revisemos.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border p-4">
          <p className="text-sm font-semibold">Dejá tu opinión</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input placeholder="Tu nombre" value={authorName} onChange={(e) => setAuthorName(e.target.value)} required />
            <Input
              type="email"
              placeholder="Tu email"
              value={authorEmail}
              onChange={(e) => setAuthorEmail(e.target.value)}
              required
            />
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <button key={i} type="button" onClick={() => setRating(i + 1)} aria-label={`${i + 1} estrellas`}>
                <Star className={cn("size-5", i < rating ? "fill-primary text-primary" : "text-muted")} />
              </button>
            ))}
          </div>
          <textarea
            className="w-full rounded-md border border-input bg-transparent p-2 text-sm"
            rows={3}
            placeholder="Contanos tu experiencia"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            minLength={10}
            required
          />
          <Button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Enviando…" : "Publicar opinión"}
          </Button>
          {status === "error" && <p className="text-sm text-destructive">No pudimos enviar tu opinión. Probá de nuevo.</p>}
        </form>
      )}
    </div>
  );
}
