import { ArrowDownRight } from "lucide-react";
import type { ReactNode } from "react";

export function EditorialLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a className="editorial-link" href={href}>
      {children}
      <ArrowDownRight size={18} aria-hidden="true" />
    </a>
  );
}
