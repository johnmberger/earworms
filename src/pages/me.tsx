import { GetServerSideProps } from "next";
import {
  CHART_PAGE_CACHE_CONTROL,
  getListeningStats,
  ListeningStats,
} from "@/lib/lastfm";
import {
  DurationPendingProvider,
  useIsDurationPending,
} from "@/components/duration/DurationPending";
import MetaTags from "@/components/layout/MetaTags";
import EmptyState from "@/components/layout/EmptyState";
import PageShell from "@/components/layout/PageShell";
import MeFooter, { meNav } from "@/components/me/MeFooter";
import MeHeader from "@/components/me/MeHeader";
import { MePeriodSkeleton } from "@/components/me/MePeriodSkeleton";
import {
  DurationStatsSection,
  LifetimeSection,
} from "@/components/me/StatsSections";
import {
  parsePeriod,
  periodSharePath,
  periodTitleSuffix,
} from "@/lib/period";

type MePageProps = {
  stats: ListeningStats;
};

export const getServerSideProps: GetServerSideProps<MePageProps> = async (
  context
) => {
  context.res.setHeader("Cache-Control", CHART_PAGE_CACHE_CONTROL);
  const period = parsePeriod(context.query.period);
  try {
    const stats = await getListeningStats(period);
    return { props: { stats } };
  } catch (error) {
    console.error("SSR Error (me):", error);
    return {
      props: {
        stats: {
          profile: null,
          accountAgeLabel: null,
          playsPerDay: null,
          timing: null,
          depth: null,
          overlap: null,
          period,
        },
      },
    };
  }
};

function MeBody({ stats }: MePageProps) {
  const {
    profile,
    accountAgeLabel,
    playsPerDay,
    timing,
    depth,
    overlap,
    period,
  } = stats;

  const hasAnything =
    Boolean(profile) ||
    Boolean(depth) ||
    Boolean(overlap) ||
    Boolean(timing);

  const rangeLabel = periodTitleSuffix(period);
  const durationPending = useIsDurationPending();

  return (
    <div aria-busy={durationPending}>
      {!durationPending && !hasAnything ? (
        <EmptyState
          title="no stats yet"
          message="the numbers live behind last.fm's new paywall. rude of them."
        />
      ) : (
        <div className="space-y-10 sm:space-y-12 animate-slide-up">
          {durationPending ? (
            <MePeriodSkeleton />
          ) : (
            <DurationStatsSection
              rangeLabel={rangeLabel}
              depth={depth}
              overlap={overlap}
              timing={timing}
            />
          )}

          {hasAnything ? (
            <LifetimeSection
              profile={profile}
              accountAgeLabel={accountAgeLabel}
              playsPerDay={playsPerDay}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}

export default function MePage({ stats }: MePageProps) {
  const { period } = stats;

  return (
    <>
      <MetaTags
        title="the numbers"
        description="listening depth, timing, and lifetime scrobble stats"
        ogDescription="my lifetime listening stats"
        keywords="earworms, listening stats, scrobbles, music stats"
        path={periodSharePath("/me", period)}
      />
      <DurationPendingProvider period={period} pathname="/me">
        <PageShell nav={meNav} header={<MeHeader />} footer={<MeFooter />}>
          <MeBody stats={stats} />
        </PageShell>
      </DurationPendingProvider>
    </>
  );
}
