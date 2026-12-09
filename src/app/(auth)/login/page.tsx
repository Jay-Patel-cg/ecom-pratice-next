"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { loginAction } from "@/actions/auth.actions";
import type { ActionResult } from "@/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-md bg-[#222222] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F2] transition-colors hover:bg-[#383838] disabled:opacity-50"
    >
      {pending ? "Signing in..." : "Sign In"}
    </button>
  );
}

export default function LoginPage() {
  const searchParams = useSearchParams();
  const rawCallback = searchParams.get("callbackUrl") || "/";
  const callbackUrl = rawCallback.startsWith("/") ? rawCallback : "/";
  const [state, formAction] = useActionState<ActionResult | null, FormData>(
    loginAction,
    null
  );

  useEffect(() => {
    if (state?.success) {
      window.location.assign(callbackUrl);
    }
  }, [state?.success, callbackUrl]);

  return (
    <div className="w-full max-w-md rounded-lg border border-[#E5E0D5] bg-white p-8 space-y-6">
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#777B5A]">
          THREADLY
        </p>
        <h1 className="font-display mt-1 text-3xl font-normal text-[#222222]">
          Welcome Back
        </h1>
        <p className="mt-1 text-sm text-[#6B6860]">
          Sign in to your THREADLY account
        </p>
      </div>

      <form action={formAction} className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
          >
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            required
            aria-describedby="login-email-error"
            className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
          />
          {state?.fieldErrors?.email && (
            <p
              id="login-email-error"
              role="alert"
              className="mt-1 text-xs text-[#9B3B3B]"
            >
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B6860]"
          >
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            required
            aria-describedby="login-password-error"
            className="mt-1.5 w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] px-3.5 py-2.5 text-sm text-[#292929] focus:border-[#222222] focus:bg-white focus:outline-none"
          />
          {state?.fieldErrors?.password && (
            <p
              id="login-password-error"
              role="alert"
              className="mt-1 text-xs text-[#9B3B3B]"
            >
              {state.fieldErrors.password[0]}
            </p>
          )}
        </div>

        {state?.message && !state.success && (
          <p
            role="alert"
            className="rounded-md bg-[#FDF6F6] px-3 py-2 text-sm text-[#9B3B3B]"
          >
            {state.message}
          </p>
        )}

        <SubmitButton />
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#E5E0D5]" />
        </div>
        <div className="relative flex justify-center text-[11px] uppercase tracking-[0.12em]">
          <span className="bg-white px-2.5 text-[#8C867B]">Or continue with</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => signIn("google", { callbackUrl })}
        className="w-full rounded-md border border-[#E5E0D5] bg-[#F8F6F2] py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#222222] transition-colors hover:border-[#222222] hover:bg-white"
      >
        Sign in with Google
      </button>

      <p className="text-center text-sm text-[#6B6860]">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#222222] underline-offset-4 hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
}
