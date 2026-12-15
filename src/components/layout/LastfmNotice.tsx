export default function LastfmNotice() {
  return (
    <aside className="panel mb-8 sm:mb-10 px-5 py-5 sm:px-7 sm:py-6 border-pink-400/30 animate-fade-in">
      <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3 text-balance">
        This site is probably broken
      </h2>
      <div className="space-y-3 text-dark-300 leading-relaxed max-w-3xl">
        <p>
          On december 1, 2026, Last.fm (the site where I scrobble my music plays and aggregate my listening history)
          started charging to view your own data via their api.
          sending them your music listening history is still free. they still want the data. asking for it back is the
          part they&apos;ve started to invoice.
        </p>
        <p className="font-bold">
          Fuck Last.fm.
        </p>
        <p>
          I&apos;ll hopefully fix this soon.
        </p>
      </div>
    </aside>
  );
}
