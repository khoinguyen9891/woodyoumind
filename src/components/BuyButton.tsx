"use client";

import { useState } from "react";

export default function BuyButton({ slug }: { slug: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Something went wrong.");
      }
      window.location.href = data.url;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Couldn't start checkout. Please try again."
      );
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleClick}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full bg-amber px-8 py-3 font-medium text-linen transition-colors hover:bg-ember disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Taking you to checkout…" : "Bring this piece home"}
      </button>
      {error && <p className="mt-2 text-sm text-ember">{error}</p>}
    </div>
  );
}
