import type { ReactNode } from "react";

export interface HomeQuickAction {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  color: string;
  href: string;
}
