// Το μονόγραμμα ΠΚ: Π πάνω, Κ κάτω με κόκκινο κορμό, και τελεία.
export const monogramPaths = (
  <>
    <rect x="42" y="14" width="960" height="960" fill="#2D4A7C" />
    <path d="M208.3 71.4 H836.6 V511.8 H628.8 V213.4 H495.7 L353 511.8 H208.3 Z" fill="#FFFFFF" />
    <rect x="208.3" y="511.8" width="142.7" height="406.6" fill="#B83D2F" />
    <polygon points="351,511.8 623,511.8 351,680.8" fill="#FFFFFF" />
    <polygon points="351,680.8 578.2,918.4 351,918.4" fill="#FFFFFF" />
    <circle cx="777.4" cy="859.2" r="59.4" fill="#FFFFFF" />
  </>
);

export default function Seal({ small = false }: { small?: boolean }) {
  return (
    <svg className={small ? "seal small" : "seal"} viewBox="42 14 960 960" aria-hidden="true" focusable="false">
      {monogramPaths}
    </svg>
  );
}
