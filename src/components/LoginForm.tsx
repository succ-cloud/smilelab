"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "./language";

export function LoginForm() {
  const { t } = useLocale();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) {
        setError(response.status === 401 ? t.desk.mismatch : t.desk.unavailable);
        return;
      }
      router.push("/appointments");
      router.refresh();
    } catch {
      setError(t.desk.unavailable);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-md rounded-[28px] bg-white p-6 shadow-[0_24px_70px_rgba(11,11,11,0.08)] sm:p-8">
      <p className="text-[11px] font-semibold tracking-[0.32em] text-crimson">{t.desk.loginEyebrow}</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">{t.desk.loginTitle}</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">{t.desk.loginBody}</p>
      <label className="mt-6 block text-sm">
        <span className="mb-1.5 block font-medium text-ink/70">{t.desk.username}</span>
        <input
          name="username"
          autoComplete="username"
          required
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="h-12 w-full rounded-xl border border-ink/10 px-4 text-ink outline-none focus:border-crimson"
        />
      </label>
      <label className="mt-4 block text-sm">
        <span className="mb-1.5 block font-medium text-ink/70">{t.desk.password}</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="h-12 w-full rounded-xl border border-ink/10 px-4 text-ink outline-none focus:border-crimson"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-crimson px-6 text-sm font-semibold text-paper transition hover:brightness-110 disabled:opacity-60"
      >
        {pending ? t.desk.signingIn : t.desk.signIn}
      </button>
      {error ? <p className="mt-3 text-sm font-medium text-crimson">{error}</p> : null}
    </form>
  );
}
