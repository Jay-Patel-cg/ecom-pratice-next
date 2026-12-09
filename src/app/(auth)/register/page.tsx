"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUserAction } from "@/actions/auth.actions";
import type { ActionResult } from "@/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-md bg-[#222222] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F2] transition-colors hover:bg-[#383838] disabled:opacity-50"
    >
      {pending ? "Creating Account..." : "Create Account"}
    </button>
  );
}

export default function RegisterPage() {
  const router = useRouter();
  const [state, formAction] = useActionState<ActionResult | null, FormData>(
    registerUserAction,
    null
  );

  useEffect(() => {
    if (state?.success) {
      const timer = setTimeout(() => {
        router.push("/login");
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [state?.success, router]);

  return (
    <div className="w-full max-w-md rounded-lg border border-[#E5E0D5] bg-white p-8 space-y-6">
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#777B5A]">
          THREADLY
        </p>
        <h1 className="font-display mt-1 text-3xl font-normal text-[#222222]">
          Create an Account
        </h1>
        <p className="mt-1 text-sm text-[#6B6860]">
          Join THREADLY to track orders and save wardrobe favorites
        </p>
      </div>

      <form action={formAction} className="space-y-4">
        <div>
          <label
            htmlFor="reg-name"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
          >
            Full Name
          </label>
          <input
            id="reg-name"
            name="name"
            type="text"
            required
            aria-describedby="reg-name-error"
            className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
          />
          {state?.fieldErrors?.name && (
            <p
              id="reg-name-error"
              role="alert"
              className="mt-1 text-xs text-[#9B3B3B]"
            >
              {state.fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-email"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
          >
            Email
          </label>
          <input
            id="reg-email"
            name="email"
            type="email"
            required
            aria-describedby="reg-email-error"
            className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
          />
          {state?.fieldErrors?.email && (
            <p
              id="reg-email-error"
              role="alert"
              className="mt-1 text-xs text-[#9B3B3B]"
            >
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-password"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
          >
            Password
          </label>
          <input
            id="reg-password"
            name="password"
            type="password"
            required
            aria-describedby="reg-password-error"
            className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
          />
          {state?.fieldErrors?.password && (
            <p
              id="reg-password-error"
              role="alert"
              className="mt-1 text-xs text-[#9B3B3B]"
            >
              {state.fieldErrors.password[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-confirm"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
          >
            Confirm Password
          </label>
          <input
            id="reg-confirm"
            name="confirmPassword"
            type="password"
            required
            aria-describedby="reg-confirm-error"
            className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
          />
          {state?.fieldErrors?.confirmPassword && (
            <p
              id="reg-confirm-error"
              role="alert"
              className="mt-1 text-xs text-[#9B3B3B]"
            >
              {state.fieldErrors.confirmPassword[0]}
            </p>
          )}
        </div>

        {state?.message && (
          <p
            role="alert"
            className={`rounded-md px-3 py-2 text-sm ${
              state.success
                ? "bg-[#777B5A]/15 text-[#4E5238]"
                : "bg-[#FDF6F6] text-[#9B3B3B]"
            }`}
          >
            {state.message}
          </p>
        )}

        <SubmitButton />
      </form>

      <p className="text-center text-sm text-[#6B6860]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#222222] underline-offset-4 hover:underline"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
