"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { hasSupabaseConfig } from "@/lib/env";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isConfigured = hasSupabaseConfig();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isConfigured) {
      setMessage("Add Supabase environment variables before using live login.");
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Signed in. Dashboard protection can now be enabled.");
    }

    setIsSubmitting(false);
  }

  return (
    <form
      className="w-full max-w-md rounded-md border border-slate-200 bg-white p-5 shadow-sm"
      onSubmit={handleSubmit}
    >
      <div>
        <p className="text-sm font-medium text-cyan-700">NeonHaus Module 1</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-950">Internal login</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Supabase Auth scaffold is ready. Add project credentials to use live sign-in.
        </p>
      </div>

      <div className="mt-5 grid gap-4">
        <label className="grid gap-1.5">
          <span className="text-xs font-medium text-slate-600">Email</span>
          <Input
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="founder@neonhaus.ph"
            type="email"
            value={email}
          />
        </label>
        <label className="grid gap-1.5">
          <span className="text-xs font-medium text-slate-600">Password</span>
          <Input
            autoComplete="current-password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            type="password"
            value={password}
          />
        </label>
      </div>

      {!isConfigured ? (
        <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-800">
          Missing Supabase config. Copy <code>.env.example</code> to <code>.env.local</code>
          and add project keys.
        </div>
      ) : null}

      {message ? (
        <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
          {message}
        </div>
      ) : null}

      <button
        className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-md bg-slate-950 px-4 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
