"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { login } from "./actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, undefined);
  const from = useSearchParams().get("from") ?? "/";

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="from" value={from} />

      <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
        E-Mail
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state?.email}
          className="rounded-md border border-gray-300 px-3 py-2 text-base font-normal text-gray-900 outline-none focus:border-black focus:ring-1 focus:ring-black"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
        Passwort
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="rounded-md border border-gray-300 px-3 py-2 text-base font-normal text-gray-900 outline-none focus:border-black focus:ring-1 focus:ring-black"
        />
      </label>

      {state?.error && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 rounded-md bg-black px-4 py-2 font-medium text-white hover:bg-gray-800 disabled:opacity-60"
      >
        {pending ? "Anmelden…" : "Anmelden"}
      </button>
    </form>
  );
}
