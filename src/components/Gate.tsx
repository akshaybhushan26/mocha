"use client";
import { useState } from "react";
import { LockKeyhole, ArrowRight, Eye, EyeOff } from "lucide-react";
import { Flowers, Envelope } from "./Art";
import type { gate } from "@/content/site-config";
export default function Gate({ text: t }: { text: typeof gate }) {
  const [hint, setHint] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [open, setOpen] = useState(false),
    [see, setSee] = useState(false);
  return (
    <section className="scene gate">
      <Flowers />
      <div className="relative flex flex-col items-center">
        <Envelope open={open} />
        <h1>
          {t.title} <em>{t.accent}</em>
        </h1>
        <p>{t.subtitle}</p>
        <form
          method="post"
          action="/session"
          className="flex flex-col"
          onSubmit={async (e) => {
            e.preventDefault();
            if (busy) return;
            setBusy(true);
            setError("");
            const field = e.currentTarget.elements.namedItem(
              "key",
            ) as HTMLInputElement;
            try {
              const response = await fetch("/session", {
                method: "POST",
                headers: { "x-letter": "1" },
                body: field.value,
              });
              if (response.ok) {
                field.value = "";
                setOpen(true);
                setTimeout(
                  () => location.replace("/"),
                  matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? 0
                    : 1200,
                );
                return;
              }
              setError(
                response.status === 429
                  ? "Take a minute, then try again."
                  : response.status === 401
                    ? t.error
                    : "Please try again in a moment.",
              );
              field.select();
            } catch {
              setError("Please check your connection and try again.");
            }
            setBusy(false);
          }}
        >
          <div className="field flex items-center">
            <LockKeyhole size={17} />
            <input
              name="key"
              type={see ? "text" : "password"}
              required
              autoComplete="off"
              aria-label="Password"
              placeholder={t.placeholder}
            />
            <button
              type="button"
              aria-label={see ? "Hide password" : "Show password"}
              onClick={() => setSee(!see)}
            >
              {see ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {error && <p role="alert">{error}</p>}
          <button disabled={busy} className="primary">
            {t.button}
            <ArrowRight size={18} />
          </button>
          <button
            type="button"
            className="hint"
            aria-expanded={hint}
            onClick={() => setHint(!hint)}
          >
            {hint ? "Hide hint" : t.help}
          </button>
          {hint && <p className="hintText">{t.hint}</p>}
        </form>
      </div>
    </section>
  );
}
