export default function Spinner({ full = false }: { full?: boolean }) {
  return (
    <div className={`flex items-center justify-center ${full ? "min-h-[60vh]" : "py-16"}`}>
      <span className="loading loading-spinner loading-lg text-primary" />
    </div>
  );
}
