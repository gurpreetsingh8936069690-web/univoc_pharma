import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="border-t border-[#E2E8F0] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#172B4D]">
          Subscribe to Us
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#64748B]">
          Get updates on new Univoc Pharma products, wellness tips, and offers
          straight to your inbox.
        </p>

        {subscribed ? (
          <div className="mx-auto mt-6 flex max-w-md items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Thank you for subscribing!
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mx-auto mt-6 max-w-md">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-3 focus-within:border-[#087CC5]">
                <Mail className="h-4 w-4 shrink-0 text-[#64748B]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="w-full bg-transparent py-2.5 text-sm text-[#172B4D] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-[#123F91] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#087CC5] cursor-pointer"
              >
                Subscribe
              </button>
            </div>
            {error ? (
              <p className="mt-2 text-xs font-medium text-red-600">{error}</p>
            ) : (
              <p className="mt-2 text-xs text-[#64748B]">
                We respect your privacy. Unsubscribe anytime.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
