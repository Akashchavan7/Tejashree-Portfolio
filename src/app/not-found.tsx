import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="grain relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-night-900 text-mist">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="aurora left-[18%] top-[8%] size-[46vw] min-h-[20rem] min-w-[20rem] bg-azure-600" />
        <div
          className="aurora bottom-[-10%] right-[8%] size-[40vw] min-h-[18rem] min-w-[18rem] bg-magenta-600 opacity-40"
          style={{ animationDelay: "-9s" }}
        />
        <div className="bg-grid-fade absolute inset-0" />
      </div>

      <div className="container-page py-40 text-center">
        <p className="t-eyebrow text-mist-3">Error 404</p>
        <h1 className="t-display mt-6 text-[clamp(6rem,24vw,20rem)] leading-[0.82]">
          <span className="text-brand">404</span>
        </h1>
        <p className="t-lead mx-auto mt-8 max-w-[30rem] text-mist-2">
          This page does not exist. The portfolio is one page, and it starts here.
        </p>
        <Link href="/" className="btn btn-brand group mt-10">
          <span className="btn-badge bg-white text-azure-600 transition-transform duration-500 group-hover:-translate-x-0.5">
            <ArrowLeft size={16} aria-hidden strokeWidth={2.5} />
          </span>
          Back to the portfolio
        </Link>
      </div>
    </section>
  );
}
