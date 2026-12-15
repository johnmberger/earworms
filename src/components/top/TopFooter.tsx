import { PageFooterLinks } from "@/components/layout/PageShell";
import type { NavItem } from "@/components/layout/MobileNav";

export const topNav: NavItem[] = [
  { href: "/", label: "latest tracks", back: true },
  { href: "/me", label: "the numbers" },
];

export default function TopFooter() {
  return <PageFooterLinks links={topNav} />;
}
