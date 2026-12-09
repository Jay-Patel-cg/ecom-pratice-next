"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAllowedTransitions,
  type TransitionRule,
} from "@/lib/order-status";
import { updateOrderStatusAction } from "@/actions/order.actions";
import type { OrderStatus, UserRole } from "@/types";

export function OrderStatusActions({
  orderId,
  currentStatus,
  role,
  deliveredAt,
}: {
  orderId: string;
  currentStatus: OrderStatus;
  role: UserRole;
  deliveredAt?: string;
}) {
  const router = useRouter();
  const allowed = getAllowedTransitions(currentStatus, role, deliveredAt);

  const [pendingRule, setPendingRule] = useState<TransitionRule | null>(null);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (allowed.length === 0) {
    return null;
  }

  async function executeTransition(rule: TransitionRule, reasonText?: string) {
    setLoading(true);
    setError(null);
    const res = await updateOrderStatusAction({
      orderId,
      nextStatus: rule.to,
      note: reasonText,
    });
    setLoading(false);

    if (!res.success) {
      setError(res.message);
      return;
    }

    setPendingRule(null);
    setNote("");
    router.refresh();
  }

  function handleClick(rule: TransitionRule) {
    setError(null);
    if (rule.requiresReason) {
      setPendingRule(rule);
    } else {
      void executeTransition(rule);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2.5">
        {allowed.map((rule) => (
          <button
            key={rule.to}
            type="button"
            disabled={loading}
            onClick={() => handleClick(rule)}
            className={`rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors disabled:opacity-50 ${
              rule.variant === "danger"
                ? "bg-[#9B3B3B] text-white hover:bg-[#822F2F]"
                : rule.variant === "secondary"
                ? "border border-[#E5E0D5] bg-white text-[#222222] hover:border-[#222222]"
                : "bg-[#222222] text-[#F8F6F2] hover:bg-[#383838]"
            }`}
          >
            {rule.label}
          </button>
        ))}
      </div>

      {pendingRule && (
        <div className="rounded-md border border-[#E5E0D5] bg-[#F8F6F2] p-4 space-y-3">
          <p className="text-sm font-semibold text-[#222222]">
            Confirm: {pendingRule.label}
          </p>
          <div>
            <label
              htmlFor="status-reason"
              className="block text-xs font-medium text-[#6B6860]"
            >
              Reason (required)
            </label>
            <textarea
              id="status-reason"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Enter reason..."
              className="mt-1 w-full rounded-md border border-[#E5E0D5] bg-white px-3 py-2 text-sm text-[#292929] focus:border-[#222222] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={loading || !note.trim()}
              onClick={() => void executeTransition(pendingRule, note)}
              className="rounded-md bg-[#9B3B3B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#822F2F] disabled:opacity-50"
            >
              {loading ? "Updating..." : "Confirm"}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setPendingRule(null);
                setNote("");
              }}
              className="rounded-md border border-[#E5E0D5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#292929] hover:border-[#222222]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-md bg-[#FDF6F6] px-3 py-2 text-sm text-[#9B3B3B]">
          {error}
        </p>
      )}
    </div>
  );
}
