import Link from "next/link";
import type { ComponentType } from "react";
import BuiltBy from "@/components/layout/BuiltBy";
import {
  IconActivity,
  IconChevronRight,
  IconRanking,
} from "@/components/shared/icons";

function MoreLink({
  href,
  label,
  eyebrow,
  title,
  body,
  icon: Icon,
}: {
  href: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  icon: ComponentType<{ className?: string }>;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-pink-300/80 mb-2">
        <Icon className="w-4 h-4" />
        <p className="text-[11px] uppercase tracking-[0.18em] text-dark-400">
          {eyebrow}
        </p>
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{title}</h2>
      <p className="text-dark-300 text-sm sm:text-base mb-4">{body}</p>
      <Link
        href={href}
        className="inline-flex items-center gap-2 text-pink-300 hover:text-pink-200 transition-colors font-semibold group"
      >
        {label}
        <IconChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

export default function HomeFooter() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-10 sm:gap-12">
      <div className="flex flex-col gap-8 sm:gap-10 max-w-lg">
        <MoreLink
          href="/top"
          label="full rankings"
          eyebrow="charts"
          title="top"
          body="artists, albums, and tracks that i have stuck on repeat"
          icon={IconRanking}
        />
        <MoreLink
          href="/me"
          label="my statistics"
          eyebrow="stats"
          title="the numbers"
          body="how this week, month, and year has stacked up"
          icon={IconActivity}
        />
      </div>
      <BuiltBy className="sm:justify-end" />
    </div>
  );
}
