import HomeFooter from "@/components/home/HomeFooter";
import HomeHeader from "@/components/home/HomeHeader";
import RecentTracksList from "@/components/home/RecentTracksList";
import EmptyState from "@/components/layout/EmptyState";
import PageShell from "@/components/layout/PageShell";
import PaceSection from "@/components/home/PaceSection";
import { getRecentTracks, Track } from "@/lib/lastfm";
import {
  computeListeningDensity,
  type ListeningDensity,
} from "@/lib/listening";
import {
  RECENT_TRACKS_SAMPLE_LIMIT,
  takeRecentTracksForDisplay,
} from "@/lib/home";
import { useLiveTracks } from "@/hooks";
import { GetStaticProps } from "next";
import MetaTags from "@/components/layout/MetaTags";

type HomeProps = {
  tracks: Track[];
  density: ListeningDensity | null;
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  try {
    const recent = await getRecentTracks(RECENT_TRACKS_SAMPLE_LIMIT);
    return {
      props: {
        tracks: takeRecentTracksForDisplay(recent),
        density: computeListeningDensity(recent),
      },
      revalidate: 30,
    };
  } catch (error) {
    console.error("SSG Error (index):", error);
    return {
      props: {
        tracks: [],
        density: null,
      },
      revalidate: 30,
    };
  }
};

export default function Home({
  tracks: initialTracks,
  density: initialDensity,
}: HomeProps) {
  const { tracks, density, isRefreshing, lastUpdated, refreshNow } =
    useLiveTracks(initialTracks, initialDensity);

  return (
    <>
      <MetaTags
        description="the songs that get stuck in my head"
        ogDescription="the songs that get stuck in my head"
        keywords="earworms, recently played, live music, current song, music obsession, guilty pleasures, music taste"
        path="/"
      />
      <PageShell
        brandLinksHome={false}
        width="wide"
        showCenterOrb
        nav={[
          { href: "/top", label: "top" },
          { href: "/me", label: "the numbers" },
        ]}
        header={
          <HomeHeader
            isRefreshing={isRefreshing}
            lastUpdated={lastUpdated}
            onRefresh={refreshNow}
          />
        }
        footer={<HomeFooter />}
      >
        <section>
          {tracks.length === 0 ? (
            <EmptyState
              title="no recent tracks"
              message="last.fm would like a subscription before they'll admit what i just played. refreshing will not negotiate."
            />
          ) : (
            <>
              <RecentTracksList tracks={tracks} />
              <PaceSection density={density} />
            </>
          )}
        </section>
      </PageShell>
    </>
  );
}
