"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Star, Trash2 } from "lucide-react";
import { upsertReviewAction, deleteReviewAction } from "@/actions/review.actions";
import type { ActionResult, ReviewDTO } from "@/types";

function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-[#222222] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] transition-colors hover:bg-[#383838] disabled:opacity-50"
    >
      {pending
        ? "Submitting..."
        : isEditing
        ? "Update Review"
        : "Submit Review"}
    </button>
  );
}

export function ReviewForm({
  productId,
  existingReview,
}: {
  productId: string;
  existingReview?: ReviewDTO | null;
}) {
  const boundAction = upsertReviewAction.bind(null, productId);
  const [state, formAction] = useActionState<ActionResult<ReviewDTO> | null, FormData>(
    boundAction,
    null
  );
  const [rating, setRating] = useState(existingReview?.rating ?? 5);
  const [comment, setComment] = useState(existingReview?.comment ?? "");
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!existingReview) return;
    if (!confirm("Delete your review?")) return;
    setDeleting(true);
    await deleteReviewAction(existingReview._id);
    setDeleting(false);
  }

  return (
    <form
      action={formAction}
      className="rounded-lg border border-[#E5E0D5] bg-[#F8F6F2] p-6 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#222222]">
          {existingReview ? "Edit Your Review" : "Write a Verified Review"}
        </h3>
        {existingReview && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#9B3B3B] hover:underline disabled:opacity-50"
          >
            <Trash2 strokeWidth={1.5} className="h-3.5 w-3.5" />
            {deleting ? "Deleting..." : "Delete Review"}
          </button>
        )}
      </div>

      <div>
        <label
          htmlFor="review-rating"
          className="block text-xs font-medium uppercase tracking-[0.1em] text-[#6B6860]"
        >
          Rating (1–5 Stars)
        </label>
        <div className="mt-2 flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`Rate ${star} stars`}
              className="p-0.5"
            >
              <Star
                strokeWidth={1.5}
                className={`h-5 w-5 ${
                  star <= rating
                    ? "fill-[#777B5A] text-[#777B5A]"
                    : "text-[#D5CFC2]"
                }`}
              />
            </button>
          ))}
          <input
            id="review-rating"
            type="hidden"
            name="rating"
            value={rating}
          />
        </div>
        {state?.fieldErrors?.rating && (
          <p role="alert" className="mt-1 text-xs text-[#9B3B3B]">
            {state.fieldErrors.rating[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="review-comment"
          className="block text-xs font-medium uppercase tracking-[0.1em] text-[#6B6860]"
        >
          Your Fit &amp; Fabric Notes
        </label>
        <textarea
          id="review-comment"
          name="comment"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          aria-describedby="review-comment-error"
          placeholder="Share how this piece fits and feels..."
          className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-white px-3.5 py-2.5 text-sm text-[#292929] placeholder:text-[#8C867B] focus:border-[#222222] focus:outline-none"
        />
        {state?.fieldErrors?.comment && (
          <p
            id="review-comment-error"
            role="alert"
            className="mt-1 text-xs text-[#9B3B3B]"
          >
            {state.fieldErrors.comment[0]}
          </p>
        )}
      </div>

      {state?.message && (
        <p
          role="alert"
          className={`rounded-md px-3 py-2 text-sm ${
            state.success
              ? "bg-[#777B5A]/15 text-[#4A4E36]"
              : "bg-[#FDF6F6] text-[#9B3B3B]"
          }`}
        >
          {state.message}
        </p>
      )}

      <SubmitButton isEditing={Boolean(existingReview)} />
    </form>
  );
}
