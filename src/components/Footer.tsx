import Link from "next/link";
import { siteConfig } from "@/config/site";

const POLICY_LINKS = [
  { href: "/contact", label: "Contact Us" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/digital-delivery", label: "Digital Delivery Policy" },
];

export function Footer() {
  return (
    <footer className="bg-[#080D1B] pt-12 pb-24 text-[#AAB7D0] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-base font-bold text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#397BFF] text-xs font-extrabold text-white">
                SK
              </span>
              <span>{siteConfig.brandName}</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#AAB7D0]">
              {siteConfig.productName} — {siteConfig.tagline} Practical
              spreadsheets, profit calculators, dashboards, and templates built
              for everyday e-commerce operations.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Toolkit
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/#whats-inside" className="hover:text-white">
                  What&apos;s Inside
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="hover:text-white">
                  Tool Previews
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white">
                  Pricing ({siteConfig.priceDisplay})
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Support &amp; Policies
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {POLICY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-[#AAB7D0]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights
            reserved.
          </p>
          <p>
            Independent seller resource bundle. Not affiliated with or endorsed
            by Meesho, Amazon, Flipkart, or Shopify.
          </p>
        </div>
      </div>
    </footer>
  );
}
