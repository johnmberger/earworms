import DurationControl from "@/components/duration/DurationControl";

export default function MeHeader() {
  return (
    <>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
        the numbers
      </h2>
      <p className="text-dark-400 text-sm sm:text-base mb-4">
        how concentrated the listens are, when they happen, and the lifetime
        tally
      </p>
      <DurationControl />
    </>
  );
}
