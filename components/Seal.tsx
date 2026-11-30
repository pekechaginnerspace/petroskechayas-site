// Σφραγίδα hanko με τα αρχικά.
export default function Seal({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? "seal small" : "seal"} aria-hidden="true">
      <span>Π</span>
      <span>Κ</span>
    </span>
  );
}
