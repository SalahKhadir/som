import type { ReactNode } from "react";

export default function ConceptLayout({ children }: { children: ReactNode }) {
  return <div className="concept-preview">{children}</div>;
}
