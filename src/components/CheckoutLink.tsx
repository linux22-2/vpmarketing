// import Link from "next/link";
// import { siteConfig } from "@/config/site";

// interface CheckoutLinkProps {
//   children: React.ReactNode;
//   className?: string;
//   ariaLabel?: string;
// }

// export function CheckoutLink({
//   children,
//   className = "",
//   ariaLabel,
// }: CheckoutLinkProps) {
//   // const href = siteConfig.getCheckoutHref();
//   // const isExternal = siteConfig.isExternalCheckout();

//   // if (isExternal) {
//   //   return (
//   //     <a
//   //       href={href}
//   //       target="_blank"
//   //       rel="noopener noreferrer"
//   //       className={className}
//   //       aria-label={ariaLabel}
//   //     >
//   //       {children}
//   //     </a>
//   //   );
//   // }

//   // return (
//   //   <Link href={href} className={className} aria-label={ariaLabel}>
//   //     {children}
//   //   </Link>
//   // );
// }

import type { ReactNode } from "react";

interface CheckoutLinkProps {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function CheckoutLink({
  children,
  className,
  ariaLabel,
}: CheckoutLinkProps) {
  return (
    <a
      href="#contact"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}