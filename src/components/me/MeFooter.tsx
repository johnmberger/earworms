import { PageFooterLinks } from "@/components/layout/PageShell";
import type { NavItem } from "@/components/layout/MobileNav";

export const meNav: NavItem[] = [
  { href: "/", label: "latest tracks", back: true },
  { href: "/top", label: "top" },
];

export default function MeFooter() {
  return <PageFooterLinks links={meNav} />;
}
