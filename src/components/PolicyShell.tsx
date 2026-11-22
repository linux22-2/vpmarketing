import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface PolicyShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function PolicyShell({ title, subtitle, children }: PolicyShellProps) {
  return (
    <>
      <Header />
      <main className="min-h-[70vh] bg-[#080D1B] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#8AB6FF] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Toolkit Overview</span>
          </Link>

          <div className="mt-4 rounded-2xl border border-white/10 bg-[#10182B] p-6 sm:p-8">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm text-[#AAB7D0]">{subtitle}</p>
            )}
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#AAB7D0] sm:text-base">
              {children}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
