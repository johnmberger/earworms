import { IconRefresh } from "@/components/shared/icons";
import { formatTime } from "@/lib/format";

export default function HomeHeader({
  isRefreshing,
  lastUpdated,
  onRefresh,
}: {
  isRefreshing: boolean;
  lastUpdated: Date;
  onRefresh: () => void;
}) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
          latest tracks
        </h2>
        <div className="flex items-center gap-2 text-sm text-dark-400 shrink-0">
          <div
            className={`w-2 h-2 rounded-full ${
              isRefreshing ? "bg-pink-500 animate-pulse" : "bg-green-500"
            }`}
          ></div>
          <span>live</span>
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="text-cyan-400 hover:text-cyan-300 transition-colors duration-200 disabled:opacity-50"
            title="refresh tracks"
          >
            <IconRefresh
              className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
          </button>
        </div>
      </div>
      <p className="text-dark-400">what i&apos;ve been listening to lately</p>
      <div className="text-xs text-dark-500 mt-1" suppressHydrationWarning>
        last updated: {formatTime(lastUpdated)}
      </div>
    </>
  );
}
