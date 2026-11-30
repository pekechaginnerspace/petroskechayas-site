// Ιαπωνικό ιδεόγραμμα σε κόκκινο, με τη σημασία του σε κάθετη γραφή.
export default function Kanji({
  char,
  meaning,
  label,
  compact = false,
  className = "",
}: {
  char: string;
  meaning: string;
  label: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={`kanji ${compact ? "compact" : ""} ${className}`.trim()}>
      <span className="kanji-meaning ink-load d3" aria-hidden="true">
        {meaning}
      </span>
      <span className="kanji-char kanji-write" lang="ja" role="img" aria-label={`Ιαπωνική καλλιγραφία: ${label}`}>
        {char}
      </span>
    </div>
  );
}
