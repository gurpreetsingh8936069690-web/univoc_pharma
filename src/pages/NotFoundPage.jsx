import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-[70vh] py-20 px-4 text-center">
      <div className="mx-auto max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-sm">
        <span className="inline-block rounded-md bg-[#EAF3FA] px-3 py-1 text-xs font-semibold text-[#123F91]">
          404 · PAGE NOT FOUND
        </span>
        <h1 className="mt-3 text-2xl font-bold text-[#172B4D]">
          Page Not Available
        </h1>
        <p className="mt-2 text-sm text-[#64748B]">
          The route you opened does not exist on Univoc Pharma.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="rounded-lg bg-[#123F91] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087CC5]"
          >
            Go Home
          </Link>
          <Link
            to="/shop"
            className="rounded-lg border border-[#CBD5E1] px-5 py-2.5 text-sm font-semibold text-[#172B4D] hover:bg-[#EAF3FA]"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
